"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Card } from "@/components/ui/card";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const categories = [
  "All Experts",
  "Orthopedics",
  "Dermatology",
  "Oncology",
  "Gastroenterology",
  "Urology",
  "Nephrology",
  "Rheumatology",
];

const doctors = [
  { name: "Dr. Emily Carter", specialist: "Orthopedic Surgeon", image: "/assets/doctor1.png" },
  { name: "Dr. Michael Rao", specialist: "Orthopedic Surgeon", image: "/assets/doctor2.png" },
  { name: "Dr. Sarah Malik", specialist: "Orthopedic Surgeon", image: "/assets/doctor5.png" },
  { name: "Dr. Jay Mehta", specialist: "Orthopedic Surgeon", image: "/assets/doctor1.png" },
  { name: "Dr. Jay Mehta", specialist: "Orthopedic Surgeon", image: "/assets/doctor2.png" },
  { name: "Dr. Jay Mehta", specialist: "Orthopedic Surgeon", image: "/assets/doctor3.png" },
  { name: "Dr. Jay Mehta", specialist: "Orthopedic Surgeon", image: "/assets/doctor4.png" },
  { name: "Dr. Jay Mehta", specialist: "Orthopedic Surgeon", image: "/assets/doctor2.png" },
];

export default function ExpertsSection() {
  return (
    <section className="py-24 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6 text-center space-y-6"
      >
        {/* Heading */}
        <motion.div
          className="relative flex flex-col items-center"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.15 }}
          variants={{
            hidden: { opacity: 0, y: 30 },
            show: { opacity: 1, y: 0 },
          }}
        >
          <div className="flex items-center gap-2 justify-center">
            <motion.h2 variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} className="text-4xl md:text-5xl leading-tight">
              Dedicated
            </motion.h2>

            {/* Avatar group */}
            <motion.div
              variants={{
                hidden: { opacity: 0, scale: 0.9 },
                show: { opacity: 1, scale: 1 },
              }}
              transition={{ duration: 0.4 }}
              className="flex -space-x-3"
            >
              {["doctor1", "doctor2", "doctor3", "doctor4", "doctor5"].map((doc, i) => (
                <Image
                  key={i}
                  src={`/assets/${doc}.png`}
                  width={45}
                  height={45}
                  alt="Doctor Avatar"
                  className="rounded-full border-2 border-white"
                />
              ))}
            </motion.div>

            <motion.h2 variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} className="text-4xl md:text-5xl text-[#0B8BEB] leading-tight">
              Experts
            </motion.h2>
          </div>

          <motion.h3
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
            className="text-4xl md:text-5xl leading-tight mt-2"
          >
            Driving Exceptional Care
          </motion.h3>

          <motion.p
            variants={{ hidden: { opacity: 0.3 }, show: { opacity: 1 } }}
            className="max-w-2xl mx-auto text-gray-500 mt-4"
          >
            Lorem ipsum dolor sit amet consectetur. Imperdiet cursus neque massa pharetra eu...
          </motion.p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <ToggleGroup type="single" defaultValue="All Experts" className="flex flex-wrap justify-center gap-3 pt-2">
            {categories.map((cat) => (
              <ToggleGroupItem
                key={cat}
                value={cat}
                className="px-6 py-2 rounded-full text-sm font-medium border border-gray-200
                data-[state=on]:bg-gradient-to-r from-[#0EA4EF] to-[#1BD5F9] data-[state=on]:text-white shadow-sm"
              >
                {cat}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </motion.div>

        {/* Swiper Slider */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative"
        >
          <Swiper
            modules={[Navigation, Pagination]}
            pagination={{ el: ".custom-pagination", clickable: true }}
            navigation={{ nextEl: ".nextSlide-btn", prevEl: ".prevSlide-btn" }}
            breakpoints={{
              320: { slidesPerView: 1.1, spaceBetween: 15 },
              640: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 4, spaceBetween: 20 },
            }}
            className="pt-10 pb-14"
          >
            {doctors.map((doc, i) => (
              <SwiperSlide key={i}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <Card className="relative rounded-3xl overflow-hidden shadow-lg group cursor-pointer p-0">
                    <Image
                      src={doc.image}
                      width={350}
                      height={350}
                      alt={doc.name}
                      className="object-cover w-full h-[350px] group-hover:scale-105 transition duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 text-left">
                      <h3 className="text-white font-semibold text-lg">{doc.name}</h3>
                      <p className="text-white/80 text-sm">{doc.specialist}</p>
                    </div>
                  </Card>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="absolute -bottom-6 right-0 -translate-x-1/2 flex gap-3"
          >
            <Button size="icon" variant="outline" className="rounded-full prevSlide-btn">
              <ArrowLeft size={18} />
            </Button>
            <Button size="icon" variant="outline" className="rounded-full nextSlide-btn">
              <ArrowRight size={18} />
            </Button>
          </motion.div>

          {/* Custom Pagination */}
          <div className="custom-pagination !relative !bottom-0 mt-8 flex justify-center" />
        </motion.div>

      </motion.div>
    </section>
  );
}
