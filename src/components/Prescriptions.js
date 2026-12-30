"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FileText } from "lucide-react";
import { api } from "@/lib/api";
import { whenLabel } from "@/lib/booking";
import { Notice, plainButtonClass } from "./ui";

export default function Prescriptions() {
  const [list, setList] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let gone = false;
    api("/orders").then((r) => !gone && setList((r.orders || []).filter((o) => o.prescription?.pdfUrl || o.prescription?.medicines?.length))).catch((e) => !gone && setError(e.message));
    return () => { gone = true; };
  }, []);
  if (error) return <Notice>{error}</Notice>;
  if (!list) return <p role="status" className="text-lg text-gray-600">Loading...</p>;
  if (!list.length) return <p className="text-lg text-gray-600">Prescriptions from your HealthKo doctors will show here.</p>;
  return (
    <ul className="space-y-4">
      {list.map((o) => (
        <li key={o._id} className="rounded-2xl border border-gray-200 bg-white p-5">
          <h2 className="text-lg font-bold">{o.assignedDoctor?.fullName || "HealthKo doctor"}</h2>
          <p className="text-base text-gray-600">For {o.patientName}, {whenLabel(o.prescription.generatedAt || o.appointmentDateTime)}</p>
          <PrescriptionLines prescription={o.prescription} />
          <div className="mt-4 flex flex-wrap gap-3">
            {o.prescription.pdfUrl && <a href={o.prescription.pdfUrl} target="_blank" rel="noopener noreferrer" className={plainButtonClass}><FileText size={18} /> Open PDF</a>}
            <Link href={`/bookings/${o._id}`} className={plainButtonClass}>See booking</Link>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function PrescriptionLines({ prescription: p }) {
  return (
    <>
      {p.medicines?.length > 0 && <ul className="mt-3 list-disc space-y-1 pl-6 text-base">{p.medicines.map((m, i) => <li key={i}><strong>{m.name}</strong>{[m.dosage, m.frequency, m.duration, m.instructions].filter(Boolean).map((x) => `, ${x}`).join("")}</li>)}</ul>}
      {p.notes && <p className="mt-3 whitespace-pre-line text-base">{p.notes}</p>}
    </>
  );
}
