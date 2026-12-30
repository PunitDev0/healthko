"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { rupees } from "@/lib/booking";
import { addToWallet, walletBalance } from "@/lib/razorpay";
import { session } from "@/lib/stores";
import { shortfall } from "@/lib/video";
import { buttonClass, Notice, plainButtonClass } from "./ui";

/** Pays [amount] with [pay]; money missing in the wallet is added first. */
export function WalletPayButton({ amount, pay, onDone, label = "Pay", disabled }) {
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const go = async () => {
    setError("");
    setBusy("Please wait...");
    try {
      const missing = shortfall(await walletBalance(), amount);
      if (missing > 0) {
        setBusy(`Adding ${rupees(missing)}...`);
        if (!(await addToWallet(missing, session.get()?.user))) return setError("The payment was not completed.");
      }
      setBusy("Paying...");
      await pay();
      onDone?.();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy("");
    }
  };
  return (
    <div className="space-y-3">
      <button type="button" disabled={Boolean(busy) || disabled} onClick={go} className={buttonClass}>{busy || `${label} ${rupees(amount)}`}</button>
      {error && <Notice>{error}</Notice>}
    </div>
  );
}

const STATUS = { paid: "Paid", declined: "Declined", removed: "Removed", auto_cancelled: "Cancelled", refunded: "Refunded to wallet" };

/** Extra services the doctor suggested: approve and pay, or decline. */
export default function AddOns({ orderId, refresh = 0, onlyWaiting = false }) {
  const [items, setItems] = useState([]);
  const [again, setAgain] = useState(0);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    let gone = false;
    const load = () => !document.hidden && api(`/orders/${orderId}/addons`).then((r) => !gone && setItems(r.addOns || [])).catch(() => {});
    load();
    const t = setInterval(load, 15_000);
    return () => { gone = true; clearInterval(t); };
  }, [orderId, refresh, again]);

  const shown = onlyWaiting ? items.filter((a) => a.status === "proposed") : items;
  if (!shown.length) return null;
  const reload = () => setAgain((n) => n + 1);
  const decline = async (a) => {
    setBusy(a._id);
    setError("");
    try { await api(`/orders/${orderId}/addons/${a._id}/decline`, { method: "POST" }); reload(); } catch (e) { setError(e.message); } finally { setBusy(""); }
  };
  return (
    <section className="max-h-72 overflow-y-auto rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
      <h2 className="mb-3 text-xl font-bold">Extra services</h2>
      <ul className="space-y-4">
        {shown.map((a) => (
          <li key={a._id}>
            <p className="flex justify-between gap-4 text-base font-semibold"><span>{a.name}{a.quantity > 1 ? ` × ${a.quantity}` : ""}</span><span className="tabular-nums">{rupees(a.amount)}</span></p>
            {a.status === "proposed" ? (
              <div className="mt-3 flex flex-wrap items-start gap-3">
                <WalletPayButton amount={a.amount} label="Approve and pay" disabled={busy === a._id} pay={() => api(`/orders/${orderId}/addons/${a._id}/pay`, { method: "POST" })} onDone={reload} />
                <button type="button" disabled={busy === a._id} onClick={() => decline(a)} className={plainButtonClass}>Decline</button>
              </div>
            ) : <p className="text-base text-gray-600">{STATUS[a.status] || a.status}</p>}
          </li>
        ))}
      </ul>
      {error && <div className="mt-3"><Notice>{error}</Notice></div>}
    </section>
  );
}
