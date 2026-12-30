"use client";
import { openLogin, session, useInBrowser } from "@/lib/stores";
import { buttonClass } from "./ui";

/** Page for people who have logged in; others see the reason and a button. */
export default function Private({ title, text, children }) {
  const ready = useInBrowser();
  const me = session.useValue();
  return (
    <main className="site mx-auto min-h-dvh max-w-3xl px-4 pb-24 pt-24 sm:px-6 md:pt-28">
      <h1 className="mb-6 text-3xl font-bold sm:text-4xl">{title}</h1>
      {!ready ? null : me ? <div key={me.token}>{children}</div> : (
        <>
          <p className="mb-6 text-lg text-gray-600">{text}</p>
          <button type="button" className={buttonClass} onClick={() => openLogin(text)}>Log in</button>
        </>
      )}
    </main>
  );
}
