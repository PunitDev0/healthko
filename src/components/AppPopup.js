"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { PATIENT_APP_LINKS, phoneKind, popupDue } from "@/lib/booking";
import { loginBox } from "@/lib/stores";

const KEY = "healthko_app_popup";
const DELAY_MS = 6000;

/**
 * "Get the app" strip on phones: once a day, a few seconds after opening, never
 * while booking. Kept small: Google ranks pages lower for full-screen popups.
 */
export default function AppPopup() {
  const path = usePathname();
  const [phone, setPhone] = useState(null);
  const loginOpen = loginBox.useValue().open;
  const booking = path.startsWith("/checkout") || path.startsWith("/bookings");

  useEffect(() => {
    if (booking || phone) return undefined;
    const kind = phoneKind(navigator.userAgent, navigator.maxTouchPoints);
    if (!kind) return undefined;
    const timer = setTimeout(() => {
      try {
        if (!popupDue(localStorage.getItem(KEY))) return;
        localStorage.setItem(KEY, String(Date.now()));
      } catch { return; }
      setPhone(kind);
    }, DELAY_MS);
    return () => clearTimeout(timer);
  }, [booking, phone]);

  if (!phone || phone === "closed" || booking || loginOpen) return null;
  return (
    <aside aria-label="HealthKo app" className="site fixed inset-x-3 bottom-[calc(76px+env(safe-area-inset-bottom))] z-[95] flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-3 pr-1 shadow-2xl md:bottom-6 md:left-auto md:right-6 md:w-96">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/assets/logo/icon.svg" alt="" className="size-11 shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="text-base font-bold leading-snug text-[#0D0D1A]">For a better experience, download our app</p>
      </div>
      <a href={PATIENT_APP_LINKS[phone]} onClick={() => setPhone("closed")} target="_blank" rel="noopener noreferrer"
        className="flex min-h-11 shrink-0 items-center rounded-xl bg-[#1A5CFF] px-4 text-base font-bold text-white no-underline">Download</a>
      <button type="button" aria-label="Close" onClick={() => setPhone("closed")} className="flex size-11 shrink-0 items-center justify-center text-gray-500"><X size={20} /></button>
    </aside>
  );
}
