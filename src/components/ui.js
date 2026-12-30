"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useEffect } from "react";

export const buttonClass =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#1A5CFF] px-6 text-base font-bold text-white no-underline transition-colors hover:bg-[#0F3FCC] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A5CFF]";
export const plainButtonClass =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-5 text-base font-semibold text-[#0D0D1A] no-underline transition-colors hover:border-[#1A5CFF] hover:text-[#1A5CFF] disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A5CFF]";
export const inputClass =
  "block w-full min-h-12 rounded-xl border border-gray-300 bg-white px-4 py-3 text-base text-[#0D0D1A] placeholder:text-gray-400 focus:border-[#1A5CFF] focus:outline-none focus:ring-2 focus:ring-[#1A5CFF]/20 aria-[invalid=true]:border-red-500";

/**
 * A phone keyboard (and the browser's bar above it) lies on top of the page and
 * hides whatever is at the bottom. Tells the CSS how much is hidden
 * (--keyboard) and how much can be seen (--seen).
 */
function useKeyboardRoom(open) {
  useEffect(() => {
    const view = window.visualViewport;
    if (!open || !view) return undefined;
    const root = document.documentElement.style;
    const measure = () => {
      if (view.scale > 1.05) return; // zoomed in with two fingers, not a keyboard
      root.setProperty("--keyboard", `${Math.max(0, Math.round(window.innerHeight - view.height - view.offsetTop))}px`);
      root.setProperty("--seen", `${Math.round(view.height)}px`);
    };
    measure();
    view.addEventListener("resize", measure);
    view.addEventListener("scroll", measure);
    return () => {
      view.removeEventListener("resize", measure);
      view.removeEventListener("scroll", measure);
      root.removeProperty("--keyboard");
      root.removeProperty("--seen");
    };
  }, [open]);
}

/** Box in the middle on a laptop, sheet from the bottom on a phone. */
export function Modal({ open, onClose, title, description, children }) {
  useKeyboardRoom(open);
  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[300] bg-black/50" />
        <Dialog.Content
          {...(description ? {} : { "aria-describedby": undefined })}
          className="site fixed inset-x-0 bottom-[var(--keyboard,0px)] z-[301] max-h-[calc(var(--seen,100dvh)*0.94)] overflow-y-auto rounded-t-3xl bg-white p-6 pb-8 shadow-2xl focus:outline-none sm:inset-x-auto sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:w-[min(440px,calc(100vw-32px))] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-3xl"
        >
          <Dialog.Title className="pr-12 text-2xl font-bold text-[#0D0D1A]">{title}</Dialog.Title>
          {description && <Dialog.Description className="mt-2 text-base text-gray-600">{description}</Dialog.Description>}
          <Dialog.Close className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100" aria-label="Close">
            <X size={22} />
          </Dialog.Close>
          <div className="mt-5">{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function Field({ id, label, hint, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-[#0D0D1A]">{label}</label>
      {children}
      {error ? <p id={`${id}-note`} role="alert" className="mt-2 text-sm font-medium text-red-600">{error}</p>
        : hint ? <p id={`${id}-note`} className="mt-2 text-sm text-gray-500">{hint}</p> : null}
    </div>
  );
}

export function Notice({ tone = "error", children }) {
  const tones = { error: "border-red-200 bg-red-50 text-red-800", info: "border-blue-200 bg-blue-50 text-blue-900" };
  return <div role={tone === "error" ? "alert" : "status"} className={`rounded-xl border px-4 py-3 text-base ${tones[tone]}`}>{children}</div>;
}
