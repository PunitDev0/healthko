"use client";

import { ShieldCheck, Stethoscope, Wallet, Clock } from "lucide-react";

const PopularServices = () => {
  return (
    <div className="space-y-14">

      {/* ================= SERVICES GRID ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className={`relative bg-white rounded-2xl p-6 border transition-all duration-300
              hover:-translate-y-1 hover:shadow-xl
              ${
                i === 10
                  ? "border-blue-500 shadow-lg"
                  : "border-gray-100 shadow-sm"
              }
            `}
          >
            {/* Badge */}
            <span className="absolute top-4 right-4 text-[10px] px-2 py-1 rounded-full bg-blue-50 text-blue-600 font-medium">
              POPULAR
            </span>

            <h3 className="text-sm font-semibold leading-snug text-gray-800">
              Nursing Care Plan
            </h3>

            <p className="text-xs text-gray-500 mt-1">
              1 Nursing Service · Limited Offer
            </p>

            <div className="mt-4 inline-flex items-center gap-2 text-xs text-gray-500">
              <Clock size={14} />
              <span>1 Hour Session</span>
            </div>

            <div className="flex items-center justify-between mt-6">
              <div>
                <p className="text-[11px] text-gray-400">Starting at</p>
                <span className="font-semibold text-lg text-gray-900">
                  ₹ 599
                </span>
              </div>

              <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-6 py-2 rounded-full transition shadow-sm">
                + ADD
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ================= WHY CHOOSE US ================= */}
      <div className="bg-gradient-to-br from-[#ecffd6] to-[#f6ffe8] rounded-3xl p-10">
        <h2 className="text-xl font-semibold mb-8">
          Why Choose Us?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[
            {
              title: "24×7 Doctor Availability",
              desc: "Medical help anytime, day or night.",
              icon: <Clock className="text-green-600" size={22} />,
            },
            {
              title: "Specialist Access",
              desc: "Connect with trusted specialists instantly.",
              icon: <Stethoscope className="text-green-600" size={22} />,
            },
            {
              title: "Cost Effective",
              desc: "Affordable care from the comfort of home.",
              icon: <Wallet className="text-green-600" size={22} />,
            },
            {
              title: "Privacy & Security",
              desc: "100% confidential consultations.",
              icon: <ShieldCheck className="text-green-600" size={22} />,
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-5 border border-green-200 hover:shadow-md transition"
            >
              <div className="mb-3">{item.icon}</div>
              <h4 className="text-sm font-semibold">
                {item.title}
              </h4>
              <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default PopularServices;
