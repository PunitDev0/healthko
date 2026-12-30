"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { withLogin } from "@/lib/stores";
import LoginLink from "./LoginLink";
import { buttonClass } from "./ui";

/** Search over every bookable service; a result opens it on its page. */
export default function ServiceSearch({ services }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = words.length ? services.filter((s) => words.every((w) => `${s.name} ${s.careName}`.toLowerCase().includes(w))).slice(0, 6) : [];
  return (
    <form role="search" className="relative max-w-3xl" onSubmit={(e) => { e.preventDefault(); if (!found[0]) return router.push("/book"); withLogin("Log in to see services and prices.", () => router.push(found[0].href)); }}>
      <div className="flex items-center gap-2 rounded-2xl border border-gray-300 bg-white p-2 pl-4 focus-within:border-[#1A5CFF] focus-within:ring-2 focus-within:ring-[#1A5CFF]/20">
        <Search size={22} className="shrink-0 text-gray-500" />
        <input type="search" aria-label="Search a service" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search service or symptom"
          className="min-h-12 w-full min-w-0 bg-transparent text-base text-[#0D0D1A] placeholder:text-gray-500 focus:outline-none sm:text-lg" />
        <button type="submit" className={buttonClass}>Search</button>
      </div>
      {words.length > 0 && (
        <div className="absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
          {found.length ? found.map((s) => (
            <LoginLink key={s.id} href={s.href} className="flex min-h-14 items-center justify-between gap-4 border-b border-gray-100 px-5 py-2 text-base text-[#0D0D1A] no-underline last:border-0 hover:bg-[#EEF3FF]">
              <span className="font-semibold">{s.name}</span><span className="shrink-0 text-sm text-gray-600">{s.careName}</span>
            </LoginLink>
          )) : <Link href="/book" className="flex min-h-14 items-center px-5 text-base font-semibold text-[#1A5CFF] no-underline">No match. See all services</Link>}
        </div>
      )}
    </form>
  );
}
