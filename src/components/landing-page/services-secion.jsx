"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Home, Pill, FlaskConical, ArrowRight } from "lucide-react";

export default function ServicesFeature() {
  const services = [
    {
      title: "Healthcare Professionals at Your Home",
      icon: <Home size={28} />,
      desc: "Lorem ipsum dolor sit amet consectetur. Imperdiet cursus neque massa pharetra eu.",
      bg: "bg-[#052A66] text-white",
      arrowBg: "bg-white text-[#052A66]",
    },
    {
      title: "Pharmacy at Your Home",
      icon: <Pill size={28} />,
      desc: "Lorem ipsum dolor sit amet consectetur. Imperdiet cursus neque massa pharetra eu.",
      bg: "bg-white text-gray-900 border border-gray-200",
      arrowBg: "bg-blue-50 text-[#0EA4EF]",
    },
    {
      title: "Lab Tests at Your Home",
      icon: <FlaskConical size={28} />,
      desc: "Lorem ipsum dolor sit amet consectetur. Imperdiet cursus neque massa pharetra eu.",
      bg: "bg-white text-gray-900 border border-gray-200",
      arrowBg: "bg-blue-50 text-[#0EA4EF]",
    },
  ];

  return (
    <section className="relative w-full  bg-white/90 overflow-hidden">
      <Image
        src="/assets/hero-bg.svg"
        alt="bg"
        fill
        className="absolute inset-0 object-cover -z-10 opacity-95"
      />

      <div className="max-w-[1250px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">

        {/* LEFT SIDE */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0, x: -60 },
            show: {
              opacity: 1,
              x: 0,
              transition: { duration: 0.7, staggerChildren: 0.15 },
            },
          }}
          className="space-y-6"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, scale: 0.9 },
              show: { opacity: 1, scale: 1 },
            }}
            className="bg-gradient-to-r from-[#0EA4EF] to-[#1BD5F9] text-white px-6 py-2 
            rounded-full text-sm font-medium w-fit shadow-md"
          >
            Our Services
          </motion.div>

          <motion.h2
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.6 }}
            className="text-[42px] md:text-[50px]  leading-[1.2] text-gray-900 max-w-lg"
          >
            Bring your Journey to <span className="text-[#0B8BEB]">Better health</span> with our wellness Services.
          </motion.h2>

          {/* CARDS */}
          <motion.div
            variants={{
              show: { transition: { staggerChildren: 0.2 } },
            }}
            className="space-y-5 max-w-lg"
          >
            {services.map((item, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.6 }}
                whileHover={{ scale: 1.03 }}
                className={`${item.bg} px-6 py-5 rounded-3xl shadow-lg flex justify-between items-center`}
              >
                <div className="space-y-2 pr-3">
                  <div className="flex items-center gap-3 font-semibold text-lg">
                    {item.icon}
                    <span>{item.title}</span>
                  </div>
                  <p className="text-sm opacity-80 pr-5">{item.desc}</p>
                </div>

                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${item.arrowBg} shadow-md`}
                >
                  <ArrowRight size={18} />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE */}
        <div className="relative flex justify-center md:justify-end">

          {/* Diamond BG one-time fade + scale */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="absolute z-1 w-[470px] h-[470px] bg-linear-to-r
            from-[#0EA4EF] to-[#1BD5F9] rotate-45 rounded-[45px] top-14 right-8 -z-10"
          />

          {/* Doctor fade-in */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="z-10"
          >
            <Image
              src="/assets/female-doctor.png"
              width={900}
              height={900}
              className="object-contain drop-shadow-2xl translate-y-4"
              alt="Doctor"
              priority
            />
          </motion.div>

        </div>

      </div>
    </section>
  );
}
