"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { closeLogin, loginBox, session } from "@/lib/stores";
import { buttonClass, Field, inputClass, Modal, Notice } from "./ui";

/** Login and sign-up in one: phone number, OTP, and the name of a new person. */
export default function LoginBox() {
  const { open } = loginBox.useValue();
  // Closed = removed, so it always opens fresh on the phone number.
  return open ? <LoginSteps /> : null;
}

function LoginSteps() {
  const { reason, next } = loginBox.useValue();
  const [step, setStep] = useState("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [signedIn, setSignedIn] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [wait, setWait] = useState(0);

  useEffect(() => {
    if (wait <= 0) return undefined;
    const t = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  const finish = (saved) => {
    session.set(saved);
    closeLogin();
    next?.();
  };

  const run = async (work) => {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await work();
    } catch (e) {
      setError(e.message);
      if (e.data?.retryAfter) setWait(e.data.retryAfter);
    } finally {
      setBusy(false);
    }
  };

  const sendOtp = () =>
    run(async () => {
      if (!/^[6-9]\d{9}$/.test(phone)) throw new Error("Enter a valid 10-digit mobile number.");
      await api("/auth/send-otp", { method: "POST", body: { phone } });
      setOtp("");
      setStep("otp");
      setWait(30);
    });

  const verify = () =>
    run(async () => {
      if (!/^\d{6}$/.test(otp)) throw new Error("Enter the 6-digit OTP.");
      const r = await api("/auth/verify-otp", { method: "POST", body: { phone, otp, deviceType: "web" } });
      const saved = { token: r.token, user: r.user };
      if (r.user?.fullName) return finish(saved);
      setSignedIn(saved);
      setStep("name");
    });

  const saveName = () =>
    run(async () => {
      const fullName = name.trim();
      if (fullName.length < 2) throw new Error("Enter your name.");
      session.set(signedIn);
      await api("/auth/me", { method: "PUT", body: { fullName } });
      finish({ ...signedIn, user: { ...signedIn.user, fullName } });
    });

  const steps = {
    phone: { title: "Log in or sign up", text: reason || "Enter your mobile number to continue.", go: sendOtp, button: "Send OTP" },
    otp: { title: "Enter OTP", text: `We sent a 6-digit code to +91 ${phone}.`, go: verify, button: "Verify and continue" },
    name: { title: "What is your name?", text: "Your account is ready. Tell us your name to finish.", go: saveName, button: "Continue" },
  };
  const s = steps[step];
  const digits = (v) => v.replace(/\D/g, "");

  return (
    <Modal open onClose={closeLogin} title={s.title} description={s.text}>
      <form
        className="space-y-5"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          s.go();
        }}
      >
        {step === "phone" && (
          <Field id="login-phone" label="Mobile number">
            <div className="flex gap-2">
              <span className="flex min-h-12 items-center rounded-xl border border-gray-300 bg-gray-50 px-4 text-base font-semibold text-gray-700">+91</span>
              <input id="login-phone" autoFocus type="tel" inputMode="numeric" autoComplete="tel-national" value={phone}
                onChange={(e) => setPhone(digits(e.target.value).slice(-10))} className={inputClass} placeholder="10-digit number" />
            </div>
          </Field>
        )}
        {step === "otp" && (
          <Field id="login-otp" label="OTP">
            <input id="login-otp" autoFocus type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={otp}
              onChange={(e) => setOtp(digits(e.target.value))} className={`${inputClass} text-center text-2xl font-bold tracking-[0.4em]`} />
          </Field>
        )}
        {step === "name" && (
          <Field id="login-name" label="Full name">
            <input id="login-name" autoFocus type="text" autoComplete="name" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
          </Field>
        )}
        {error && <Notice>{error}</Notice>}
        <button type="submit" disabled={busy} className={`${buttonClass} w-full`}>{busy ? "Please wait..." : s.button}</button>
        {step === "otp" && (
          <div className="flex items-center justify-between text-sm font-semibold">
            <button type="button" className="min-h-11 text-[#1A5CFF]" onClick={() => { setStep("phone"); setError(""); }}>Change number</button>
            <button type="button" disabled={wait > 0 || busy} className="min-h-11 text-[#1A5CFF] disabled:text-gray-500" onClick={sendOtp}>
              {wait > 0 ? `Resend OTP in ${wait}s` : "Resend OTP"}
            </button>
          </div>
        )}
      </form>
    </Modal>
  );
}
