// What to tell the patient after Razorpay. Only the server decides that a
// booking is paid; same rules and words as the Patient App.

export const PAYMENT_MESSAGES = {
  processing: "Your payment is still being processed, so your booking is not confirmed yet. Please check My bookings in a few minutes. Do not pay again until you have checked.",
  failed: "Your payment did not go through, so this booking is not confirmed. You can try again. If money was deducted, your bank normally returns it.",
  rejected: "We could not verify this payment, so your booking is not confirmed. If money was deducted, please call HealthKo support before paying again.",
  unknown: "We could not confirm your payment right now. Please check My bookings before you try to pay again.",
};

/** Outcome of a failed verify call: { status (0 = no answer), code }. */
export function paymentOutcome({ status, code } = {}) {
  if (!status) return "unknown";
  if (code === "PAYMENT_NOT_CAPTURED") return "processing";
  if (code === "PAYMENT_FAILED") return "failed";
  if (code === "PAYMENT_GATEWAY_UNAVAILABLE" || status >= 500 || status === 401 || status === 429) return "unknown";
  return "rejected";
}

/** Asks the server up to 3 times; repeats only when there was no clear answer. */
export async function confirmPayment(verify, { attempts = 3, wait = (n) => new Promise((r) => setTimeout(r, n * 2000)) } = {}) {
  let outcome = "unknown";
  for (let n = 1; n <= attempts; n++) {
    try {
      await verify();
      return "confirmed";
    } catch (error) {
      outcome = paymentOutcome(error);
      if (outcome !== "unknown" || n === attempts) return outcome;
      await wait(n);
    }
  }
  return outcome;
}
