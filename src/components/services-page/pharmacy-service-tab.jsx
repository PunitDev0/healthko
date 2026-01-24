"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";

const pharmacyData = [
  {
    title: "Liver Care",
    img: "/assets/pharmacy/Liver Care.png",
    tags: ["Hepatic support", "Silymarin"],
  },
  {
    title: "Cardiac Care",
    img: "/assets/pharmacy/Cardiac Care.png",
    tags: ["ACE/ARB", "Beta blockers"],
  },
  {
    title: "Hair Loss",
    img: "/assets/pharmacy/Hair Loss.png",
    tags: ["Minoxidil", "Nourishing oils"],
  },
  {
    title: "Kidney Care",
    img: "/assets/pharmacy/Kidney Care.png",
    tags: ["Stone relief", "UT support"],
  },
  {
    title: "Urinary Care",
    img: "/assets/pharmacy/Urinary Care.png",
    tags: ["UTIs", "Cranberry"],
  },
  {
    title: "Ear Condition",
    img: "/assets/pharmacy/Ear Condition.png",
    tags: ["Lubricant drops", "Allergy relief"],
  },
  {
    title: "Nasal Congestion",
    img: "/assets/pharmacy/Nasal Congestion.png",
    tags: ["Decongestants", "Saline sprays"],
  },
  {
    title: "Skin Infection",
    img: "/assets/pharmacy/Skin Infection.png",
    tags: ["Antibacterial", "Antifungal"],
  },
  {
    title: "Oral",
    img: "/assets/pharmacy/Oral.png",
    tags: ["Mouth gels", "Rinses"],
  },
  {
    title: "Eye Condition",
    img: "/assets/pharmacy/Eye Condition.png",
    tags: ["Lubricant drops", "Allergy relief"],
  },
];

export default function PharmacyService() {
  return (
    <div className="space-y-10">

      {/* ================= PRESCRIPTION BANNER ================= */}
      <div className="bg-[#eaffcc] rounded-2xl p-6 flex items-center justify-between">
        <div className="flex items-center gap-5">
          <Image
            src="/assets/pharmacy-prescription.png"
            alt="Prescription"
            width={200}
            height={200}
          />
          <div>
            <h3 className="font-semibold text-4xl">
              Order using prescription
            </h3>
            <p className="max-w-lg text-gray-600 text-2xl">
              Upload prescription and we will help place order on your behalf.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-full p-3 shadow">
          <ArrowUpRight size={60} />
        </div>
      </div>

      {/* ================= BODY PARTS HEADER ================= */}
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-base">
          For Your Body Parts
        </h2>

        <button className="text-sm text-blue-600 flex items-center gap-1">
          View More <ChevronDown size={14} />
        </button>
      </div>

      {/* ================= PHARMACY GRID ================= */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {pharmacyData.map((item, i) => (
          <div
            key={i}
            className="bg-[#f1f7ff] rounded-2xl p-5 text-center hover:shadow-md transition"
          >
            <Image
              src={item.img}
              alt={item.title}
              width={90}
              height={90}
              className="mx-auto"
            />

            <h4 className="text-sm font-medium mt-4">
              {item.title}
            </h4>

            <div className="flex flex-wrap justify-center gap-2 mt-3">
              {item.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-[11px] px-3 py-1 border border-blue-300 rounded-full text-blue-600 bg-white"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
