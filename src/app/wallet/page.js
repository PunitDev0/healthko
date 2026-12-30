import Private from "@/components/Private";
import Wallet from "@/components/Wallet";
export const metadata = { title: "Wallet | HealthKo", robots: { index: false } };
export default function WalletPage() {
  return <Private title="HealthKo wallet" text="Log in to see your balance and payments."><Wallet /></Private>;
}
