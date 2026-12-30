"use client";
import { useEffect, useState } from "react";
import { CircleCheck } from "lucide-react";
import { api } from "@/lib/api";
import { isMobile } from "@/lib/booking";
import { buttonClass, Field, inputClass, plainButtonClass } from "./ui";

/** Number of another patient, checked with an OTP sent to it (same as the Patient App). */
export default function PatientPhone({ phone, verified, error, onChange, onVerified }) {
  const [sentTo, setSentTo] = useState("");
  const [otp, setOtp] = useState("");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  const [wait, setWait] = useState(0);
  useEffect(() => {
    if (wait <= 0) return undefined;
    const t = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  const run = async (work) => {
    if (busy) return;
    setBusy(true);
    setProblem("");
    try {
      await work();
    } catch (e) {
      setProblem(e.message);
      if (e.data?.retryAfter) setWait(e.data.retryAfter);
    } finally {
      setBusy(false);
    }
  };
  const send = () => run(async () => {
    if (!isMobile(phone)) throw new Error("Enter a valid 10-digit mobile number.");
    await api("/auth/send-otp", { method: "POST", body: { phone } });
    setOtp("");
    setSentTo(phone);
    setWait(30);
  });
  const verify = () => run(async () => {
    if (!/^\d{6}$/.test(otp)) throw new Error("Enter the 6-digit OTP.");
    await api("/auth/verify-phone", { method: "POST", body: { phone, otp } });
    setSentTo("");
    onVerified(phone);
  });
  const onEnter = (go) => (e) => { if (e.key === "Enter") { e.preventDefault(); go(); } };
  const digits = (v) => v.replace(/\D/g, "");
  const asking = !verified && sentTo !== "" && sentTo === phone;
  const shown = problem || error;

  return (
    <div className="space-y-4">
      <Field id="patientPhone" label="Patient's mobile number" error={asking ? "" : shown} hint={verified || asking ? "" : "We will send an OTP to this number."}>
        <div className="flex gap-2">
          <input id="patientPhone" type="tel" inputMode="numeric" autoComplete="off" value={phone} disabled={busy} placeholder="10-digit number"
            aria-invalid={Boolean(shown) && !asking} onKeyDown={onEnter(() => !verified && !asking && send())}
            onChange={(e) => { setProblem(""); onChange(digits(e.target.value).slice(-10)); }} className={`${inputClass} min-w-0`} />
          {verified
            ? <span role="status" className="flex shrink-0 items-center gap-1 text-base font-bold text-emerald-700"><CircleCheck size={20} /> Verified</span>
            : !asking && <button type="button" disabled={busy || wait > 0} onClick={send} className={`${buttonClass} shrink-0`}>{busy ? "Sending..." : wait > 0 ? `${wait}s` : "Send OTP"}</button>}
        </div>
      </Field>
      {asking && (
        <Field id="patientOtp" label={`OTP sent to +91 ${phone}`} error={shown} hint="Ask the patient for this code.">
          <div className="flex gap-2">
            <input id="patientOtp" autoFocus type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={otp} aria-invalid={Boolean(shown)}
              onKeyDown={onEnter(verify)} onChange={(e) => { setProblem(""); setOtp(digits(e.target.value)); }} className={`${inputClass} min-w-0 font-bold tracking-[0.3em]`} />
            <button type="button" disabled={busy} onClick={verify} className={`${buttonClass} shrink-0`}>{busy ? "..." : "Verify"}</button>
          </div>
          <button type="button" disabled={busy || wait > 0} onClick={send} className={`${plainButtonClass} mt-3`}>{wait > 0 ? `Resend OTP in ${wait}s` : "Resend OTP"}</button>
        </Field>
      )}
    </div>
  );
}
