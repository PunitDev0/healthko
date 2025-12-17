'use client';

import Image from "next/image";
import { Search, ChevronRight, Locate, LocationEdit } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ServicesPage() {
  return (
    <div className="bg-[#f4f7fb] min-h-screen">

      {/* ================= HERO ================= */}
      <div className="relative h-[40vh] w-full">
        <Image
          src="/assets/service-bg.jpg"
          alt="Services"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />

        <div className="absolute bottom-6 left-10 text-white">
          <h1 className="text-[32px] font-semibold">Our Services</h1>
          <p className="text-sm mt-1 opacity-90">Home &gt; Services</p>
        </div>
      </div>

      {/* ================= MAIN WRAPPER ================= */}
      <div className="max-w-7xl mx-auto px-6 relative -mt-12 z-10">

        {/* ================= SEARCH BAR ================= */}
        <div className="bg-white rounded-2xl p-5 shadow-md">
          <div className="flex flex-col gap-4 ">
            <div className="flex items-center justify-between gap-10">
              <div className="flex items-center gap-3 border rounded-full px-5 py-3 w-full">
                <Search size={18} className="text-gray-400" />
                <input
                  className="w-full outline-none text-sm"
                  placeholder="Search Your Services Here"
                />
              </div>
              <div className="flex items-center">
                <LocationEdit />
                <span className="text-sm text-gray-500 ml-2">Your Location</span>
              </div>
            </div>

            <Tabs>
              <TabsList className="flex gap-3 flex-wrap bg-transparent">
                {["Popular", "Home Services", "Pharmacy", "Lab Tests"].map(
                  (item, i) => (
                    <TabsTrigger value={`${item}`} className={`data-[state=active]:bg-blue-100`}>{item}</TabsTrigger>
                  )
                )}
              </TabsList>
            </Tabs>
          </div>
        </div>

        {/* ================= TOP CONCERNS ================= */}
        <section className="mt-10">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-lg font-semibold">Top Concerns</h2>
            <button className="text-sm text-blue-600 flex items-center gap-1">
              View More <ChevronRight size={16} />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "General Health",
                desc: "Fever, Running Nose, Cough, Loose Motions",
              },
              {
                title: "Sexual Health",
                desc: "Erection Problems, Premature Ejaculation",
              },
              {
                title: "Women’s Health",
                desc: "Irregular Periods, Hot Flashes, Infertility",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 shadow-sm"
              >
                <h3 className="font-medium">{item.title}</h3>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  {item.desc}
                </p>

                <div className="flex justify-between items-center mt-5">
                  <span className="font-semibold text-lg">₹ 599</span>
                  <button className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-medium">
                    + ADD
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= SYMPTOMS ================= */}
        <section className="mt-12">
          <h2 className="text-lg font-semibold mb-6">
            Book a Service Doctor by Symptoms
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[
              "Fever",
              "Cough & Cold",
              "Stomach Infections",
              "Skin Infection",
              "Body Ache",
              "Breathlessness",
            ].map((item, i) => (
              <div
                key={i}
                className={`bg-white rounded-2xl p-6 text-center shadow-sm transition
                ${item === "Body Ache"
                    ? "border-2 border-blue-600"
                    : "border border-transparent"
                  }`}
              >
                <Image
                  src="/symptom.png"
                  alt={item}
                  width={110}
                  height={110}
                  className="mx-auto"
                />
                <p className="mt-4 text-sm font-medium">{item}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= WHY CHOOSE US ================= */}
        <section className="mt-14 bg-[#eaf8cf] rounded-2xl p-8">
          <h2 className="text-lg font-semibold mb-6">
            Why Choose Us?
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                title: "24 × 7 Availability",
                desc: "Doctors available round the clock",
              },
              {
                title: "Specialist Access",
                desc: "Consult top specialists anywhere",
              },
              {
                title: "Cost Effective",
                desc: "Affordable consultation from your home",
              },
              {
                title: "Privacy & Security",
                desc: "100% confidential consultations",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-5 shadow-sm"
              >
                <h4 className="font-medium text-sm">{item.title}</h4>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="h-16" />
      </div>
    </div>
  );
}
