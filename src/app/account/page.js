import Account from "@/components/Account";
import Private from "@/components/Private";
export const metadata = { title: "My account | HealthKo", robots: { index: false } };
export default function AccountPage() {
  return <Private title="My account" text="Log in to see your bookings, wallet and prescriptions."><Account /></Private>;
}
