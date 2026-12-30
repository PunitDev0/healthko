import { Phone } from "lucide-react";
import { SUPPORT_PHONE } from "@/lib/booking";

export default function CallSupport({ text = "Prefer to book by phone?" }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-gray-600">
      {text}
      <a href={`tel:+91${SUPPORT_PHONE}`} className="inline-flex min-h-11 items-center gap-2 font-bold text-[#1A5CFF] no-underline"><Phone size={18} /> +91 {SUPPORT_PHONE}</a>
    </p>
  );
}
