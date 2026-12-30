"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { FileText, Mic, MicOff, PhoneOff, SwitchCamera, Video, VideoOff, Volume2 } from "lucide-react";
import { rupees } from "@/lib/booking";
import { session, videoCall } from "@/lib/stores";
import { callClock, callEndText } from "@/lib/video";
import { startVideoCall } from "@/lib/videoCall";
import AddOns from "./AddOns";
import { buttonClass, plainButtonClass } from "./ui";

/** Full-screen call over any page; opened by setting the videoCall store. */
export default function VideoCall() {
  const call = videoCall.useValue();
  return call ? <CallScreen key={call.at} call={call} /> : null;
}

const round = "flex size-14 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function CallScreen({ call }) {
  const router = useRouter();
  const [s, setS] = useState({ status: "starting" });
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [seconds, setSeconds] = useState(0);
  const controls = useRef(null);
  const mine = useRef(null);
  const theirs = useRef(null);
  const name = call.doctor.user.fullName || "The doctor";
  const live = s.status !== "ended";
  const connected = s.status === "connected";

  useEffect(() => {
    // Started a moment later: React may mount twice while developing, and two
    // calls must never start.
    let c = null;
    const t = setTimeout(() => {
      c = startVideoCall({
        doctor: call.doctor, specialization: call.specialization, shownPrice: call.price,
        user: session.get()?.user || {}, emit: (x) => setS((old) => ({ ...old, ...x })),
      });
      controls.current = c;
    }, 50);
    return () => { clearTimeout(t); c?.end(); };
  }, [call]);

  useEffect(() => { if (s.hasCamera) controls.current?.playLocal(mine.current); }, [s.hasCamera]);
  useEffect(() => { if (s.remoteVideo) controls.current?.playRemote(theirs.current); }, [s.remoteVideo]);
  useEffect(() => {
    if (!connected) return undefined;
    const t = setInterval(() => setSeconds((n) => n + 1), 1000);
    return () => clearInterval(t);
  }, [connected]);
  useEffect(() => {
    // Closing the page ends the call: ask first.
    if (!live) return undefined;
    const ask = (e) => e.preventDefault();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    window.addEventListener("beforeunload", ask);
    return () => { document.body.style.overflow = overflow; window.removeEventListener("beforeunload", ask); };
  }, [live]);

  const close = () => {
    videoCall.set(null);
    if (s.connected) router.push(`/bookings/${s.orderId}`);
  };

  if (!live) {
    return (
      <div role="dialog" aria-modal="true" aria-label="Call ended" className="site fixed inset-0 z-[400] flex items-center justify-center bg-white p-6">
        <div className="max-w-md text-center">
          <h1 className="text-3xl font-bold">{s.connected ? "Call ended" : "Call not connected"}</h1>
          <p role="status" className="mb-6 mt-3 text-lg text-gray-600">{s.byMe && !s.connected ? "You ended the call. You were not charged." : callEndText({ name, ...s })}</p>
          <button type="button" autoFocus className={buttonClass} onClick={close}>{s.connected ? "See this consultation" : "Back to doctors"}</button>
        </div>
      </div>
    );
  }

  const wait = { starting: "Allow the camera and microphone if asked", ringing: `Calling ${name}...`, price: "" }[s.status];
  return (
    <div role="dialog" aria-modal="true" aria-label={`Video call with ${name}`} className="site fixed inset-0 z-[400] flex flex-col bg-[#0D0D1A] !text-white">
      <div className="relative min-h-0 flex-1">
        <div ref={theirs} className={`absolute inset-0 ${s.remoteVideo ? "" : "invisible"}`} />
        {!s.remoteVideo && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
            {call.doctor.user.avatar
              // eslint-disable-next-line @next/next/no-img-element
              ? <img src={call.doctor.user.avatar} alt="" className="size-28 rounded-full bg-white/10 object-cover" />
              : <span className="flex size-28 items-center justify-center rounded-full bg-white/10 text-4xl font-bold">{name[0]}</span>}
            <p className="text-2xl font-bold">{name}</p>
            <p role="status" className="text-lg text-white/80">{connected ? "The doctor's camera is off" : wait}</p>
            {s.status === "ringing" && <p className="text-base text-white/70">{rupees(call.price)} is taken from your wallet only when the doctor answers.</p>}
            {s.status === "price" && (
              <div className="max-w-sm rounded-2xl bg-white p-5 text-[#0D0D1A]">
                <p className="mb-4 text-lg font-semibold">The price for this doctor is {rupees(s.price)}.</p>
                <div className="flex justify-center gap-3">
                  <button type="button" className={plainButtonClass} onClick={() => controls.current?.end()}>Cancel</button>
                  <button type="button" className={buttonClass} onClick={() => controls.current?.acceptPrice()}>Call now</button>
                </div>
              </div>
            )}
          </div>
        )}
        {connected && <p className="absolute left-4 top-4 rounded-full bg-black/60 px-4 py-2 text-base font-semibold tabular-nums">{name}, {callClock(seconds)}</p>}
        <div ref={mine} className={`absolute bottom-4 right-4 h-40 w-28 overflow-hidden rounded-2xl bg-black/60 sm:h-48 sm:w-36 ${s.hasCamera && camOn ? "" : "hidden"}`} />
        <div className="absolute inset-x-4 bottom-4 mr-32 max-w-md space-y-3 text-[#0D0D1A] sm:mr-40">
          {s.needsTap && <button type="button" className={buttonClass} onClick={() => { controls.current?.resumeSound(); setS((o) => ({ ...o, needsTap: false })); }}><Volume2 size={18} /> Turn on sound</button>}
          {typeof s.prescription === "string" && <a href={s.prescription} target="_blank" rel="noopener noreferrer" className={plainButtonClass}><FileText size={18} /> Open prescription</a>}
          {connected && s.orderId && <AddOns orderId={s.orderId} refresh={s.addOns || 0} onlyWaiting />}
        </div>
      </div>
      <div className="flex items-center justify-center gap-4 p-5 pb-[calc(20px+env(safe-area-inset-bottom))]">
        <button type="button" aria-pressed={!micOn} aria-label={micOn ? "Mute" : "Unmute"} className={`${round} ${micOn ? "bg-white/15" : "bg-white text-[#0D0D1A]"}`} onClick={() => { controls.current?.setMic(!micOn); setMicOn(!micOn); }}>{micOn ? <Mic /> : <MicOff />}</button>
        {s.hasCamera && <button type="button" aria-pressed={!camOn} aria-label={camOn ? "Turn camera off" : "Turn camera on"} className={`${round} ${camOn ? "bg-white/15" : "bg-white text-[#0D0D1A]"}`} onClick={() => { controls.current?.setCam(!camOn); setCamOn(!camOn); }}>{camOn ? <Video /> : <VideoOff />}</button>}
        {s.canSwitch && <button type="button" aria-label="Switch camera" className={`${round} bg-white/15`} onClick={() => controls.current?.switchCamera()}><SwitchCamera /></button>}
        <button type="button" aria-label="End call" className={`${round} bg-red-600`} onClick={() => controls.current?.end()}><PhoneOff /></button>
      </div>
    </div>
  );
}
