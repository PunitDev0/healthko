"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import { api } from "@/lib/api";
import { rupees, whenLabel } from "@/lib/booking";
import { amountDue, isOpen, isVideo, statusOf } from "@/lib/bookingStatus";
import { openLogin, session, useInBrowser } from "@/lib/stores";
import { buttonClass, Notice, plainButtonClass } from "./ui";

export default function BookingList() {
  const ready = useInBrowser();
  const me = session.useValue();
  if (!ready) return null;
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold sm:text-4xl">My bookings</h1>
      {me ? <Bookings key={me.token} /> : (
        <>
          <p className="mb-6 text-lg text-gray-600">Log in with the number you booked with, on the app or here.</p>
          <button type="button" className={buttonClass} onClick={() => openLogin("Log in to see your bookings.")}>Log in</button>
        </>
      )}
    </>
  );
}

function Bookings() {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let gone = false;
    api("/orders").then((r) => { if (!gone) { setOrders(r.orders || []); setError(""); } }).catch((e) => !gone && setError(e.message));
    return () => { gone = true; };
  }, [attempt]);

  if (error) return <div className="space-y-4"><Notice>{error}</Notice><button type="button" className={plainButtonClass} onClick={() => setAttempt(attempt + 1)}>Try again</button></div>;
  if (!orders) return <p role="status" className="text-lg text-gray-600">Loading your bookings...</p>;
  if (!orders.length) return <><p className="mb-6 text-lg text-gray-600">You have not booked a visit yet.</p><Link href="/book" className={buttonClass}>Book a visit</Link></>;
  const groups = [["Current", orders.filter(isOpen)], ["Earlier", orders.filter((o) => !isOpen(o))]];
  return groups.filter(([, list]) => list.length).map(([title, list]) => (
    <section key={title} className="mb-8">
      <h2 className="mb-3 text-xl font-bold">{title}</h2>
      <ul className="divide-y divide-gray-100 overflow-hidden rounded-2xl border border-gray-200 bg-white">
        {list.map((o) => (
          <li key={o._id}>
            <Link href={`/bookings/${o._id}`} className="flex items-center gap-4 p-5 text-inherit no-underline hover:bg-gray-50">
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-bold">{isVideo(o) ? "Video consultation" : o.services?.map((s) => s.serviceName || s.service?.name).filter(Boolean).join(", ") || "Booking"}</span>
                <span className="mt-1 block text-base text-gray-600">{whenLabel(o.appointmentDateTime)}</span>
                <span className="mt-1 block text-base font-semibold">{amountDue(o) ? "Payment due" : statusOf(o).title}</span>
              </span>
              <span className="shrink-0 text-base font-semibold tabular-nums">{rupees(o.totalAmount)}</span>
              <ChevronRight size={20} className="shrink-0 text-gray-400" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  ));
}
