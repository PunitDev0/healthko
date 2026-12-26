// The page itself is a client component, so its title/description live here.
export const metadata = {
  title: "About Us | HealthKo",
  description: "HealthKo by AHS Healthcare Private Limited brings doctors, nursing care, lab tests and medicines to your home in Delhi NCR.",
  alternates: { canonical: "/about" },
};

export default function Layout({ children }) {
  return children;
}
