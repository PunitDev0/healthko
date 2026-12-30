"use client";
// Razorpay's payment box, and adding money to the HealthKo wallet with it.
import { api, ApiError } from "./api";
import { confirmPayment } from "./payment";

let script;
const loadRazorpay = () =>
  (script ||= new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const s = Object.assign(document.createElement("script"), { src: "https://checkout.razorpay.com/v1/checkout.js", onload: resolve });
    s.onerror = () => { script = null; s.remove(); reject(new Error("The payment page could not open. Please check your internet and try again.")); };
    document.head.append(s);
  }));

/** Opens the box. Resolves with Razorpay's answer, or null if the person closed it. */
export async function payWithRazorpay({ key, amount, currency = "INR", orderId, description, user = {} }) {
  await loadRazorpay();
  return new Promise((resolve) => {
    new window.Razorpay({
      key, amount, currency, order_id: orderId, name: "HealthKo", description,
      image: `${window.location.origin}/assets/logo/icon.svg`,
      prefill: { name: user.fullName || "", contact: user.phone || "", email: user.email || "" },
      theme: { color: "#1A5CFF" },
      handler: resolve,
      modal: { ondismiss: () => resolve(null) },
    }).open();
  });
}

const TOPUP_MESSAGES = {
  processing: "Your payment is still being processed. The money will show in your wallet in a few minutes. Do not pay again until you have checked.",
  failed: "Your payment did not go through, so no money was added. If money was deducted, your bank normally returns it.",
  rejected: "We could not verify this payment. If money was deducted, please call HealthKo support before paying again.",
  unknown: "We could not confirm your payment right now. Please check your wallet before you pay again.",
};

/** Adds money. Resolves true when the server has added it, false if the box was closed. */
export async function addToWallet(amount, user) {
  const { data } = await api("/wallet/add-money/create-order", { method: "POST", body: { amount } });
  const paid = await payWithRazorpay({ key: data.key, amount: data.amount, currency: data.currency, orderId: data.razorpayOrderId, description: "Add money to HealthKo wallet", user });
  if (!paid) return false;
  const outcome = await confirmPayment(() => api("/wallet/add-money/verify", { method: "POST", body: { ...paid, amountAdded: amount } }));
  if (outcome === "confirmed") return true;
  throw new ApiError(TOPUP_MESSAGES[outcome]);
}

export const walletBalance = async () => Number((await api("/wallet/balance")).balance) || 0;
