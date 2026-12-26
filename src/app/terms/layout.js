// The page itself is a client component, so its title/description live here.
export const metadata = {
  title: "Terms & Conditions | HealthKo",
  description: "Terms and conditions for using HealthKo services, website and apps.",
  alternates: { canonical: "/terms" },
};

export default function Layout({ children }) {
  return children;
}
