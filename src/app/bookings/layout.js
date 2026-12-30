export const metadata = { title: "My bookings | HealthKo", robots: { index: false } };
export default function BookingsLayout({ children }) {
  return <main className="site mx-auto min-h-dvh max-w-3xl px-4 pb-24 pt-24 sm:px-6 md:pt-28">{children}</main>;
}
