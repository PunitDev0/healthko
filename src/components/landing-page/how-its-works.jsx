"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function HowItWorksSection() {
  const steps = [
    {
      step: "01",
      title: "Book an appointment",
      desc: "Book an appointment online, by phone, or visit us in person",
      icon: "/assets/appointment.png",
    },
    {
      step: "02",
      title: "Get evaluated",
      desc: "Consult with our healthcare experts for a diagnosis.",
      icon: "/assets/evaluate.png",
    },
    {
      step: "03",
      title: "Receive care",
      desc: "Book your appointment online, over the phone, or in person",
      icon: "/assets/care.png",
    },
  ];

  return (
    <section className="w-full sm:py-28 sm:pb-32 bg-[#F7FAFF] overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="max-w-7xl mx-auto px-4 text-center"
      >
        {/* Blue Label Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Button className="rounded-full bg-gradient-to-r from-[#0AA9FF] to-[#0077FF] text-white px-6 py-2 mb-6 shadow">
            Our Work Process
          </Button>
        </motion.div>

        {/* Heading Animation */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl "
        >
          How it Work
        </motion.h2>

        {/* Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.18 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
        >
          {steps.map((item, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className={`bg-blue-50 ${
                index === 1 ? "translate-y-24" : ""
              } p-10 rounded-2xl border border-[#E0ECFF] shadow-[0px_4px_14px_rgba(185,207,255,0.35)] hover:shadow-lg transition-all`}
            >
              {/* Step Number */}
              <p className="text-6xl font-semibold text-left leading-none text-[#050505] tracking-tight">
                .{item.step}
                <span className="text-sm text-gray-500 font-medium ml-2 align-middle">
                  Step
                </span>
              </p>

              {/* Icon Circle */}
              <div className="w-[120px] h-[120px] rounded-full mx-auto flex items-center justify-center my-6">
                <Image
                  src={item.icon}
                  width={600}
                  height={600}
                  alt={item.title}
                />
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-900">
                {item.title}
              </h3>

              {/* Desc */}
              <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
