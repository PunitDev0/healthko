// Video consultation rules (no browser code here, so they can be tested).
export const VIDEO = {
  slug: "video-consultation", short: "Video Consultation", href: "/video", action: "See doctors",
  tagline: "Talk to a doctor on video, from anywhere",
};
export const RING_MS = 45_000; // the doctor's phone rings this long
export const REMOTE_GONE_MS = 10_000; // doctor's video gone this long = call over

const same = (a, b) => Boolean(a) && String(a).trim().toLowerCase() === String(b).trim().toLowerCase();

/** Price for a doctor, the same rule as the server: own price, specialisation price, own fee. */
export function videoPriceOf(doctor, types) {
  if (doctor?.videoPrice > 0) return doctor.videoPrice;
  const type = types.find((t) => same(t.name, doctor?.specialization) || same(t.slug, doctor?.specialization));
  if (type?.price > 0) return type.price;
  return doctor?.consultationFee > 0 ? doctor.consultationFee : null;
}

/** Doctors of a treatment (all when none given): free and online first. */
export function doctorsFor(doctors, typeName) {
  const rank = (d) => (d.onlineStatus !== "online" ? 2 : d.isBusy ? 1 : 0);
  return doctors
    .filter((d) => d.user?._id && (!typeName || same(typeName, d.specialization) || (d.specializations || []).some((s) => same(typeName, s))))
    .sort((a, b) => rank(a) - rank(b) || (b.rating?.average || 0) - (a.rating?.average || 0));
}

/** Money missing in the wallet for a price, in whole rupees (0 = enough). */
export const shortfall = (balance, price) => Math.max(0, Math.ceil(price - (Number(balance) || 0)));

/** Why a call did not start / ended, for the patient. */
export function callEndText({ name, connected, reason, endedBy, message }) {
  if (reason === "insufficient_balance") return "There is not enough money in your wallet for this call. Add money and try again.";
  if (reason === "doctor_busy") return `${name} is in another call. Try again in a few minutes or choose another doctor.`;
  if (reason === "doctor_offline") return `${name} just went offline. Please choose another doctor.`;
  if (reason === "no_answer") return `${name} did not answer. You were not charged.`;
  if (reason === "lost") return "The connection was lost, so the call has ended.";
  if (!connected && endedBy === "doctor") return `${name} could not take the call. You were not charged.`;
  if (connected) return "The call has ended.";
  return message || `We could not reach ${name}. You were not charged. Please try again or choose another doctor.`;
}

/** Pretty call length: 65 -> "1:05". */
export const callClock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
