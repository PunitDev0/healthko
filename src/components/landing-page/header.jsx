"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ShoppingCart, Upload, Menu, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const linksRef = useRef([]);
  const headerRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { openAuth, user } = useAuth();
  const isAuthenticated = !!user;
  const navLinks = ["Home", "About us", "Services", "Contact us"];

  useEffect(() => {
    gsap.fromTo(
      linksRef.current,
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" }
    );
  }, []);

  // Hide on scroll down, show on scroll up
  useEffect(() => {
    let lastScroll = 0;
    const handleScroll = () => {
      const current = window.scrollY;
      if (current > lastScroll) {
        gsap.to(headerRef.current, { y: -100, duration: 0.4, ease: "power3.out" });
      } else {
        gsap.to(headerRef.current, { y: 0, duration: 0.4, ease: "power3.out" });
      }
      lastScroll = current;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      ref={headerRef}
      className="w-full fixed top-0 left-0 z-50 bg-white/60 backdrop-blur-lg shadow-sm border-b border-white/30 transition-all"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">

        {/* Logo */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Image src="/assets/logo/Healthko-logo.svg" width={150} height={50} alt="HealthKO" />
        </motion.div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center space-x-8 font-medium text-gray-800">
          {navLinks.map((text, i) => (
            <motion.a
              key={text}
              ref={(el) => (linksRef.current[i] = el)}
              className="cursor-pointer hover:text-[#127BD0]"
              whileHover={{ y: -2 }}
            >
              {text}
            </motion.a>
          ))}

          {/* Upload */}
          <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2 cursor-pointer font-medium">
            <Upload size={18} className="text-blue-600" />
            <span>Upload Prescription</span>
          </motion.div>
        </nav>

        {/* Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <motion.button
            onClick={isAuthenticated ? undefined : openAuth} // Add onClick logic for authenticated users if needed (e.g., navigate to booking)
            whileHover={isAuthenticated ? { scale: 1.05 } : {}}
            className={`rounded-full px-6 py-2 font-semibold flex items-center gap-2 shadow-md ${
              isAuthenticated
                ? "bg-gradient-to-r from-[#0C93F3] to-[#1cd1f9] text-white"
                : "bg-gray-200 text-gray-700 cursor-pointer hover:bg-gray-300"
            }`}
          >
            {isAuthenticated ? (
              <>
                Book Appointment <span className="text-lg">↗</span>
              </>
            ) : (
              "Login / Sign Up"
            )}
          </motion.button>

          <motion.button
            whileHover={isAuthenticated ? { scale: 1.1 } : {}}
            disabled={!isAuthenticated}
            className={`px-4 py-2 rounded-full flex items-center gap-2 font-medium ${
              isAuthenticated
                ? "border border-blue-400 text-blue-500 hover:bg-blue-50"
                : "border border-gray-300 text-gray-400 cursor-not-allowed"
            }`}
          >
            Cart <ShoppingCart size={18} />
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex items-center"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isMenuOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="md:hidden flex flex-col bg-white px-6 pb-4 gap-4 shadow-lg border-t"
        >
          {navLinks.map((text, i) => (
            <a key={i} className="py-2 text-gray-700 font-medium">{text}</a>
          ))}

          <button className="flex items-center gap-2 font-medium py-2">
            <Upload size={18} />
            Upload Prescription
          </button>

          <button
            onClick={isAuthenticated ? undefined : openAuth}
            className={`rounded-full px-6 py-2 font-semibold ${
              isAuthenticated
                ? "bg-gradient-to-r from-[#0C93F3] to-[#1cd1f9] text-white"
                : "bg-gray-200 text-gray-700 cursor-pointer hover:bg-gray-300"
            }`}
          >
            {isAuthenticated ? "Book Appointment" : "Login / Sign Up"}
          </button>

          <button
            disabled={!isAuthenticated}
            className={`px-4 py-2 rounded-full flex items-center gap-2 font-medium ${
              isAuthenticated
                ? "border border-blue-400 text-blue-500"
                : "border border-gray-300 text-gray-400 cursor-not-allowed"
            }`}
          >
            Cart <ShoppingCart size={18} />
          </button>
        </motion.div>
      )}
    </header>
  );
}