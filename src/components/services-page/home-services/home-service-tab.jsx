"use client";

import Image from "next/image";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

const HomeServiceTab = () => {
  return (
    <section className="space-y-14">

      {/* ================= TOP CONCERNS ================= */}
      <div>
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-lg font-semibold">Top Concerns</h2>
          <button className="text-sm text-blue-600 flex items-center gap-1 hover:underline">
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
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition"
            >
              <h3 className="font-medium">{item.title}</h3>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                {item.desc}
              </p>

              <div className="flex justify-between items-center mt-5">
                <span className="font-semibold text-lg">₹ 599</span>
                <button className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-blue-700 transition">
                  + ADD
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= SYMPTOMS ================= */}
      <div>
        <h2 className="text-lg font-semibold mb-6 text-blue-700">
          Book a Service Doctor by Symptoms
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {[
            { title: "Fever", image: "/assets/fever.png" },
            { title: "Cough & Cold", image: "/assets/cough&cold.png" },
            { title: "Stomach Infections", image: "/assets/stomach-infection.png" },
            { title: "Skin Infection", image: "/assets/skin-infection.png" },
            { title: "Body Ache", image: "/assets/body-ache.png" },
            { title: "Breathlessness", image: "/assets/breathlessness.png" },
          ].map((item, i) => (
            <Link href="/services/home-service" key={i}>
              <div
              key={i}
              className={`bg-white rounded-2xl p-6 text-center transition-all duration-200 border
                ${
                  item.title === "Body Ache"
                    ? "border-blue-600 shadow-sm"
                    : "border-gray-100 hover:shadow-md"
                }`}
            >
              <Image
                src={item.image}
                alt={item.title}
                width={90}
                height={90}
                className="mx-auto"
              />

              <p className="mt-4 text-sm font-medium text-blue-700">
                {item.title}
              </p>
            </div>
            </Link>
            
          ))}
        </div>
      </div>

      {/* ================= WHY CHOOSE US ================= */}
      <div className="bg-[#eaf8cf] rounded-2xl p-8">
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
              className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition"
            >
              <h4 className="font-medium text-sm">{item.title}</h4>
              <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default HomeServiceTab;
