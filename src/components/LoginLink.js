"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { withLogin } from "@/lib/stores";

/** A link that asks for login first and then opens the page. */
export default function LoginLink({ href, onClick, ...rest }) {
  const router = useRouter();
  return (
    <Link href={href} {...rest} onClick={(e) => {
      onClick?.(e);
      // Ctrl/Cmd click opens a new tab; that page asks for login itself.
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      withLogin("Log in to see services and prices.", () => router.push(href));
    }} />
  );
}
