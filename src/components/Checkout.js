"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ImagePlus, X, Zap } from "lucide-react";
import { api, track, WEB_BUILD } from "@/lib/api";
import {
  appointmentIso, birthDate, bookingDays, CARE, cartTotal, checkoutProblem, dateBoxValue, EMPTY_CART, hoursText, isMobile, refreshCart, rupees, timeSlots,
} from "@/lib/booking";
import { confirmPayment, PAYMENT_MESSAGES } from "@/lib/payment";
import { payWithRazorpay } from "@/lib/razorpay";
import { cart, openLogin, session, useInBrowser } from "@/lib/stores";
import CallSupport from "./CallSupport";
import LocationPicker from "./LocationPicker";
import PatientPhone from "./PatientPhone";
import { buttonClass, Field, inputClass, Notice, plainButtonClass } from "./ui";

const page = "site mx-auto min-h-dvh max-w-6xl px-4 pb-24 pt-24 sm:px-6 md:pt-28";
const card = "rounded-2xl border border-gray-200 bg-white p-5 sm:p-6";
const choice = "flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border border-gray-300 px-4 py-3 text-base font-semibold has-checked:border-[#1A5CFF] has-checked:bg-[#EEF3FF]";
const REUSE_MS = 10 * 60_000; // how long an unpaid booking can be paid again

export default function Checkout() {
  const ready = useInBrowser();
  const me = session.useValue();
  const saved = cart.useValue();
  if (!ready) return <main className={page} aria-busy="true" />;
  if (!saved.items.length) {
    return (
      <main className={page}>
        <h1 className="text-3xl font-bold">Your cart is empty</h1>
        <p className="mb-6 mt-2 text-lg text-gray-600">Choose a service first, then book your time.</p>
        <Link href="/book" className={buttonClass}>See services</Link>
      </main>
    );
  }
  if (!me) {
    return (
      <main className={page}>
        <h1 className="text-3xl font-bold">Log in to book</h1>
        <p className="mb-6 mt-2 text-lg text-gray-600">Your cart is saved. We use your number to send updates about the visit.</p>
        <button type="button" className={buttonClass} onClick={() => openLogin("Enter your mobile number to book.")}>Log in or sign up</button>
      </main>
    );
  }
  return <CheckoutForm key={me.token} user={me.user || {}} saved={saved} />;
}

function CheckoutForm({ user, saved }) {
  const router = useRouter();
  const own = { patientName: user.fullName || "", dob: dateBoxValue(user.dob), gender: user.gender ? user.gender.toLowerCase() : "" };
  const [form, setForm] = useState({
    ...own, issue: "",
    other: false, phone: "", verifiedPhone: "", // booking for another person: their number, checked by OTP
    address: "", pin: null, when: "asap", day: "", time: "",
  });
  const [details, setDetails] = useState({ patientName: "", dob: "", gender: "" }); // of the person not chosen now
  const [place, setPlace] = useState(null); // city, state, pincode of the pin
  const [photos, setPhotos] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [addressId, setAddressId] = useState(""); // a saved address, or "new"
  const [balance, setBalance] = useState(null);
  const [payWith, setPayWith] = useState("razorpay");
  const [busy, setBusy] = useState("");
  const [problem, setProblem] = useState(null);
  const [notice, setNotice] = useState("");
  const unpaid = useRef(null); // booking made but not paid yet: { sign, at, orderId, rzp }
  const walletKey = useRef(null);
  const working = useRef(false);

  const total = cartTotal(saved);
  const ownPhone = String(user.phone || "").replace(/\D/g, "").slice(-10);
  const set = (patch) => { setForm((f) => ({ ...f, ...patch })); setProblem(null); };

  // Keeps what was typed for each of the two. The person's own profile is never
  // changed by a booking for someone else.
  const bookFor = (other) => {
    if (other === form.other) return;
    setDetails({ patientName: form.patientName, dob: form.dob, gender: form.gender });
    set({ ...details, other });
  };

  useEffect(() => {
    let gone = false;
    track("checkout_opened", { serviceName: cart.get().items.map((i) => i.name).join(", "), amount: cartTotal(cart.get()) });
    // Today's prices, saved addresses and wallet balance. Each is optional: the
    // server checks the price again when booking.
    const care = cart.get().care;
    api("/categories?withNursing=true&withAttendant=true")
      .then((r) => r.categories.find((c) => c.slug === care))
      .then((c) => c && api(`/services?category=${c._id}&isActive=true`))
      .then((r) => {
        if (gone || !Array.isArray(r?.services)) return;
        const fresh = refreshCart(cart.get(), r.services);
        if (fresh.changed) { cart.set(fresh.cart); setNotice("Prices or services have changed since you added them. Please check the total."); }
      }).catch(() => {});
    api("/addresses").then((r) => {
      const usable = (r.addresses || []).filter((a) => a.location?.coordinates?.[0] || a.location?.coordinates?.[1]);
      if (gone || !usable.length) return;
      const first = usable.find((a) => a.isDefault) || usable[0];
      setAddresses(usable);
      setAddressId(first._id);
      setForm((f) => (f.pin || f.address ? f : { ...f, address: first.fullAddress, pin: { lat: first.location.coordinates[1], lng: first.location.coordinates[0] } }));
    }).catch(() => {});
    api("/wallet/balance").then((r) => {
      const b = Number(r.balance ?? r.walletBalance ?? r.data?.balance);
      if (!gone && Number.isFinite(b)) setBalance(b);
    }).catch(() => {});
    return () => { gone = true; };
  }, []);

  const useWallet = payWith === "wallet" && balance >= total;

  const done = (orderId) => {
    cart.set(EMPTY_CART);
    router.push(`/bookings/${orderId}?new=1`);
  };

  const addPhotos = (files) => {
    const good = [...files].filter((f) => ["image/jpeg", "image/png", "image/webp"].includes(f.type) && f.size <= 10 * 1024 * 1024);
    if (good.length < files.length) setNotice("Photos must be JPG, PNG or WebP, up to 10 MB each.");
    setPhotos((p) => [...p, ...good.map((file) => ({ file, url: URL.createObjectURL(file) }))].slice(0, 3));
  };

  const saveAddress = () => {
    // For the next booking. Not worth stopping this one if it fails.
    if (addressId && addressId !== "new") return;
    if (!place?.city || !place.state || !place.zipCode) return;
    api("/addresses", { method: "POST", body: { type: "home", fullAddress: form.address.trim(), city: place.city, state: place.state, zipCode: place.zipCode, ...form.pin } })
      .then(() => setAddressId("saved")).catch(() => {});
  };

  const pay = async () => {
    if (working.current) return;
    const p = checkoutProblem(form);
    if (p) {
      setProblem(p);
      document.getElementById(`section-${p.field}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    working.current = true;
    setNotice("");
    setBusy("Please wait...");
    let opened = false;
    try {
      const sign = JSON.stringify([form, saved, photos.map((x) => x.url)]);
      const again = unpaid.current;
      // Payment was closed and nothing changed: pay the same booking.
      if (!useWallet && again?.sign === sign && Date.now() - again.at < REUSE_MS) {
        await openRazorpay(again);
        opened = true;
        return;
      }
      let issueImages = [];
      if (photos.length) {
        setBusy("Sending photos...");
        const data = new FormData();
        photos.forEach((x) => data.append("images", x.file));
        issueImages = (await api("/orders/upload-issue-images", { method: "POST", form: data, timeout: 90_000 })).urls;
      }
      setBusy("Booking...");
      const { dob, age } = birthDate(form.dob);
      const body = {
        patientName: form.patientName.trim(), patientAge: age, patientDob: dob, patientGender: form.gender[0].toUpperCase() + form.gender.slice(1),
        // The doctor calls this number instead of the one that booked.
        ...(form.other ? { receiverName: form.patientName.trim(), receiverPhone: form.phone } : {}),
        address: form.address.trim(), location: form.pin, notes: form.issue.trim(), issueImages,
        services: saved.items.map((i) => ({ service: i.id, quantity: i.quantity, ...(i.hours ? { hours: i.hours } : {}) })),
        totalAmount: total, appointmentDateTime: appointmentIso(form), appBuild: WEB_BUILD,
      };
      if (useWallet) {
        // The same key for a retry, so it can never be paid twice.
        if (walletKey.current?.sign !== sign) walletKey.current = { sign, key: crypto.randomUUID() };
        const r = await api("/orders/create", { method: "POST", body: { ...body, paymentMethod: "wallet", idempotencyKey: walletKey.current.key } });
        saveAddress();
        return done(r.order._id);
      }
      const r = await api("/orders/create", { method: "POST", body });
      saveAddress();
      if (!r.razorpayOrder) return done(r.order._id); // local test server only
      unpaid.current = { sign, at: Date.now(), orderId: r.order._id, rzp: r.razorpayOrder };
      await openRazorpay(unpaid.current);
      opened = true;
    } catch (e) {
      if (e.code === "PRICE_CHANGED") setNotice(`${e.message} Open the service page again to refresh your cart.`);
      else {
        if (e.code === "INSUFFICIENT_WALLET_BALANCE") { setPayWith("razorpay"); setBalance(e.data?.balance ?? null); }
        setNotice(e.message);
      }
    } finally {
      if (!opened) { working.current = false; setBusy(""); }
    }
  };

  const openRazorpay = async ({ orderId, rzp }) => {
    setBusy("Opening payment...");
    const stop = (message) => { working.current = false; setBusy(""); setNotice(message); };
    const paid = await payWithRazorpay({ key: rzp.key, amount: rzp.amount, currency: rzp.currency, orderId: rzp.id, description: "Appointment Booking", user: { ...user, fullName: user.fullName || form.patientName } });
    if (!paid) {
      track("payment_failed", { serviceName: saved.items.map((i) => i.name).join(", "), amount: total, reason: "Closed the payment page" });
      return stop("Payment was not completed, so the visit is not booked yet. You can try again.");
    }
    setBusy("Confirming payment...");
    const outcome = await confirmPayment(() => api("/orders/verify-payment", { method: "POST", body: { ...paid, orderId } }));
    if (outcome === "confirmed") return done(orderId);
    if (outcome === "failed") unpaid.current = null;
    stop(PAYMENT_MESSAGES[outcome]);
  };

  const err = (field) => (problem?.field === field ? problem.message : "");
  const days = bookingDays();
  const slots = form.day ? timeSlots(form.day) : [];
  const care = CARE[saved.care];

  return (
    <main className={page}>
      <h1 className="mb-6 text-3xl font-bold sm:text-4xl">Book your visit</h1>
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <section className={card} aria-labelledby="h-patient">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 id="h-patient" className="text-xl font-bold">Patient</h2>
              <div role="group" aria-label="Who is the visit for?" className="flex rounded-full bg-gray-100 p-1">
                {[[false, "Yourself"], [true, "Other patient"]].map(([other, label]) => (
                  <button key={label} type="button" aria-pressed={form.other === other} onClick={() => bookFor(other)}
                    className="min-h-11 whitespace-nowrap rounded-full px-4 text-base font-semibold text-gray-700 aria-pressed:bg-[#1A5CFF] aria-pressed:text-white focus-visible:outline-2 focus-visible:outline-[#1A5CFF]">{label}</button>
                ))}
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div id="section-patientName" className="sm:col-span-2">
                <Field id="patientName" label="Patient's name" error={err("patientName")}>
                  <input id="patientName" autoComplete="off" maxLength={80} value={form.patientName} aria-invalid={Boolean(err("patientName"))} onChange={(e) => set({ patientName: e.target.value })} className={inputClass} />
                </Field>
              </div>
              {form.other && (
                <div id="section-patientPhone" className="sm:col-span-2">
                  <PatientPhone phone={form.phone} verified={isMobile(form.phone) && form.phone === form.verifiedPhone} error={err("patientPhone")}
                    // The booker's own number was already checked at login.
                    onChange={(phone) => set(phone === ownPhone ? { phone, verifiedPhone: phone } : { phone })} onVerified={(phone) => set({ verifiedPhone: phone })} />
                </div>
              )}
              <div id="section-dob">
                <Field id="dob" label="Date of birth" error={err("dob")}>
                  <input id="dob" type="date" min="1905-01-01" max={days[0].key} value={form.dob} aria-invalid={Boolean(err("dob"))} onChange={(e) => set({ dob: e.target.value })} className={inputClass} />
                </Field>
              </div>
              <div id="section-gender">
                <Field id="gender" label="Gender" error={err("gender")}>
                  <select id="gender" value={form.gender} aria-invalid={Boolean(err("gender"))} onChange={(e) => set({ gender: e.target.value })} className={inputClass}>
                    <option value="" disabled>Choose</option><option value="female">Female</option><option value="male">Male</option><option value="other">Other</option>
                  </select>
                </Field>
              </div>
              <div id="section-issue" className="sm:col-span-2">
                <Field id="issue" label="What help is needed?" error={err("issue")}>
                  <textarea id="issue" rows={3} maxLength={1000} value={form.issue} aria-invalid={Boolean(err("issue"))} onChange={(e) => set({ issue: e.target.value })} className={inputClass} placeholder="For example: fever since two days, or help with walking and bathing" />
                </Field>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {photos.map((x) => (
                <span key={x.url} className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={x.url} alt="Your photo" className="size-20 rounded-xl object-cover" />
                  <button type="button" aria-label="Remove photo" onClick={() => { URL.revokeObjectURL(x.url); setPhotos((p) => p.filter((y) => y !== x)); }} className="absolute -right-2 -top-2 flex size-8 items-center justify-center rounded-full bg-[#0D0D1A] text-white"><X size={16} /></button>
                </span>
              ))}
              {photos.length < 3 && (
                <label className={`${plainButtonClass} cursor-pointer focus-within:border-[#1A5CFF]`}>
                  <ImagePlus size={18} /> Add photo (optional)
                  <input type="file" accept="image/jpeg,image/png,image/webp" multiple className="sr-only" onChange={(e) => { addPhotos(e.target.files); e.target.value = ""; }} />
                </label>
              )}
            </div>
          </section>

          <section id="section-address" className={card} aria-labelledby="h-address">
            <h2 id="h-address" className="mb-5 text-xl font-bold">Visit address</h2>
            {addresses.length > 0 && (
              <fieldset className="mb-5 space-y-2">
                <legend className="sr-only">Saved addresses</legend>
                {addresses.map((a) => (
                  <label key={a._id} className={choice}>
                    <input type="radio" name="address" className="size-5 shrink-0 accent-[#1A5CFF]" checked={addressId === a._id}
                      onChange={() => { setAddressId(a._id); set({ address: a.fullAddress, pin: { lat: a.location.coordinates[1], lng: a.location.coordinates[0] } }); }} />
                    <span className="min-w-0"><span className="block capitalize">{a.type}</span><span className="block text-base font-normal text-gray-600">{a.fullAddress}</span></span>
                  </label>
                ))}
                <label className={choice}>
                  <input type="radio" name="address" className="size-5 shrink-0 accent-[#1A5CFF]" checked={addressId === "new" || addressId === "saved"} onChange={() => { setAddressId("new"); setPlace(null); set({ address: "", pin: null }); }} />
                  Another address
                </label>
              </fieldset>
            )}
            {(!addresses.length || addressId === "new" || addressId === "saved") && (
              <div className="space-y-5">
                <LocationPicker pin={form.pin} onPick={(pin, found) => { setPlace(found); set(found?.label ? { pin, address: found.label } : { pin }); }} />
                <Field id="address" label="Full address" hint="Add the house or flat number, floor and a landmark.">
                  <textarea id="address" rows={3} maxLength={400} autoComplete="street-address" value={form.address} onChange={(e) => set({ address: e.target.value })} className={inputClass} />
                </Field>
              </div>
            )}
            {err("address") && <p role="alert" className="mt-3 text-sm font-medium text-red-600">{err("address")}</p>}
          </section>

          <section id="section-time" className={card} aria-labelledby="h-time">
            <h2 id="h-time" className="mb-5 text-xl font-bold">When?</h2>
            <fieldset className="grid gap-2 sm:grid-cols-2">
              <legend className="sr-only">Time of the visit</legend>
              <label className={choice}><input type="radio" name="when" className="size-5 accent-[#1A5CFF]" checked={form.when === "asap"} onChange={() => set({ when: "asap" })} /><Zap size={18} /> As soon as possible</label>
              <label className={choice}><input type="radio" name="when" className="size-5 accent-[#1A5CFF]" checked={form.when === "slot"} onChange={() => set({ when: "slot", day: form.day || (timeSlots(days[0].key).length ? days[0].key : days[1].key) })} /> Choose a time</label>
            </fieldset>
            {form.when === "slot" && (
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field id="day" label="Day"><select id="day" value={form.day} onChange={(e) => set({ day: e.target.value, time: "" })} className={inputClass}>{days.map((d) => <option key={d.key} value={d.key}>{d.label}</option>)}</select></Field>
                <Field id="time" label="Time (India)"><select id="time" value={form.time} onChange={(e) => set({ time: e.target.value })} className={inputClass}><option value="" disabled>{slots.length ? "Choose" : "No time left today"}</option>{slots.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}</select></Field>
              </div>
            )}
            {err("time") && <p role="alert" className="mt-3 text-sm font-medium text-red-600">{err("time")}</p>}
          </section>
        </div>

        <aside className={`${card} lg:sticky lg:top-24`} aria-label="Bill">
          <h2 className="mb-4 text-xl font-bold">{care?.short}</h2>
          <ul className="space-y-3">
            {saved.items.map((i) => (
              <li key={i.id} className="flex justify-between gap-4 text-base">
                <span>{i.name}{i.hours ? ` (${hoursText(i.hours)})` : ""}{i.quantity > 1 ? ` × ${i.quantity}` : ""}</span>
                <span className="shrink-0 font-semibold tabular-nums">{rupees(i.price * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <Link href={`/book/${saved.care}`} className="mt-2 inline-flex min-h-11 items-center text-base font-bold text-[#1A5CFF] no-underline">Change services</Link>
          <p className="flex justify-between border-t border-gray-200 pt-4 text-xl font-bold"><span>Total</span><span className="tabular-nums">{rupees(total)}</span></p>
          {balance >= total && total > 0 && (
            <fieldset className="mt-5 space-y-2">
              <legend className="mb-2 text-sm font-semibold">Pay with</legend>
              <label className={choice}><input type="radio" name="pay" className="size-5 accent-[#1A5CFF]" checked={!useWallet} onChange={() => setPayWith("razorpay")} /> UPI, card or netbanking</label>
              <label className={choice}><input type="radio" name="pay" className="size-5 accent-[#1A5CFF]" checked={useWallet} onChange={() => setPayWith("wallet")} /><span>HealthKo wallet <span className="block text-sm font-normal text-gray-600">Balance {rupees(balance)}</span></span></label>
            </fieldset>
          )}
          {notice && <div className="mt-5"><Notice>{notice}</Notice></div>}
          {problem && <div className="mt-5"><Notice>{problem.message}</Notice></div>}
          <button type="button" onClick={pay} disabled={Boolean(busy)} className={`${buttonClass} mt-5 w-full`}>{busy || `Pay ${rupees(total)}`}</button>
          <div className="mt-3"><CallSupport text="Need help?" /></div>
        </aside>
      </div>
    </main>
  );
}
