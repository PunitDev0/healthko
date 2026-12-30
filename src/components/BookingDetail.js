"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { CircleCheck, FileText, Phone, Star } from "lucide-react";
import { api } from "@/lib/api";
import { rupees, SUPPORT_PHONE, whenLabel } from "@/lib/booking";
import { amountDue, isOpen, isVideo, statusOf } from "@/lib/bookingStatus";
import { openLogin, session, useInBrowser } from "@/lib/stores";
import AddOns, { WalletPayButton } from "./AddOns";
import { PrescriptionLines } from "./Prescriptions";
import { buttonClass, inputClass, Notice, plainButtonClass } from "./ui";

const POLL_MS = 15_000;
const card = "rounded-2xl border border-gray-200 bg-white p-5 sm:p-6";

export default function BookingDetail({ id, isNew }) {
  const ready = useInBrowser();
  const me = session.useValue();
  if (!ready) return null;
  if (!me) return <><h1 className="mb-6 text-3xl font-bold">Log in to see this booking</h1><button type="button" className={buttonClass} onClick={() => openLogin("Log in to see your booking.")}>Log in</button></>;
  return <Booking key={me.token} id={id} isNew={isNew} />;
}

function Booking({ id, isNew }) {
  const [order, setOrder] = useState(null);
  const [tracking, setTracking] = useState(null);
  const [rating, setRating] = useState(null); // headings to rate, when due
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const o = (await api(`/orders/${id}`)).order;
      const [t, due] = await Promise.all([
        isOpen(o) && !isVideo(o) ? api(`/orders/${id}/tracking`).then((r) => r.data).catch(() => null) : null,
        o.status === "completed" && o.ratingDue && !o.ratedAt
          ? api("/orders/ratings/pending").then((r) => r.data.find((d) => d.orderId === id) || null).catch(() => null) : null,
      ]);
      setOrder(o);
      setTracking(t);
      setRating(due);
      setError("");
    } catch (e) {
      setError(e.message);
    }
  }, [id]);

  const live = !order || isOpen(order);
  useEffect(() => {
    // First load now, then every 15 s while the visit is open and the page is on screen.
    const first = setTimeout(load, 0);
    const every = live ? setInterval(() => !document.hidden && load(), POLL_MS) : null;
    const back = () => !document.hidden && live && load();
    document.addEventListener("visibilitychange", back);
    return () => { clearTimeout(first); clearInterval(every); document.removeEventListener("visibilitychange", back); };
  }, [load, live]);

  if (!order) return error ? <div className="space-y-4"><Notice>{error}</Notice><Link href="/bookings" className={plainButtonClass}>My bookings</Link></div> : <p role="status" className="text-lg text-gray-600">Loading your booking...</p>;

  const s = statusOf(order, tracking);
  const person = order.assignedDoctor;
  const info = person?.info;
  const code = order.status === "assigned" ? order.startServiceOTP : order.status === "in-progress" ? order.endServiceOTP : null;
  const facts = [info?.qualification, info?.experienceYears ? `${info.experienceYears} years' experience` : null, info?.rating ? `Rated ${info.rating.average} (${info.rating.count})` : null].filter(Boolean);
  const due = amountDue(order);

  return (
    <div className="space-y-6">
      <Link href="/bookings" className="inline-flex min-h-11 items-center text-base font-bold text-[#1A5CFF] no-underline">My bookings</Link>
      <section aria-live="polite" className={`rounded-2xl p-6 ${{ blue: "bg-[#1A5CFF] text-white", green: "bg-emerald-700 text-white", gray: "bg-gray-100" }[s.tone]}`}>
        {isNew && ["paid", "notified"].includes(order.status) && <CircleCheck size={40} className="mb-3" />}
        <h1 className="text-3xl font-bold">{s.title}</h1>
        {s.text && <p className="mt-2 text-lg">{s.text}</p>}
        {code && (
          <div className="mt-5 inline-block rounded-xl bg-white px-5 py-3 text-[#0D0D1A]">
            <p className="text-sm font-semibold">{order.status === "in-progress" ? "End code" : "Start code: share it when they arrive"}</p>
            <p className="text-3xl font-bold tabular-nums tracking-[0.2em]">{code}</p>
          </div>
        )}
      </section>

      {due > 0 && (
        <section className={card}>
          <h2 className="mb-1 text-xl font-bold">Payment due</h2>
          <p className="mb-4 text-base text-gray-600">Your visit is finished. Please pay for it here.</p>
          <WalletPayButton amount={due} pay={() => api(`/orders/${id}/pay-due`, { method: "POST" })} onDone={load} />
        </section>
      )}
      <AddOns orderId={id} />
      {rating && <RatingForm orderId={id} rating={rating} onDone={load} />}

      {person && (
        <section className={`${card} flex items-center gap-4`}>
          {person.avatar
            // eslint-disable-next-line @next/next/no-img-element
            ? <img src={person.avatar} alt="" className="size-16 rounded-full bg-gray-100 object-cover" />
            : <span className="flex size-16 items-center justify-center rounded-full bg-[#EEF3FF] text-2xl font-bold text-[#1A5CFF]">{(person.fullName || "D")[0]}</span>}
          <div className="min-w-0"><h2 className="text-xl font-bold">{person.fullName}</h2>{facts.length > 0 && <p className="mt-1 text-base text-gray-600">{facts.join(", ")}</p>}</div>
        </section>
      )}

      <section className={card}>
        <h2 className="mb-4 text-xl font-bold">Booking details</h2>
        <dl className="space-y-4 text-base">
          {[
            ["Service", isVideo(order) ? "Video consultation" : order.services?.map((x) => `${x.serviceName || x.service?.name || "Service"}${x.quantity > 1 ? ` × ${x.quantity}` : ""}`).join(", ")],
            ["Patient", order.patientName],
            ["Patient's number", order.receiverPhone],
            ["Time", whenLabel(order.appointmentDateTime)],
            ["Address", isVideo(order) ? null : order.address],
            ["Total", rupees(order.totalAmount)],
            ["Booking ID", `#${String(order._id).slice(-6).toUpperCase()}`],
          ].filter(([, v]) => v).map(([k, v]) => <div key={k} className="grid gap-1 sm:grid-cols-[120px_1fr]"><dt className="text-gray-600">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
        </dl>
        {order.prescription && (order.prescription.medicines?.length > 0 || order.prescription.notes) && <div className="mt-5"><h3 className="text-lg font-bold">Prescription</h3><PrescriptionLines prescription={order.prescription} /></div>}
        {order.prescription?.pdfUrl && <a href={order.prescription.pdfUrl} target="_blank" rel="noopener noreferrer" className={`${plainButtonClass} mt-5`}><FileText size={18} /> Open prescription</a>}
      </section>

      <section className={card}>
        <h2 className="text-xl font-bold">Need support?</h2>
        <p className="mb-4 mt-1 text-base text-gray-600">Call us to change the time or for any help with this booking.</p>
        <a href={`tel:+91${SUPPORT_PHONE}`} className={plainButtonClass}><Phone size={18} /> +91 {SUPPORT_PHONE}</a>
      </section>
    </div>
  );
}

function RatingForm({ orderId, rating, onDone }) {
  const [scores, setScores] = useState({});
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const left = rating.headings.filter((h) => !scores[h.key]).length;
  const send = async () => {
    setBusy(true);
    setError("");
    try {
      await api(`/orders/${orderId}/rating`, { method: "POST", body: { scores, comment: comment.trim() } });
      onDone();
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  };
  return (
    <section className={card}>
      <h2 className="mb-4 text-xl font-bold">How was your visit?</h2>
      <div className="space-y-4">
        {rating.headings.map((h) => (
          <fieldset key={h.key}>
            <legend className="text-base font-semibold">{h.label}</legend>
            <p className="text-sm text-gray-600">{h.hint}</p>
            <div className="flex">
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n} className="flex size-11 cursor-pointer items-center justify-center rounded-lg has-focus-visible:outline-2 has-focus-visible:outline-[#1A5CFF]">
                  <input type="radio" name={h.key} value={n} checked={scores[h.key] === n} onChange={() => setScores({ ...scores, [h.key]: n })} className="sr-only" aria-label={`${n} star${n > 1 ? "s" : ""}`} />
                  <Star size={28} className={n <= (scores[h.key] || 0) ? "fill-amber-400 text-amber-500" : "text-gray-400"} />
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <textarea aria-label="Comment (optional)" placeholder="Anything else? (optional)" rows={3} maxLength={500} value={comment} onChange={(e) => setComment(e.target.value)} className={inputClass} />
        {error && <Notice>{error}</Notice>}
        <button type="button" disabled={busy || left > 0} onClick={send} className={buttonClass}>{left ? `${left} left to rate` : busy ? "Sending..." : "Send rating"}</button>
      </div>
    </section>
  );
}
