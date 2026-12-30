// Booking rules of the website: time slots, hours, prices, cart. Same rules as
// the Patient App; the server always checks the price and time again.
// Times are India time (the visit is in India even if the person booking is not).

export const SUPPORT_PHONE = "9818381295";
export const PATIENT_APP_LINKS = {
  android: "https://play.google.com/store/apps/details?id=com.healthko.client_app",
  ios: "https://apps.apple.com/in/app/healthko/id6801448217",
};

// The services people can book here, in this order. A category that the admin
// has not created (or has switched off) is left out.
export const CARE = {
  "home-visit": {
    slug: "home-visit", short: "Home Visit Doctor", person: "doctor",
    tagline: "A doctor visits and examines you at home",
    heading: "Doctor home visit", seoTitle: "Doctor Home Visit in Delhi NCR | Book Online | HealthKo",
  },
  "nursing-care-at-home": {
    slug: "nursing-care-at-home", short: "Nursing Care", person: "nurse",
    tagline: "Trained nurses at home, by the visit or by the hour",
    heading: "Nursing care at home", seoTitle: "Nursing Care at Home in Delhi NCR | Book a Nurse Online | HealthKo",
  },
  "medical-attendant": {
    slug: "medical-attendant", short: "Medical Attendant", person: "attendant",
    tagline: "Trained attendants for daily care at home",
    heading: "Medical attendant at home", seoTitle: "Medical Attendant at Home in Delhi NCR | Book Online | HealthKo",
  },
};
export const CARE_SLUGS = Object.keys(CARE);
export const personFor = (careType) => ({ nursing: "nurse", attendant: "attendant" }[careType] || "doctor");

const IST_MS = 330 * 60_000;
const DAY_MS = 86_400_000;
const pad = (n) => String(n).padStart(2, "0");
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const MAX_DAYS_AHEAD = 30;

/** "2026-12-31" of a moment, in India. */
export const dayKey = (ms) => new Date(ms + IST_MS).toISOString().slice(0, 10);

/** Today and the next 30 days: [{ key, label }]. */
export function bookingDays(now = Date.now()) {
  return Array.from({ length: MAX_DAYS_AHEAD + 1 }, (_, i) => {
    const d = new Date(now + IST_MS + i * DAY_MS);
    const date = `${DAYS[d.getUTCDay()]}, ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
    return { key: d.toISOString().slice(0, 10), label: i === 0 ? `Today (${date})` : i === 1 ? `Tomorrow (${date})` : date };
  });
}

const clock = (h, m) => `${h % 12 === 0 ? 12 : h % 12}:${pad(m)} ${h < 12 ? "AM" : "PM"}`;
/** Every 15 minutes of the day; for today only slots that have not started. */
export function timeSlots(day, now = Date.now()) {
  const out = [];
  for (let min = 0; min < 24 * 60; min += 15) {
    const value = `${pad(Math.floor(min / 60))}:${pad(min % 60)}`;
    if (slotTime(day, value) > now) out.push({ value, label: clock(Math.floor(min / 60), min % 60) });
  }
  return out;
}

/** Milliseconds of "2026-12-31" + "15:30" India time (NaN if unreadable). */
export const slotTime = (day, time) => Date.parse(`${day}T${time}:00+05:30`);

/** What the server gets. ASAP = 15 minutes from now, like the app. Null = choose again. */
export function appointmentIso({ when, day, time }, now = Date.now()) {
  if (when === "asap") return new Date(now + 15 * 60_000).toISOString();
  const t = slotTime(day, time);
  return Number.isFinite(t) && t > now ? new Date(t).toISOString() : null;
}

/** "Thu, 31 Dec, 3:30 PM" in India time. */
export function whenLabel(value) {
  const t = new Date(value).getTime();
  if (!Number.isFinite(t)) return "";
  const d = new Date(t + IST_MS);
  return `${DAYS[d.getUTCDay()]}, ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}, ${clock(d.getUTCHours(), d.getUTCMinutes())}`;
}

/** "₹1,999" */
export const rupees = (n) => `₹${Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
export const hoursText = (h) => `${h} hour${Number(h) === 1 ? "" : "s"}`;

/** Hour choices of a service, or null for a fixed price. */
export function hourly(service) {
  const hp = service?.hourlyPricing;
  if (hp?.enabled !== true) return null;
  const slots = (hp.slots || []).filter((s) => s.hours > 0 && s.price > 0).sort((a, b) => a.hours - b.hours);
  if (!slots.length) return null;
  const perHour = Number(hp.perHourPrice) || 0;
  return { slots, custom: perHour > 0, perHour, min: hp.minHours || 1, max: hp.maxHours || 24 };
}

/** Price of a service for the chosen hours; null = these hours cannot be booked. */
export function priceOf(service, hours) {
  const h = hourly(service);
  if (!h) return Number(service?.price) || 0;
  const slot = h.slots.find((s) => s.hours === Number(hours));
  if (slot) return slot.price;
  const n = Number(hours);
  if (h.custom && Number.isInteger(n) && n >= h.min && n <= h.max) return Math.round(n * h.perHour * 100) / 100;
  return null;
}

// ── Cart: one kind of care per booking (one person comes to the home). ──
export const EMPTY_CART = { care: null, items: [] };
export const MAX_QUANTITY = 10;

export function addToCart(cart, care, service, hours) {
  const price = priceOf(service, hours);
  if (!(price > 0)) return cart;
  const isHourly = Boolean(hourly(service));
  const items = cart.care === care ? cart.items : [];
  const old = items.find((i) => i.id === service._id);
  const item = {
    id: service._id, name: service.name, price,
    quantity: isHourly ? 1 : Math.min(MAX_QUANTITY, (old?.quantity || 0) + 1),
    ...(isHourly ? { hours: Number(hours) } : {}),
  };
  return { care, items: old ? items.map((i) => (i.id === item.id ? item : i)) : [...items, item] };
}

export function setQuantity(cart, id, quantity) {
  const items = quantity < 1
    ? cart.items.filter((i) => i.id !== id)
    : cart.items.map((i) => (i.id === id && !i.hours ? { ...i, quantity: Math.min(MAX_QUANTITY, quantity) } : i));
  return items.length ? { ...cart, items } : EMPTY_CART;
}

export const cartTotal = (cart) => Math.round(cart.items.reduce((s, i) => s + i.price * i.quantity, 0) * 100) / 100;

/** Cart with today's prices; services no longer offered are dropped. */
export function refreshCart(cart, services) {
  const items = [];
  let changed = false;
  for (const i of cart.items) {
    const service = services.find((s) => s._id === i.id);
    const price = service ? priceOf(service, i.hours) : null;
    const stillSame = service && Boolean(hourly(service)) === Boolean(i.hours) && price > 0;
    if (!stillSame) { changed = true; continue; }
    if (price !== i.price || service.name !== i.name) changed = true;
    items.push({ ...i, price, name: service.name });
  }
  return { cart: items.length ? { ...cart, items } : EMPTY_CART, changed };
}

// ── Checks before paying ──
/** "1950-01-31" -> { dob: "31/1/1950" (the app's format), age } or null. */
export function birthDate(value, now = Date.now()) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ""));
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const [ty, tm, td] = dayKey(now).split("-").map(Number);
  const age = ty - y - (tm < mo || (tm === mo && td < d) ? 1 : 0);
  return age >= 0 && age <= 120 ? { dob: `${d}/${mo}/${y}`, age } : null;
}

/** The app's "31/1/1950" -> "1950-01-31" for a date box ("" if unreadable). */
export function dateBoxValue(dob) {
  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(String(dob || "").trim());
  return m ? `${m[3]}-${pad(m[2])}-${pad(m[1])}` : "";
}

/** First problem of the form as { field, message }, or null. */
/** An Indian mobile number of 10 digits. */
export const isMobile = (phone) => /^[6-9]\d{9}$/.test(phone || "");

export function checkoutProblem(f, now = Date.now()) {
  if (!f.patientName?.trim()) return { field: "patientName", message: "Enter the patient's name." };
  if (f.other && !isMobile(f.phone)) return { field: "patientPhone", message: "Enter the patient's 10-digit mobile number." };
  if (f.other && f.phone !== f.verifiedPhone) return { field: "patientPhone", message: "Verify the patient's mobile number with the OTP." };
  if (!birthDate(f.dob, now)) return { field: "dob", message: "Enter the patient's date of birth." };
  if (!f.gender) return { field: "gender", message: "Choose the patient's gender." };
  if (!f.issue?.trim()) return { field: "issue", message: "Tell us what help the patient needs." };
  if (!f.pin) return { field: "address", message: "Set the location on the map so we can send someone near you." };
  if (!f.address?.trim() || f.address.trim().length < 8) return { field: "address", message: "Enter the full address with the house number." };
  if (!appointmentIso(f, now)) return { field: "time", message: "Choose a time that has not passed." };
  return null;
}

/** Android / iPhone (also iPad) / other, from the browser. */
export function phoneKind(userAgent = "", touchPoints = 0) {
  if (/android/i.test(userAgent)) return "android";
  if (/iphone|ipad|ipod/i.test(userAgent) || (/macintosh/i.test(userAgent) && touchPoints > 1)) return "ios";
  return null;
}

/** The app popup shows at most once in 24 hours. */
export const popupDue = (lastShown, now = Date.now()) => !(now - Number(lastShown || 0) < DAY_MS);
