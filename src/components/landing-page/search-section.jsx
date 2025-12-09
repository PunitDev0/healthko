"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Search, SlidersHorizontal } from "lucide-react";

export default function SearchSection() {
  const services = [
    { title: "High Qualified Doctors", image: "/assets/service1.png" },
    { title: "Emergency Care Services", image: "/assets/service2.png" },
    { title: "Modern Medical Equipments", image: "/assets/service3.png" },
    { title: "24/7 Ambulance Services", image: "/assets/service4.png" },
  ];

  return (
    <section className="w-full pb-20 px-4 md:px-8 bg-white">

      {/* SEARCH BAR fade + slide-in */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto mb-12 -translate-y-6"
      >
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="flex items-center justify-between w-full border-2 border-[#0EA4EF] rounded-full px-6 py-3 shadow-md bg-white"
        >
          <div className="flex items-center gap-3 flex-1">
            <Search className="text-[#0EA4EF] w-6 h-6" />
            <input
              type="text"
              placeholder="Search Your services Here"
              className="w-full outline-none text-gray-700 text-lg"
            />
          </div>

          <motion.button
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-full hover:bg-gray-100 transition"
          >
            <SlidersHorizontal className="text-gray-600 w-6 h-6" />
          </motion.button>
        </motion.div>
      </motion.div>

      {/* SERVICES GRID */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15, duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            className="relative rounded-xl overflow-hidden shadow-xl cursor-pointer"
          >
            {/* Image */}
            <Image
              src={item.image}
              width={500}
              height={400}
              className="w-full h-[260px] object-cover"
              alt={item.title}
            />

            {/* Gradient (STATIC - NO hover animation) */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0EA4EF]/90" />

            {/* Text (STATIC - NO hover animation) */}
            <div className="absolute bottom-5 left-0 right-0 text-center px-3">
              <h3 className="text-white font-semibold text-lg mb-1">
                {item.title}
              </h3>
              <p className="text-white text-sm leading-tight">
                Lorem ipsum dolor sit amet consectetur.
                Imperdiet cursus neque massa pharetra eu.
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
