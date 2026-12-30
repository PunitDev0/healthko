"use client";
// Small shared states: who is logged in, the cart, the login box. Kept in this
// browser, and in step across open tabs.
import { useSyncExternalStore } from "react";
import { EMPTY_CART } from "./booking";

function createStore(key, empty, valid = () => true) {
  let value = empty;
  let loaded = false;
  const listeners = new Set();
  const load = () => {
    loaded = true;
    if (!key) return;
    try {
      const saved = JSON.parse(window.localStorage.getItem(key));
      value = saved && valid(saved) ? saved : empty;
    } catch {
      value = empty;
    }
  };
  const tell = () => listeners.forEach((l) => l());
  const get = () => {
    if (!loaded && typeof window !== "undefined") load();
    return value;
  };
  const set = (next) => {
    get();
    value = typeof next === "function" ? next(value) : next;
    if (key) {
      try {
        if (value == null) window.localStorage.removeItem(key);
        else window.localStorage.setItem(key, JSON.stringify(value));
      } catch { /* private browsing: works until the tab is closed */ }
    }
    tell();
  };
  const subscribe = (listener) => {
    const onStorage = (e) => {
      if (key && (e.key === key || e.key === null)) { load(); tell(); }
    };
    listeners.add(listener);
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  };
  // Must be called use + a word: only then does React Compiler treat it as a hook.
  return { get, set, useValue: () => useSyncExternalStore(subscribe, get, () => empty) };
}

/** { token, user } or null. */
export const session = createStore("healthko_session", null, (s) => typeof s.token === "string");
export const cart = createStore("healthko_cart", EMPTY_CART, (c) => Array.isArray(c.items));
const CLOSED = { open: false, reason: "", next: null };
export const loginBox = createStore(null, CLOSED);

export const openLogin = (reason = "", next = null) => loginBox.set({ open: true, reason, next });
export const closeLogin = () => loginBox.set(CLOSED);

/** Runs [next] now, or after the person has logged in. */
export const withLogin = (reason, next) => (session.get()?.token ? next() : openLogin(reason, next));

/** The running video call: { doctor, price, specialization } or null. */
export const videoCall = createStore(null, null);

const never = () => () => {};
/** False while the page is being prepared on the server (saved data unknown). */
export const useInBrowser = () => useSyncExternalStore(never, () => true, () => false);
