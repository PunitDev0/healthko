"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { rupees, whenLabel } from "@/lib/booking";
import { addToWallet, walletBalance } from "@/lib/razorpay";
import { session } from "@/lib/stores";
import { buttonClass, Field, inputClass, Notice } from "./ui";

const QUICK = [500, 1000, 2000];
const chip = "min-h-11 rounded-full border border-gray-300 bg-white px-5 text-base font-semibold text-gray-700 aria-pressed:border-[#1A5CFF] aria-pressed:bg-[#EEF3FF] aria-pressed:text-[#1A5CFF]";

export default function Wallet() {
  const [balance, setBalance] = useState(null);
  const [rows, setRows] = useState(null);
  const [version, setVersion] = useState(0);
  const [amount, setAmount] = useState("");
  const [filter, setFilter] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState(null);

  useEffect(() => {
    let gone = false;
    Promise.all([walletBalance(), api("/wallet/transactions")])
      .then(([b, t]) => { if (!gone) { setBalance(b); setRows(t.transactions || []); } })
      .catch((e) => !gone && setNote({ text: e.message }));
    return () => { gone = true; };
  }, [version]);

  const add = async (e) => {
    e.preventDefault();
    const n = Number(amount);
    if (!Number.isInteger(n) || n < 1) return setNote({ text: "Enter an amount in whole rupees." });
    setBusy(true);
    setNote(null);
    try {
      if (await addToWallet(n, session.get()?.user)) { setNote({ ok: true, text: `${rupees(n)} added to your wallet.` }); setAmount(""); }
      else setNote({ text: "The payment was not completed, so no money was added." });
    } catch (err) {
      setNote({ text: err.message });
    } finally {
      setBusy(false);
      setVersion((v) => v + 1);
    }
  };

  const shown = (rows || []).filter((r) => !filter || r.type === filter);
  return (
    <div className="space-y-6">
      <section className="rounded-2xl bg-[#1A5CFF] p-6 text-white">
        <p className="text-base font-semibold">Balance</p>
        <p className="mt-1 text-5xl font-bold tabular-nums">{balance === null ? "..." : rupees(balance)}</p>
      </section>
      <form onSubmit={add} noValidate className="space-y-4 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
        <Field id="amount" label="Add money">
          <input id="amount" type="text" inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="Amount in rupees" className={inputClass} />
        </Field>
        <div className="flex flex-wrap gap-2">{QUICK.map((q) => <button key={q} type="button" aria-pressed={amount === String(q)} onClick={() => setAmount(String(q))} className={chip}>{rupees(q)}</button>)}</div>
        {note && <Notice tone={note.ok ? "info" : "error"}>{note.text}</Notice>}
        <button type="submit" disabled={busy || !amount} className={buttonClass}>{busy ? "Please wait..." : "Add money"}</button>
      </form>
      <section>
        <h2 className="mb-3 text-xl font-bold">Payments</h2>
        <div role="group" aria-label="Show" className="mb-4 flex flex-wrap gap-2">{[["", "All"], ["debit", "Paid"], ["credit", "Added and refunds"]].map(([k, l]) => <button key={k} type="button" aria-pressed={filter === k} onClick={() => setFilter(k)} className={chip}>{l}</button>)}</div>
        {rows && !shown.length && <p className="text-lg text-gray-600">Nothing here yet.</p>}
        {shown.length > 0 && (
          <ul className="divide-y divide-gray-100 rounded-2xl border border-gray-200 bg-white">
            {shown.map((r) => (
              <li key={r._id} className="flex justify-between gap-4 p-5">
                <div className="min-w-0"><p className="text-base font-bold">{r.title || (r.type === "credit" ? "Money added" : "Payment")}</p>{r.description && <p className="text-base text-gray-600">{r.description}</p>}<p className="mt-1 text-sm text-gray-500">{whenLabel(r.createdAt)}{r.status && r.status !== "completed" ? `, ${r.status}` : ""}</p></div>
                <p className={`shrink-0 text-lg font-bold tabular-nums ${r.type === "credit" ? "text-emerald-700" : ""}`}>{r.type === "credit" ? "+" : "−"}{rupees(r.amount)}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
