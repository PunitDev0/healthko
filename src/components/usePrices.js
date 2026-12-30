"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { session, useInBrowser } from "@/lib/stores";

/**
 * Prices are shown only after login, so they are never part of the page itself:
 * they are read here, once there is a logged-in person.
 * read = server answer -> list. Returns { me, list, error, retry }.
 */
export default function usePrices(path, read) {
  const ready = useInBrowser();
  const user = session.useValue();
  const me = ready && Boolean(user);
  const [answer, setAnswer] = useState({ list: null, error: "" });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!me || !path) return undefined;
    let gone = false;
    api(path)
      .then((r) => !gone && setAnswer({ list: read(r), error: "" }))
      .catch((e) => !gone && setAnswer((a) => ({ ...a, error: e.message })));
    return () => { gone = true; };
  }, [me, path, read, attempt]);
  return { ready, me, list: me ? answer.list : null, error: me && !answer.list ? answer.error : "", retry: () => setAttempt((n) => n + 1) };
}
