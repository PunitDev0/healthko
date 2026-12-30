"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import * as Menu from "@radix-ui/react-dropdown-menu";
import { CalendarCheck, ChevronDown, CircleUser, FileText, House, LogOut, Stethoscope, Video, Wallet } from "lucide-react";
import { CARE, CARE_SLUGS } from "@/lib/booking";
import LoginLink from "./LoginLink";
import { openLogin, session } from "@/lib/stores";

const menuBox = "site z-[120] min-w-60 rounded-2xl border border-gray-100 bg-white p-2 shadow-xl";
const menuItem = "flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-base font-medium text-[#0D0D1A] no-underline outline-none data-[highlighted]:bg-[#EEF3FF] data-[highlighted]:text-[#1A5CFF]";
const topLink = "flex min-h-11 items-center gap-1 whitespace-nowrap rounded-full px-2 text-base sm:px-4 font-semibold text-gray-700 no-underline outline-none hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-[#1A5CFF]";

function LinkMenu({ label, links, Item = Link }) {
  return (
    <Menu.Root modal={false}>
      <Menu.Trigger className={topLink}>{label} <ChevronDown size={16} /></Menu.Trigger>
      <Menu.Portal>
        <Menu.Content align="start" sideOffset={8} className={menuBox}>
          {links.map((l) => <Menu.Item key={l.href} asChild><Item href={l.href} className={menuItem}>{l.label}</Item></Menu.Item>)}
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  );
}

/** Top bar on every page; on phones also an app-like bar at the bottom. */
export default function SiteHeader({ blogMenu }) {
  const path = usePathname();
  const router = useRouter();
  const me = session.useValue();
  const firstName = me?.user?.fullName?.trim().split(/\s+/)[0] || "Account";

  const tabs = [
    { label: "Home", icon: House, href: "/", on: path === "/" },
    { label: "Book", icon: Stethoscope, href: "/book", on: path.startsWith("/book") && !path.startsWith("/bookings") },
    { label: "Video", icon: Video, href: "/video", Item: LoginLink, on: path.startsWith("/video") },
    { label: "Bookings", icon: CalendarCheck, href: "/bookings", on: path.startsWith("/bookings") },
    { label: "Account", icon: CircleUser, href: "/account", on: ["/account", "/wallet", "/prescriptions"].some((p) => path.startsWith(p)) },
  ];

  return (
    <>
      <header className="site fixed inset-x-0 top-0 z-[100] border-b border-black/5 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:px-6">
          <Link href="/" className="mr-4 flex shrink-0 items-center" aria-label="HealthKo home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo/logo.svg" alt="HealthKo" className="h-8 w-auto sm:h-9" />
          </Link>
          <nav aria-label="Main" className="hidden items-center md:flex">
            <LinkMenu label="Book a visit" Item={LoginLink} links={CARE_SLUGS.map((s) => ({ href: `/book/${s}`, label: CARE[s].short }))} />
            <LoginLink href="/video" className={topLink}>Video consultation</LoginLink>
            <LinkMenu label="Blog" links={[{ href: "/blog", label: "All articles" }, ...blogMenu.map((c) => ({ href: `/blog/category/${c.slug}`, label: c.name }))]} />
            <Link href="/about" className={topLink}>About</Link>
            <Link href="/contact" className={topLink}>Contact</Link>
          </nav>
          <Link href="/blog" className={`${topLink} ml-auto md:hidden`}>Blog</Link>
          <div className="md:ml-auto">
            {me ? (
              <Menu.Root modal={false}>
                <Menu.Trigger className={topLink}><CircleUser size={20} /> <span className="max-w-16 truncate sm:max-w-28">{firstName}</span> <ChevronDown size={16} /></Menu.Trigger>
                <Menu.Portal>
                  <Menu.Content align="end" sideOffset={8} className={menuBox}>
                    <Menu.Item asChild><Link href="/bookings" className={menuItem}><CalendarCheck size={18} /> My bookings</Link></Menu.Item>
                    <Menu.Item asChild><Link href="/wallet" className={menuItem}><Wallet size={18} /> Wallet</Link></Menu.Item>
                    <Menu.Item asChild><Link href="/prescriptions" className={menuItem}><FileText size={18} /> Prescriptions</Link></Menu.Item>
                    <Menu.Item asChild><Link href="/account" className={menuItem}><CircleUser size={18} /> My account</Link></Menu.Item>
                    <Menu.Item className={menuItem} onSelect={() => { session.set(null); router.push("/"); }}><LogOut size={18} /> Log out</Menu.Item>
                  </Menu.Content>
                </Menu.Portal>
              </Menu.Root>
            ) : (
              <button type="button" onClick={() => openLogin()} className="min-h-11 whitespace-nowrap rounded-full bg-[#1A5CFF] px-5 text-base font-bold text-white hover:bg-[#0F3FCC]">Log in</button>
            )}
          </div>
        </div>
      </header>

      <nav aria-label="App" className="site fixed inset-x-0 bottom-0 z-[90] grid grid-cols-5 border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
        {tabs.map(({ label, icon: Icon, href, on, Item = Link }) => {
          const cls = `flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-semibold no-underline ${on ? "text-[#1A5CFF]" : "text-gray-600"}`;
          const inside = <><Icon size={22} /> {label}</>;
          return <Item key={label} href={href} className={cls} aria-current={on ? "page" : undefined}>{inside}</Item>;
        })}
      </nav>
    </>
  );
}
