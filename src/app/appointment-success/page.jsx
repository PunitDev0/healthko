import { Suspense } from "react";
import AppointmentSuccessClient from "@/components/appoitment-success";

export default function AppointmentSuccessPage() {
  return (
    <Suspense fallback={<LoadingUI />}>
      <AppointmentSuccessClient />
    </Suspense>
  );
}

function LoadingUI() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-600 text-sm">Loading...</p>
    </div>
  );
}
