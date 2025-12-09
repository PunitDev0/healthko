"use client";

import { Calendar, Clock1 } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectItem, SelectContent } from "@/components/ui/select";
import { motion } from "framer-motion";

export default function AppointmentSection() {
  return (
    <section className="relative w-full py-20 bg-white/90 overflow-hidden">

      {/* BG */}
      <Image
        src="/assets/hero-bg.svg"
        alt="Background"
        fill
        priority
        className="absolute inset-0 object-cover opacity-95 -z-10"
      />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-4"
      >

        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0, y: 40 },
            show: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.6, staggerChildren: 0.15 },
            },
          }}
          className="text-center mb-14"
        >
          <motion.h2
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
            className="text-4xl md:text-5xl"
          >
            Book Your Appointment Today
          </motion.h2>

          <motion.p
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
            className="text-gray-500 max-w-2xl mx-auto mt-2"
          >
            Lorem ipsum dolor sit amet consectetur. Imperdiet cursus neque massa pharetra eu. Blandit senectus nec odio eget et.
          </motion.p>
        </motion.div>

        {/* FORM + PROMO */}
        <div className="grid md:grid-cols-2 gap-10 items-start">

          {/* FORM */}
          <motion.form
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.12 } },
            }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {[
              { label: "Name", placeholder: "Enter your full name" },
              { label: "Email Address", placeholder: "Enter your email address" },
              { label: "Phone Number", placeholder: "Enter your phone number" },
            ].map((field, i) => (
              <motion.div
                key={i}
                variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }}
                className="flex flex-col gap-1"
              >
                <label className="font-medium">{field.label}</label>
                <Input placeholder={field.placeholder} />
              </motion.div>
            ))}

            {/* Service */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
              className="flex flex-col gap-1"
            >
              <label className="font-medium">Service</label>
              <Select>
                <SelectTrigger className="bg-white">
                  <SelectValue placeholder="Choose a service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ortho">Orthopedic Checkup</SelectItem>
                  <SelectItem value="dental">Dental Consultation</SelectItem>
                  <SelectItem value="skin">Skin Care</SelectItem>
                  <SelectItem value="child">Pediatric Care</SelectItem>
                </SelectContent>
              </Select>
            </motion.div>

            {/* Date */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
              className="flex flex-col gap-1 relative"
            >
              <label className="font-medium">Appointment Date</label>
              <Input type="date" className="pr-10" />
              <Calendar className="absolute right-3 bottom-3 w-5 h-5 text-gray-400" />
            </motion.div>

            {/* Message */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
              className="col-span-2 flex flex-col gap-1"
            >
              <label className="font-medium">Additional Information</label>
              <Textarea className="min-h-[120px]" placeholder="Enter any special requests…" />
            </motion.div>

            {/* Submit button */}
            <motion.div
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
              className="col-span-2"
            >
              <Button className="w-full bg-gradient-to-r from-[#0AA9FF] to-[#0077FF] text-white py-6 rounded-lg hover:opacity-90">
                Schedule My Appointment →
              </Button>
            </motion.div>
          </motion.form>

          {/* RIGHT PROMO CARD */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative h-[60dvh] rounded-2xl overflow-hidden shadow-xl"
          >
            <Image
              src="/assets/appoitment-section.png"
              alt="Doctor"
              fill
              className="object-cover"
            />

            <div className="absolute inset-0 bg-black/40" />

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="absolute bottom-0 left-0 p-6 md:p-10 text-white"
            >
              <p>Your First step to Better Health</p>
              <h3 className="text-3xl font-bold leading-snug mt-2">
                Get 10% Off <br /> Your First Appointment!
              </h3>

              <div className="mt-6 flex gap-2 items-start opacity-90 text-sm">
                <div className="p-2 bg-white rounded-full">
                  <Clock1 className="text-blue-500" />
                </div>
                <div>
                  <p>Mon–Sat : 8:30am – 10:00pm</p>
                  <p>Sunday : 9:30am – 10:00pm</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}
