"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import { api } from "@/lib/api";
import { personFor } from "@/lib/booking";
import { cart, session } from "@/lib/stores";

/** The visit that is going on now, on every page (like the strip in the app). */
export default function OngoingBar() {
  const me = session.useValue();
  return me ? <Bar key={me.token} /> : null;
}

function Bar() {
  const path = usePathname();
  const hasCart = cart.useValue().items.length > 0;
  const [visit, setVisit] = useState(null);
  const hidden = path.startsWith("/bookings/") || path.startsWith("/checkout") || (path.startsWith("/book/") && hasCart);
  useEffect(() => {
    if (hidden) return undefined;
    let gone = false;
    const load = () => !document.hidden && api("/orders/ongoing").then((r) => !gone && setVisit(r.data)).catch(() => {});
    load();
    const t = setInterval(load, 30_000);
    return () => { gone = true; clearInterval(t); };
  }, [hidden, path]);
  if (hidden || !visit) return null;
  const who = visit.doctor?.name || `Your ${personFor(visit.careType)}`;
  const text = { assigning: `Finding your ${personFor(visit.careType)}`, in_progress: "Visit in progress" }[visit.stage]
    || (visit.etaMinutes ? `${who} is reaching in ${visit.etaMinutes} min` : `${who} is on the way`);
  const code = visit.startCode ? `Start code ${visit.startCode}` : visit.endCode ? `End code ${visit.endCode}` : "";
  return (
    <Link href={`/bookings/${visit.orderId}`} className="site fixed inset-x-3 bottom-[calc(76px+env(safe-area-inset-bottom))] z-[88] flex items-center gap-3 rounded-2xl bg-[#1A5CFF] px-5 py-3 !text-white no-underline shadow-xl md:bottom-6 md:left-auto md:right-6 md:w-96">
      <span className="min-w-0 flex-1"><span className="block truncate text-base font-bold">{text}</span>{code && <span className="block text-base font-semibold tabular-nums">{code}</span>}</span>
      <ChevronRight size={20} />
    </Link>
  );
}
