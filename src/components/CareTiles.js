import { Accessibility, ArrowRight, HeartPulse, Stethoscope, Video } from "lucide-react";
import LoginLink from "./LoginLink";

const ICONS = { "home-visit": Stethoscope, "nursing-care-at-home": HeartPulse, "medical-attendant": Accessibility, "video-consultation": Video };

/** The bookable services as large links. */
export default function CareTiles({ categories }) {
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 ${categories.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {categories.map((c) => {
        const Icon = ICONS[c.slug];
        return (
          <li key={c.slug}>
            <LoginLink href={c.href || `/book/${c.slug}`} className="group flex h-full items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 text-inherit no-underline transition-colors hover:border-[#1A5CFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A5CFF] sm:flex-col sm:items-start sm:p-6">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#EEF3FF] text-[#1A5CFF]"><Icon size={28} /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-xl font-bold text-[#0D0D1A]">{c.short}</span>
                <span className="mt-1 block text-base leading-snug text-gray-600">{c.tagline}</span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 text-base font-bold text-[#1A5CFF]"><span className="hidden sm:inline">{c.action || "See services"}</span> <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" /></span>
            </LoginLink>
          </li>
        );
      })}
    </ul>
  );
}
