// The page itself is a client component, so its title/description live here.
export const metadata = {
  title: "Refund Policy | HealthKo",
  description: "HealthKo cancellation and refund policy for bookings and payments.",
  alternates: { canonical: "/refund" },
};

export default function Layout({ children }) {
  return children;
}
