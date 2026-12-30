"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import { rupees } from "@/lib/booking";
import { toVideoTypes, videoTypesPath } from "@/lib/lists";
import LoginLink from "./LoginLink";
import { inputClass } from "./ui";
import usePrices from "./usePrices";

export default function VideoTypes({ categoryId, types }) {
  const { list: priced } = usePrices(videoTypesPath(categoryId), toVideoTypes);
  const [query, setQuery] = useState("");
  const priceOf = (t) => priced?.find((p) => p.id === t.id)?.price;
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = types.filter((t) => words.every((w) => `${t.name} ${t.description}`.toLowerCase().includes(w)));
  return (
    <>
      <div className="relative mb-6 max-w-xl">
        <Search size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
        <input type="search" aria-label="Search treatments" placeholder="Search a problem or specialist" value={query} onChange={(e) => setQuery(e.target.value)} className={`${inputClass} pl-12`} />
      </div>
      {!shown.length && <p className="text-lg text-gray-600">No treatment matches your search.</p>}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((t) => (
          <li key={t.id}>
            <LoginLink href={`/video/${t.slug}`} className="flex h-full items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 text-inherit no-underline transition-colors hover:border-[#1A5CFF]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={t.image || "/assets/logo/icon.svg"} alt="" loading="lazy" className="size-16 shrink-0 rounded-xl bg-gray-50 object-cover" />
              <span className="min-w-0"><span className="block text-lg font-bold leading-snug">{t.name}</span>{priceOf(t) && <span className="mt-1 block text-base font-semibold tabular-nums text-gray-700">{rupees(priceOf(t))}</span>}</span>
            </LoginLink>
          </li>
        ))}
      </ul>
    </>
  );
}
