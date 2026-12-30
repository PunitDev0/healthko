"use client";
import { useEffect, useState } from "react";
import { Star, Video } from "lucide-react";
import { api, track } from "@/lib/api";
import { rupees } from "@/lib/booking";
import { addToWallet, walletBalance } from "@/lib/razorpay";
import { toVideoTypes, videoTypesPath } from "@/lib/lists";
import { openLogin, session, videoCall, withLogin } from "@/lib/stores";
import { doctorsFor, shortfall, videoPriceOf } from "@/lib/video";
import { buttonClass, Modal, Notice, plainButtonClass } from "./ui";
import usePrices from "./usePrices";

/** Doctors of one treatment, live, with "Call now". */
export default function VideoDoctors({ type, categoryId }) {
  const { ready, me, list: types, error, retry } = usePrices(videoTypesPath(categoryId), toVideoTypes);
  if (!ready) return null;
  if (!me) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-6">
        <h2 className="text-xl font-bold">Log in to see doctors</h2>
        <p className="mb-4 mt-2 text-base text-gray-600">See who is online now, their fee, and call them.</p>
        <button type="button" className={buttonClass} onClick={() => openLogin("Log in to see doctors and prices.")}>Log in or sign up</button>
      </div>
    );
  }
  if (!types) {
    return error
      ? <div className="space-y-4"><Notice>{error}</Notice><button type="button" className={plainButtonClass} onClick={retry}>Try again</button></div>
      : <p role="status" className="text-lg text-gray-600">Finding doctors...</p>;
  }
  return <DoctorChoice type={type} types={types} />;
}

function DoctorChoice({ type, types }) {
  const [doctors, setDoctors] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [chosen, setChosen] = useState(null);

  useEffect(() => {
    let gone = false;
    const load = () => !document.hidden && api("/doctor/listing").then((r) => { if (!gone) { setDoctors(r.data || []); setError(""); } }).catch((e) => !gone && setError(e.message));
    load();
    const t = setInterval(load, 60_000);
    return () => { gone = true; clearInterval(t); };
  }, [attempt]);

  if (!doctors) {
    return error
      ? <div className="space-y-4"><Notice>{error}</Notice><button type="button" className={plainButtonClass} onClick={() => setAttempt(attempt + 1)}>Try again</button></div>
      : <p role="status" className="text-lg text-gray-600">Finding doctors...</p>;
  }
  const list = doctorsFor(doctors, type.name);
  const free = (d) => d.onlineStatus === "online" && !d.isBusy;
  const others = list.some(free) ? [] : doctorsFor(doctors).filter((d) => free(d) && !list.includes(d));
  const choose = (d) => withLogin("Log in to call a doctor.", () => setChosen(d));
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold">Doctors</h2>
      {!list.some(free) && <div className="mb-4"><Notice tone="info">No {type.name} doctor is online right now. {others.length ? "You can call another doctor below, or try again later." : "Please try again later."}</Notice></div>}
      <DoctorList list={list} types={types} onChoose={choose} />
      {others.length > 0 && <><h2 className="mb-4 mt-8 text-2xl font-bold">Other doctors online now</h2><DoctorList list={others} types={types} onChoose={choose} /></>}
      {chosen && <StartCall doctor={chosen} price={videoPriceOf(chosen, types)} specialization={type.name} onClose={() => setChosen(null)} />}
    </>
  );
}

function DoctorList({ list, types, onChoose }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {list.map((d) => {
        const online = d.onlineStatus === "online";
        const price = videoPriceOf(d, types);
        const facts = [d.specialization, d.experienceYears > 0 ? `${d.experienceYears} years' experience` : null].filter(Boolean);
        return (
          <li key={d._id} className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-4">
            {d.user.avatar
              // eslint-disable-next-line @next/next/no-img-element
              ? <img src={d.user.avatar} alt="" loading="lazy" className="size-16 shrink-0 rounded-full bg-gray-100 object-cover" />
              : <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-[#EEF3FF] text-2xl font-bold text-[#1A5CFF]">{(d.user.fullName || "D")[0]}</span>}
            <div className="min-w-0 flex-1">
              <h3 className="text-lg font-bold leading-snug">{d.user.fullName}</h3>
              {facts.length > 0 && <p className="mt-1 text-base text-gray-600">{facts.join(", ")}</p>}
              {d.rating && <p className="mt-1 flex items-center gap-1 text-base text-gray-600"><Star size={16} className="fill-amber-400 text-amber-500" /> {d.rating.average} ({d.rating.count})</p>}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <p><span className="block text-xl font-bold tabular-nums">{price ? rupees(price) : ""}</span><span className={`text-sm font-semibold ${online && !d.isBusy ? "text-emerald-700" : "text-gray-600"}`}>{!online ? "Offline" : d.isBusy ? "In a call" : "Online"}</span></p>
                <button type="button" disabled={!online || d.isBusy || !price} onClick={() => onChoose(d)} className={buttonClass}><Video size={18} /> Call</button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function StartCall({ doctor, price, specialization, onClose }) {
  const [balance, setBalance] = useState(null);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    let gone = false;
    walletBalance().then((b) => !gone && setBalance(b)).catch((e) => !gone && setError(e.message));
    return () => { gone = true; };
  }, []);
  const missing = balance === null ? 0 : shortfall(balance, price);

  const go = async () => {
    setError("");
    if (missing > 0) {
      setBusy("Opening payment...");
      try {
        track("checkout_opened", { serviceName: "Video consultation", amount: price });
        if (!(await addToWallet(missing, session.get()?.user))) return setError("The payment was not completed, so the call has not started.");
        setBalance(await walletBalance());
        return; // the person taps "Call now" when ready
      } catch (e) {
        return setError(e.message);
      } finally {
        setBusy("");
      }
    }
    onClose();
    videoCall.set({ at: Date.now(), doctor, price, specialization });
  };

  return (
    <Modal open onClose={onClose} title={`Call ${doctor.user.fullName}`} description="Keep your reports nearby and sit in a quiet, bright place.">
      <dl className="space-y-3 text-base">
        <div className="flex justify-between"><dt>Consultation</dt><dd className="font-bold tabular-nums">{rupees(price)}</dd></div>
        <div className="flex justify-between"><dt>Your wallet</dt><dd className="font-bold tabular-nums">{balance === null ? "..." : rupees(balance)}</dd></div>
      </dl>
      <p className="my-4 text-base text-gray-600">The money is taken from your wallet only when the doctor answers.</p>
      {error && <div className="mb-4"><Notice>{error}</Notice></div>}
      <button type="button" disabled={balance === null || Boolean(busy)} onClick={go} className={`${buttonClass} w-full`}>{busy || (missing > 0 ? `Add ${rupees(missing)} to wallet` : "Call now")}</button>
    </Modal>
  );
}
