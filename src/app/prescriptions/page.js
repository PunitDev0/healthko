import Prescriptions from "@/components/Prescriptions";
import Private from "@/components/Private";
export const metadata = { title: "Prescriptions | HealthKo", robots: { index: false } };
export default function PrescriptionsPage() {
  return <Private title="Prescriptions" text="Log in to see your prescriptions."><Prescriptions /></Private>;
}
