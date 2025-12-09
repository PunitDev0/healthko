"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative w-full bg-white/80 overflow-hidden pt-24 md:pt-32">

      {/* BG */}
      <motion.div
      >
        <Image
          src="/assets/hero-bg.svg"
          alt="Background"
          fill
          priority
          className="absolute inset-0 object-cover opacity-95 -z-10"
        />
      </motion.div>

      <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10 lg:gap-20">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-2xl text-left space-y-6 md:space-y-8"
        >
          <motion.button
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            whileHover={{ scale: 1.07 }}
            className="bg-gradient-to-r from-[#0EA4EF] to-[#1BD5F9] text-white px-5 py-2 rounded-full text-sm md:text-base font-semibold shadow-sm"
          >
            Solution for better health
          </motion.button>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="text-4xl md:text-5xl lg:text-[70px] leading-tight text-gray-900"
          >
            Your Wellness, Our <br />
            <span className="text-[#0B8BEB]">Mission.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="text-gray-600 text-base md:text-lg max-w-lg"
          >
            Lorem ipsum dolor sit amet consectetur. Imperdiet cursus neque massa pharetra eu. Blandit senectus nec odio eget et. Sollicitudin urna consectetur lobortis habitant.
          </motion.p>

          {/* CTA BUTTONS */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.15, delay: 0.7 } }
            }}
            className="flex flex-col sm:flex-row gap-4 pt-2"
          >
            <motion.button
              variants={{ hidden: { y: 20 }, visible: { y: 0 } }}
              whileHover={{ scale: 1.04 }}
              className="px-6 py-3 border border-blue-500 rounded-full text-blue-600 font-semibold hover:bg-blue-50 transition"
            >
              Explore Services
            </motion.button>

            <motion.button
              variants={{ hidden: { y: 20 }, visible: { y: 0 } }}
              whileHover={{ scale: 1.08 }}
              className="bg-gradient-to-r from-[#0EA4EF] to-[#1BD5F9] text-white px-6 py-3 rounded-full flex items-center justify-center gap-2 font-semibold shadow"
            >
              Consult Now ↗
            </motion.button>
          </motion.div>

          {/* TRUST SECTION */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="flex items-center gap-3 pt-3"
          >
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.15 } }
              }}
              className="flex -space-x-3"
            >
              {["/user1.jpg", "/user2.jpg", "/user3.jpg"].map((src, index) => (
                <motion.div
                  key={index}
                  variants={{
                    hidden: { scale: 0, opacity: 0 },
                    visible: { scale: 1, opacity: 1 }
                  }}
                >
                  <Image src={src} width={40} height={40} className="rounded-full border-2 border-white" alt="" />
                </motion.div>
              ))}
            </motion.div>

            <p className="font-semibold text-gray-700 text-sm md:text-base">
              50K+ Patients Trust Us
            </p>
          </motion.div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative w-full max-w-[450px] sm:max-w-[600px] md:max-w-[700px] lg:max-w-[900px]"
        >
          {/* Floating Doctor Image */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src="/assets/img.png"
              width={2000}
              height={2000}
              className="w-full h-auto object-contain drop-shadow-xl"
              alt="Doctor with Patient"
              priority
            />
          </motion.div>

          {/* BADGES (Now floating too 🎯) */}
          {[ 
            { text: "Better Health", class: "top-[30%] right-[18%]" },
            { text: "Your Health, Our Priority", class: "bottom-[28%] left-[5%]" },
            { text: "Better Care", class: "top-[42%] right-[-6%]" },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + index * 0.2, duration: 0.6 }}
              className={`hidden md:block absolute ${item.class} bg-white shadow-md px-4 py-1 rounded-full text-xs font-medium text-gray-700`}
              whileHover={{ scale: 1.1 }}
            >
              <motion.span
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2 + index, repeat: Infinity }}
              >
                {item.text}
              </motion.span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
