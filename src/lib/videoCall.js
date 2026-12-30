"use client";
// One video consultation from the browser, with the same server signals and the
// same Agora channel as the Patient App, so the doctor's app needs no change.
//
// Order of steps matters: camera and microphone first (nothing is created if
// they are refused), then the booking, then the channel, then the doctor's phone
// rings. The wallet is charged by the server only when the doctor accepts.
import { api, API_ROOT, WEB_BUILD } from "./api";
import { REMOTE_GONE_MS, RING_MS } from "./video";

const PATIENT_UID = 1;

/**
 * emit({ status, ... }) reports: starting, price, ringing, connected, ended.
 * Returns controls; end() may be called at any time and any number of times.
 */
export function startVideoCall({ doctor, specialization, shownPrice, user, emit }) {
  let over = false;
  let connected = false;
  let orderId = null;
  let socket = null;
  let client = null;
  let mic = null;
  let cam = null;
  let remoteVideo = null;
  let ringTimer = null;
  let goneTimer = null;
  let acceptPrice = null;
  let cameras = [];
  const to = doctor.user._id;

  const report = (x) => { if (!over || x.status === "ended") emit(x); };

  // Everything off, once. tell = the doctor's side must hear about it.
  const finish = (why = {}, tell = true) => {
    if (over) return;
    over = true;
    clearTimeout(ringTimer);
    clearTimeout(goneTimer);
    if (tell && orderId && socket) socket.emit("end-call", { to, orderId });
    for (const t of [mic, cam]) { t?.stop(); t?.close(); }
    client?.leave().catch(() => {});
    // A moment later, so the end-call message still goes out.
    if (socket) setTimeout(() => socket.disconnect(), 1500);
    report({ status: "ended", connected, orderId, ...why });
  };

  const markConnected = () => {
    if (over || connected) return;
    connected = true;
    clearTimeout(ringTimer);
    report({ status: "connected", orderId });
  };

  const openDevices = async (AgoraRTC) => {
    try {
      [mic, cam] = await AgoraRTC.createMicrophoneAndCameraTracks();
    } catch (first) {
      // No camera (many computers): voice only. The microphone is needed.
      try {
        mic = await AgoraRTC.createMicrophoneAudioTrack();
      } catch {
        const refused = /PERMISSION|NotAllowed/i.test(`${first?.code} ${first?.message}`);
        throw new Error(refused
          ? "The camera and microphone are blocked. Allow them for healthko.in in your browser settings, then try again."
          : "We could not find a working microphone. Connect one, or use the HealthKo app on your phone.");
      }
    }
    if (over) for (const t of [mic, cam]) t?.close();
  };

  const connectSocket = async (io) => {
    socket = io(API_ROOT, {
      transports: ["websocket"],
      // A fresh short-lived token for every (re)connection.
      auth: (cb) => api("/auth/socket-token", { method: "POST" }).then((r) => cb({ token: r.token }), () => cb({ token: "none" })),
    });
    const mine = (d) => !d?.orderId || String(d.orderId) === String(orderId);
    socket.on("doctor-ready", (d) => mine(d) && markConnected());
    socket.on("doctor-busy", () => !connected && finish({ reason: "doctor_busy" }));
    socket.on("call-ended", (d) => mine(d) && finish({ reason: d?.reason, endedBy: d?.endedBy, message: d?.message }, false));
    socket.on("prescription_ready", (d) => mine(d) && report({ prescription: d?.pdfUrl || true }));
    for (const e of ["addon_proposed", "addon_updated"]) socket.on(e, (d) => mine(d) && report({ addOns: Date.now() }));
    await new Promise((resolve, reject) => {
      const t = setTimeout(() => reject(new Error("offline")), 20_000);
      socket.once("connect", () => { clearTimeout(t); resolve(); });
    });
    // The server closes the booking when this connection drops.
    socket.on("disconnect", () => finish({ reason: "lost" }, false));
  };

  const joinChannel = async (AgoraRTC, channelName) => {
    const t = await api(`/agora/token?channelName=${channelName}&uid=${PATIENT_UID}`);
    if (over) return;
    client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
    client.on("user-published", async (remote, kind) => {
      await client.subscribe(remote, kind);
      if (over) return;
      clearTimeout(goneTimer);
      if (kind === "audio") remote.audioTrack?.play();
      else { remoteVideo = remote.videoTrack; report({ remoteVideo: true }); }
      markConnected();
    });
    client.on("user-unpublished", (_, kind) => {
      if (kind === "video") { remoteVideo = null; report({ remoteVideo: false }); }
    });
    client.on("user-joined", () => { clearTimeout(goneTimer); markConnected(); });
    client.on("user-left", () => {
      remoteVideo = null;
      report({ remoteVideo: false });
      clearTimeout(goneTimer);
      goneTimer = setTimeout(() => finish(), REMOTE_GONE_MS);
    });
    await client.join(t.appId, channelName, t.token, PATIENT_UID);
    if (over) return client.leave();
    await client.publish([mic, cam].filter(Boolean));
  };

  const run = async () => {
    report({ status: "starting" });
    const [{ default: AgoraRTC }, { io }] = await Promise.all([import("agora-rtc-sdk-ng"), import("socket.io-client")]);
    if (over) return;
    AgoraRTC.setLogLevel(3);
    AgoraRTC.onAutoplayFailed = () => report({ needsTap: true });
    await openDevices(AgoraRTC);
    if (over) return;
    report({ hasCamera: Boolean(cam) });
    cameras = cam ? await AgoraRTC.getCameras().catch(() => []) : [];
    report({ canSwitch: cameras.length > 1 });

    await connectSocket(io);
    if (over) return;
    const booking = await api("/wallet/pay-consultation", { method: "POST", body: { doctorId: doctor._id, specialization, appBuild: WEB_BUILD } });
    orderId = booking.orderId;
    if (over) return;
    if (booking.totalAmount > shownPrice) {
      // Never ring at a higher price than the person saw.
      const yes = await new Promise((resolve) => { acceptPrice = resolve; report({ status: "price", price: booking.totalAmount }); });
      if (!yes || over) return finish({ reason: "cancelled" });
    }
    await joinChannel(AgoraRTC, `call_${orderId}`);
    if (over) return;

    report({ status: "ringing" });
    let ack = null;
    try {
      ack = await socket.timeout(12_000).emitWithAck("incoming-video-call", {
        to, from: user.id || user._id, callerId: user.id || user._id, callerName: user.fullName || "Patient",
        channelName: `call_${orderId}`, patientUid: PATIENT_UID, orderId, totalAmount: String(booking.totalAmount),
      });
    } catch { /* no confirmation: the phone may still ring */ }
    if (over || connected) return;
    if (ack?.ok === false) return finish({ reason: ack.reason });
    ringTimer = setTimeout(() => finish({ reason: "no_answer" }), RING_MS);
  };

  run().catch((e) => {
    // Agora's own errors are written for developers, not for patients.
    const technical = e?.message === "offline" || /Agora/i.test(`${e?.name} ${e?.message}`) || e?.name === "ChunkLoadError";
    finish({ message: technical ? "The video call could not start, and you were not charged. Please check your internet and try again." : e?.message });
  });

  return {
    end: () => { acceptPrice?.(false); finish({ byMe: true }); },
    acceptPrice: () => acceptPrice?.(true),
    setMic: (on) => mic?.setMuted(!on),
    setCam: (on) => cam?.setMuted(!on),
    switchCamera: async () => {
      if (!cam || cameras.length < 2) return;
      const i = cameras.findIndex((c) => c.label === cam.getTrackLabel());
      await cam.setDevice(cameras[(i + 1) % cameras.length].deviceId).catch(() => {});
    },
    playLocal: (el) => cam && el && cam.play(el, { fit: "cover" }),
    playRemote: (el) => remoteVideo && el && remoteVideo.play(el, { fit: "contain" }),
    resumeSound: () => client?.remoteUsers.forEach((u) => u.audioTrack?.play()),
  };
}
