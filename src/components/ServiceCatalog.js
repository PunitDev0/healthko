"use client";
import Link from "next/link";
import { useState } from "react";
import { Clock, Minus, Plus, Search } from "lucide-react";
import { addToCart, cartTotal, hourly, hoursText, MAX_QUANTITY, priceOf, rupees, setQuantity } from "@/lib/booking";
import { track } from "@/lib/api";
import { servicesPath, toServices } from "@/lib/lists";
import { cart, openLogin } from "@/lib/stores";
import { buttonClass, Field, inputClass, Modal, Notice, plainButtonClass } from "./ui";
import usePrices from "./usePrices";

export default function ServiceCatalog({ care, categoryId, types, services: names }) {
  const { me, list, error, retry } = usePrices(servicesPath(categoryId), toServices);
  const services = list || names; // names only, until there is a login
  const saved = cart.useValue();
  const [type, setType] = useState("");
  const [query, setQuery] = useState("");
  const [choosing, setChoosing] = useState(null); // service whose hours are being chosen
  const [replacing, setReplacing] = useState(null); // { service, hours } while another kind of care is in the cart

  const mine = list && saved.care === care ? saved : { items: [] };
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = services.filter((s) => (!type || s.type === type) && words.every((w) => `${s.name} ${s.description}`.toLowerCase().includes(w)));

  const add = (service, hours, sure = false) => {
    if (!sure && saved.care && saved.care !== care && saved.items.length) return setReplacing({ service, hours });
    cart.set((c) => addToCart(c, care, service, hours));
    track("service_viewed", { serviceName: service.name, category: care, amount: priceOf(service, hours) });
  };

  return (
    <>
      <div className="mb-6 space-y-4">
        <div className="relative max-w-xl">
          <Search size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input type="search" aria-label="Search services" placeholder="Search symptoms or services" value={query} onChange={(e) => setQuery(e.target.value)} className={`${inputClass} pl-12`} />
        </div>
        {types.length > 1 && (
          <div role="group" aria-label="Type of service" className="-mx-4 flex gap-2 overflow-x-auto [scrollbar-width:none] px-4 sm:mx-0 sm:flex-wrap sm:px-0">
            {[{ id: "", name: "All" }, ...types].map((t) => (
              <button key={t.id} type="button" aria-pressed={type === t.id} onClick={() => setType(t.id)}
                className="min-h-11 shrink-0 rounded-full border border-gray-300 bg-white px-4 text-base font-medium text-gray-700 aria-pressed:border-[#1A5CFF] aria-pressed:bg-[#EEF3FF] aria-pressed:text-[#1A5CFF]">{t.name}</button>
            ))}
          </div>
        )}
      </div>

      {error && <div className="mb-6 space-y-3"><Notice>{error}</Notice><button type="button" className={plainButtonClass} onClick={retry}>Try again</button></div>}
      {shown.length === 0 && (
        <p className="text-lg text-gray-600">No service matches. <button type="button" className="min-h-11 font-bold text-[#1A5CFF]" onClick={() => { setQuery(""); setType(""); }}>Show all services</button></p>
      )}
      <ul className="grid gap-4 md:grid-cols-2">
        {shown.map((s) => (
          <ServiceCard key={s._id} service={s} priced={Boolean(list)} me={me} item={mine.items.find((i) => i.id === s._id)}
            onAdd={() => (hourly(s) ? setChoosing(s) : add(s))}
            onQuantity={(n) => cart.set((c) => setQuantity(c, s._id, n))} />
        ))}
      </ul>

      {mine.items.length > 0 && (
        <div className="fixed inset-x-0 bottom-[calc(64px+env(safe-area-inset-bottom))] z-[96] border-t border-gray-200 bg-white shadow-[0_-8px_24px_rgba(0,0,0,0.06)] md:bottom-0">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <div className="min-w-0">
              <p className="text-xl font-bold tabular-nums">{rupees(cartTotal(mine))}</p>
              <p className="truncate text-sm text-gray-600">{mine.items.map((i) => i.name).join(", ")}</p>
            </div>
            <Link href="/checkout" className={`${buttonClass} shrink-0`}>Book now</Link>
          </div>
        </div>
      )}

      {choosing && (
        <HoursBox service={choosing} chosen={mine.items.find((i) => i.id === choosing._id)?.hours} onClose={() => setChoosing(null)}
          onChoose={(h) => { setChoosing(null); add(choosing, h); }} />
      )}
      <Modal open={Boolean(replacing)} onClose={() => setReplacing(null)} title="Start a new booking?"
        description="Your cart has a different kind of service. Each booking is for one person's visit, so the earlier services will be removed.">
        <div className="grid gap-3 sm:grid-cols-2">
          <button type="button" className={plainButtonClass} onClick={() => setReplacing(null)}>Keep earlier</button>
          <button type="button" className={buttonClass} onClick={() => { add(replacing?.service, replacing?.hours, true); setReplacing(null); }}>Start new</button>
        </div>
      </Modal>
    </>
  );
}

function ServiceCard({ service: s, priced, me, item, onAdd, onQuantity }) {
  const [open, setOpen] = useState(false);
  const h = hourly(s);
  const long = s.description.length > 130;
  return (
    <li id={`service-${s._id}`} className="flex scroll-mt-28 gap-4 rounded-2xl border border-gray-200 bg-white p-4 target:border-[#1A5CFF]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={s.image || "/assets/logo/icon.svg"} alt="" loading="lazy" className="size-20 shrink-0 rounded-xl bg-gray-50 object-cover sm:size-24"
        onError={(e) => { if (!e.currentTarget.src.endsWith("icon.svg")) e.currentTarget.src = "/assets/logo/icon.svg"; }} />
      <div className="flex min-w-0 flex-1 flex-col">
        <h2 className="text-lg font-bold leading-snug">{s.name}</h2>
        {s.description && <p className={`mt-1 whitespace-pre-line text-base leading-relaxed text-gray-600 ${open ? "" : "line-clamp-3"}`}>{s.description}</p>}
        {long && <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="min-h-11 self-start text-sm font-bold text-[#1A5CFF]">{open ? "Show less" : "Read more"}</button>}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
          {!priced && (me ? <p className="text-base text-gray-600">Loading price...</p>
            : <button type="button" onClick={() => openLogin("Log in to see services and prices.")} className={plainButtonClass}>Log in to see price</button>)}
          {priced && <p className="text-xl font-bold tabular-nums">
            {item ? rupees(item.price * item.quantity) : rupees(h ? h.slots[0].price : s.price)}
            {h && <span className="ml-2 inline-flex items-center gap-1 text-sm font-medium text-gray-600"><Clock size={14} />{item ? hoursText(item.hours) : `for ${hoursText(h.slots[0].hours)}`}</span>}
          </p>}
          {!priced ? null : !item ? <button type="button" onClick={onAdd} className={plainButtonClass}>{h ? "Choose hours" : "Add"}</button>
            : h ? (
              <div className="flex gap-2">
                <button type="button" onClick={onAdd} className={plainButtonClass}>Change</button>
                <button type="button" onClick={() => onQuantity(0)} className="min-h-12 px-2 text-base font-semibold text-gray-600 hover:text-red-600">Remove</button>
              </div>
            ) : (
              <div className="flex items-center rounded-xl border border-[#1A5CFF] text-[#1A5CFF]">
                <button type="button" aria-label={`One less ${s.name}`} onClick={() => onQuantity(item.quantity - 1)} className="flex size-12 items-center justify-center"><Minus size={18} /></button>
                <span aria-live="polite" className="min-w-6 text-center text-base font-bold tabular-nums">{item.quantity}</span>
                <button type="button" aria-label={`One more ${s.name}`} disabled={item.quantity >= MAX_QUANTITY} onClick={() => onQuantity(item.quantity + 1)} className="flex size-12 items-center justify-center disabled:opacity-40"><Plus size={18} /></button>
              </div>
            )}
        </div>
      </div>
    </li>
  );
}

function HoursBox({ service, chosen, onClose, onChoose }) {
  const h = hourly(service);
  const isSlot = h.slots.some((s) => s.hours === chosen);
  const [hours, setHours] = useState(isSlot || !chosen ? chosen || h.slots[0].hours : "custom");
  const [custom, setCustom] = useState(chosen && !isSlot ? String(chosen) : "");
  const final = hours === "custom" ? Number(custom) : hours;
  const price = priceOf(service, final);
  const row = "flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border border-gray-300 px-4 text-base font-semibold has-checked:border-[#1A5CFF] has-checked:bg-[#EEF3FF]";
  return (
    <Modal open onClose={onClose} title="How many hours?" description={service.name}>
      <fieldset className="space-y-2">
        <legend className="sr-only">Hours</legend>
        {h.slots.map((s) => (
          <label key={s.hours} className={row}>
            <input type="radio" name="hours" checked={hours === s.hours} onChange={() => setHours(s.hours)} className="size-5 accent-[#1A5CFF]" />
            <span className="flex-1">{hoursText(s.hours)}</span><span className="tabular-nums">{rupees(s.price)}</span>
          </label>
        ))}
        {h.custom && (
          <label className={row}>
            <input type="radio" name="hours" checked={hours === "custom"} onChange={() => setHours("custom")} className="size-5 accent-[#1A5CFF]" />
            <span className="flex-1">Other hours</span><span className="tabular-nums">{rupees(h.perHour)} per hour</span>
          </label>
        )}
      </fieldset>
      {hours === "custom" && (
        <div className="mt-4">
          <Field id="custom-hours" label="Number of hours" hint={`From ${h.min} to ${h.max} hours`}>
            <input id="custom-hours" autoFocus type="number" inputMode="numeric" min={h.min} max={h.max} value={custom} onChange={(e) => setCustom(e.target.value)} className={inputClass} />
          </Field>
        </div>
      )}
      <button type="button" disabled={!price} onClick={() => onChoose(final)} className={`${buttonClass} mt-5 w-full`}>{price ? `Add for ${rupees(price)}` : "Choose hours"}</button>
    </Modal>
  );
}
