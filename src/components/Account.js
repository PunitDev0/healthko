"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { BookOpen, CalendarCheck, ChevronRight, FileText, LogOut, Mail, Phone, ShieldCheck, Trash2, Wallet } from "lucide-react";
import { api, API_ROOT } from "@/lib/api";
import { birthDate, dateBoxValue, dayKey, SUPPORT_PHONE } from "@/lib/booking";
import { session, useInBrowser } from "@/lib/stores";
import { buttonClass, Field, inputClass, Notice, plainButtonClass } from "./ui";

const card = "rounded-2xl border border-gray-200 bg-white p-5 sm:p-6";
const row = "flex min-h-14 items-center gap-4 px-5 text-base font-semibold text-[#0D0D1A] no-underline hover:bg-gray-50";

const LINKS = [
  { href: "/bookings", icon: CalendarCheck, label: "My bookings" },
  { href: "/wallet", icon: Wallet, label: "Wallet and payments" },
  { href: "/prescriptions", icon: FileText, label: "Prescriptions" },
];
const HELP = [
  { href: `tel:+91${SUPPORT_PHONE}`, icon: Phone, label: `Call support: +91 ${SUPPORT_PHONE}` },
  { href: "mailto:Support@healthko.in", icon: Mail, label: "Email support" },
  { href: "/blog", icon: BookOpen, label: "Health blog" },
  { href: "/privacy", icon: ShieldCheck, label: "Privacy policy" },
];

function Rows({ items }) {
  return (
    <ul className="divide-y divide-gray-100 overflow-hidden rounded-2xl border border-gray-200 bg-white">
      {items.map(({ href, icon: Icon, label }) => <li key={href}><Link href={href} className={row}><Icon size={20} className="text-[#1A5CFF]" /><span className="flex-1">{label}</span><ChevronRight size={18} className="text-gray-400" /></Link></li>)}
    </ul>
  );
}

export default function Account() {
  const router = useRouter();
  const [me, setMe] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let gone = false;
    api("/auth/me").then((r) => !gone && setMe(r.user)).catch((e) => !gone && setError(e.message));
    return () => { gone = true; };
  }, []);
  return (
    <div className="space-y-6">
      <Rows items={LINKS} />
      {error && <Notice>{error}</Notice>}
      {me && <Profile me={me} />}
      <Addresses />
      <Rows items={HELP} />
      <div className="flex flex-wrap items-center gap-4">
        <button type="button" className={plainButtonClass} onClick={() => { session.set(null); router.push("/"); }}><LogOut size={18} /> Log out</button>
        <a href={`${API_ROOT}/api/auth/delete-account-request`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-base text-gray-600">Delete my account</a>
      </div>
    </div>
  );
}

function Profile({ me }) {
  const inBrowser = useInBrowser();
  const [form, setForm] = useState({ fullName: me.fullName || "", email: me.email || "", dob: dateBoxValue(me.dob), gender: (me.gender || "").toLowerCase() });
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState(null);
  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setNote(null); };
  const save = async (e) => {
    e.preventDefault();
    if (form.fullName.trim().length < 2) return setNote({ text: "Enter your name." });
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email.trim())) return setNote({ text: "Enter a valid email address." });
    const born = birthDate(form.dob);
    if (form.dob && !born) return setNote({ text: "Enter a valid date of birth." });
    const body = {
      fullName: form.fullName.trim(),
      ...(form.email.trim() ? { email: form.email.trim() } : {}),
      ...(born ? { dob: born.dob } : {}),
      ...(form.gender ? { gender: form.gender[0].toUpperCase() + form.gender.slice(1) } : {}),
    };
    setBusy(true);
    try {
      await api("/auth/me", { method: "PUT", body });
      session.set((s) => ({ ...s, user: { ...s.user, ...body } }));
      setNote({ ok: true, text: "Saved." });
    } catch (err) {
      setNote({ text: err.message });
    } finally {
      setBusy(false);
    }
  };
  return (
    <form onSubmit={save} noValidate className={card}>
      <h2 className="mb-5 text-xl font-bold">My details</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="me-name" label="Full name"><input id="me-name" autoComplete="name" maxLength={80} value={form.fullName} onChange={set("fullName")} className={inputClass} /></Field>
        <Field id="me-phone" label="Mobile number"><input id="me-phone" value={me.phone || ""} readOnly className={`${inputClass} bg-gray-50`} /></Field>
        <Field id="me-email" label="Email (optional)"><input id="me-email" type="email" autoComplete="email" value={form.email} onChange={set("email")} className={inputClass} /></Field>
        <Field id="me-dob" label="Date of birth"><input id="me-dob" type="date" min="1905-01-01" max={inBrowser ? dayKey(Date.parse(new Date())) : undefined} value={form.dob} onChange={set("dob")} className={inputClass} /></Field>
        <Field id="me-gender" label="Gender">
          <select id="me-gender" value={form.gender} onChange={set("gender")} className={inputClass}><option value="" disabled>Choose</option><option value="female">Female</option><option value="male">Male</option><option value="other">Other</option></select>
        </Field>
      </div>
      {note && <div className="mt-5"><Notice tone={note.ok ? "info" : "error"}>{note.text}</Notice></div>}
      <button type="submit" disabled={busy} className={`${buttonClass} mt-5`}>{busy ? "Saving..." : "Save"}</button>
    </form>
  );
}

function Addresses() {
  const [list, setList] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    let gone = false;
    api("/addresses").then((r) => !gone && setList(r.addresses || [])).catch(() => {});
    return () => { gone = true; };
  }, []);
  if (!list.length) return null;
  const remove = async (a) => {
    setError("");
    try { await api(`/addresses/${a._id}`, { method: "DELETE" }); setList((l) => l.filter((x) => x._id !== a._id)); } catch (e) { setError(e.message); }
  };
  return (
    <section className={card}>
      <h2 className="mb-3 text-xl font-bold">Saved addresses</h2>
      <ul className="divide-y divide-gray-100">
        {list.map((a) => (
          <li key={a._id} className="flex items-center gap-4 py-3">
            <div className="min-w-0 flex-1"><p className="text-base font-semibold capitalize">{a.type}</p><p className="text-base text-gray-600">{a.fullAddress}</p></div>
            <button type="button" aria-label={`Remove address ${a.fullAddress}`} onClick={() => remove(a)} className="flex size-11 shrink-0 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 hover:text-red-600"><Trash2 size={20} /></button>
          </li>
        ))}
      </ul>
      {error && <Notice>{error}</Notice>}
    </section>
  );
}
