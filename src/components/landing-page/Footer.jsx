"use client";
import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-[#041B4E] text-white pt-20 pb-10 px-6 md:px-10 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto"
      >
        {/* Top Section */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-between w-full items-center"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Let’s Connect With Us
            </h2>
            <p className="text-gray-300 max-w-2xl mb-6">
              We're here to provide reliable healthcare information and services.
              Let’s build a healthier future together.
            </p>
          </div>

          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="px-6 py-2 rounded-full border border-white"
            >
              Contact Us
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="px-6 py-2 rounded-full bg-gradient-to-r from-[#0C93F3] to-[#1cd1f9] text-white flex items-center gap-2"
            >
              Make an Inquiry ↗
            </motion.button>
          </div>
        </motion.div>

        <div className="border-b border-white/20 my-6"></div>

        {/* Footer Columns */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-10 py-10"
        >
          {/* Logo */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 40 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
            }}
            className="space-y-3"
          >
            <Image
              src="/assets/logo/Healthko-logo.svg"
              width={140}
              height={50}
              alt="HealthKO"
            />
            <p className="text-gray-300 text-sm">
              Subscribe our newsletter for Update
            </p>

            <div className="flex items-center bg-white p-[3px] w-full rounded-full mt-3">
              <input
                type="text"
                placeholder="Enter Your email..."
                className="px-3 py-[6px] text-gray-800 text-sm rounded-full focus:outline-none"
              />
              <button className="px-5 text-xs py-2 bg-gradient-to-r from-[#0C93F3] to-[#1cd1f9] text-white rounded-full">
                Subscribe Now
              </button>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 40 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
            }}
          >
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><Link href="#">Home</Link></li>
              <li><Link href="#">About Us</Link></li>
              <li><Link href="#">Departments</Link></li>
              <li><Link href="#">Meet the Team</Link></li>
              <li><Link href="#">Testimonials</Link></li>
              <li><Link href="#">FAQ</Link></li>
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 40 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
            }}
          >
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><Link href="#">General Medicine</Link></li>
              <li><Link href="#">Pediatrics</Link></li>
              <li><Link href="#">Cardiology</Link></li>
              <li><Link href="#">Neurology</Link></li>
              <li><Link href="#">Orthopedics</Link></li>
              <li><Link href="#">Dermatology</Link></li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 40 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
            }}
          >
            <h4 className="font-semibold mb-4">Contact Information</h4>
            <p className="text-gray-300 text-sm">Phone: +89798687564</p>
            <p className="text-gray-300 text-sm mt-1">Email: hgacghxcjh@gmail.com</p>
            <p className="text-gray-300 text-sm mt-1">Address: 123 hjxsbb jcxb, nmcbcb bshjcb, 7474</p>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-white/20 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm gap-4"
        >
          <p>© 2024 [HealthKo] | Privacy Policy | Terms & Conditions | Accessibility</p>

          <div className="flex gap-4">
            <Facebook className="cursor-pointer hover:text-white" />
            <Instagram className="cursor-pointer hover:text-white" />
            <Linkedin className="cursor-pointer hover:text-white" />
            <Twitter className="cursor-pointer hover:text-white" />
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}
