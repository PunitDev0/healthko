"use client";
// Calls from the patient's browser to the HealthKo server (login, booking).
import { session, openLogin } from "./stores";

const API = (process.env.NEXT_PUBLIC_API_URL || "https://healthko-backend-wkby.onrender.com/api").replace(/\/$/, "");

/** The same server without /api, for the live connection of a video call. */
export const API_ROOT = API.replace(/\/api$/, "");

/** Tells the server this patient can approve extra services (see addOns.js there). */
export const WEB_BUILD = 100000;

export class ApiError extends Error {
  constructor(message, status = 0, code, data) {
    super(message);
    this.status = status; // 0 = the server did not answer
    this.code = code;
    this.data = data;
  }
}

/** Resolves with the JSON answer or throws ApiError with a message to show. */
export async function api(path, { method = "GET", body, form, timeout = 45_000 } = {}) {
  const token = session.get()?.token;
  let res;
  try {
    res = await fetch(API + path, {
      method,
      headers: {
        ...(body ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: form || (body ? JSON.stringify(body) : undefined),
      credentials: "omit",
      signal: AbortSignal.timeout(timeout),
    });
  } catch {
    throw new ApiError("Couldn't reach HealthKo. Please check your internet and try again.");
  }
  const data = await res.json().catch(() => null);
  if (res.ok) return data;
  if (res.status === 401 && token) {
    session.set(null);
    openLogin("Please log in again to continue.");
  }
  const message = data?.error || data?.message;
  throw new ApiError(typeof message === "string" && message ? message : "Something went wrong. Please try again.", res.status, data?.code, data);
}

/** Tells the support team how far a booking got. Never blocks the page. */
export function track(step, meta) {
  if (!session.get()?.token) return;
  api("/auth/activity", { method: "POST", body: { step, meta, platform: "web" }, timeout: 8000 }).catch(() => {});
}
