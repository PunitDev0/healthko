// The page itself is a client component, so its title/description live here.
export const metadata = {
  title: "Privacy Policy | HealthKo",
  description: "How HealthKo collects, uses and protects your personal and health information.",
  alternates: { canonical: "/privacy" },
};

export default function Layout({ children }) {
  return children;
}
