"use client";

import { motion } from "framer-motion";
import { ChevronLeft, Mail, Phone, MapPin, Target, Eye, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function AboutPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#fff", color: "#0D0D1A", minHeight: "100vh" }}>
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 h-20 z-50 transition-all duration-300 flex items-center px-8 border-b ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm border-black/5' : 'bg-transparent border-transparent'}`}>
        <Link href="/" className="flex items-center gap-2 text-[#0D0D1A] font-bold text-xl no-underline">
          <ChevronLeft size={20} />
          <span>HealthKo</span>
        </Link>
      </nav>

      <main className="max-w-4xl mx-auto pt-32 pb-20 px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 style={{ fontFamily: "'Familjen Grotesk', sans-serif", fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 800, marginBottom: 12, letterSpacing: "-0.03em" }}>
            About Us
          </h1>
          <p className="text-xl text-gray-500 mb-12">AHS Healthcare Private Limited – Powering HealthKo</p>

          <div className="space-y-16 text-[#3D3D50] leading-relaxed">
            <section>
              <p className="text-lg">
                HealthKo is a premium home healthcare service platform dedicated to bringing high-quality medical services directly to your doorstep. We believe that professional healthcare should be as convenient as it is reliable.
              </p>
            </section>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100">
                <Target className="text-blue-600 mb-4" size={32} />
                <h3 className="text-xl font-bold text-[#0D0D1A] mb-3">Our Mission</h3>
                <p>To make quality healthcare accessible and reliable for every household, ensuring timely medical intervention without the stress of travel.</p>
              </div>
              <div className="bg-indigo-50 p-8 rounded-3xl border border-indigo-100">
                <Eye className="text-indigo-600 mb-4" size={32} />
                <h3 className="text-xl font-bold text-[#0D0D1A] mb-3">Our Vision</h3>
                <p>To build a trusted home healthcare ecosystem that empowers people to manage their health proactively from the comfort of their homes.</p>
              </div>
            </div>

            <section>
              <h2 className="text-2xl font-bold text-[#0D0D1A] mb-6">Our Services</h2>
              <ul className="grid md:grid-cols-2 gap-4">
                {["Healthcare professionals at home", "Lab testing at home", "Medicine delivery", "Video consultations"].map((s, i) => (
                  <li key={i} className="flex items-center gap-3 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                    <span className="font-medium">{s}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#0D0D1A] mb-6">Our Strength</h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <ShieldCheck className="text-green-600 shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold text-[#0D0D1A]">Verified Professionals</h4>
                    <p>Every medical expert on our platform goes through a multi-level verification process.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <ShieldCheck className="text-green-600 shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold text-[#0D0D1A]">Strong Onboarding Checks</h4>
                    <p>Rigorous background and credential checks to ensure patient safety and care quality.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <ShieldCheck className="text-green-600 shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold text-[#0D0D1A]">Smart Matching System</h4>
                    <p>Intelligent dispatching to get the right expert to your home in the shortest possible time.</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
              <h3 className="text-lg font-bold text-[#0D0D1A] mb-6">Contact Details</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <MapPin className="text-blue-600 mt-1 shrink-0" size={20} />
                  <div>
                    <p className="font-bold text-[#0D0D1A]">AHS Healthcare Private Limited</p>
                    <p className="text-sm">Plot no 7, B2 Block, Sewak Park, Uttam Nagar, Delhi 110059</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="text-blue-600 shrink-0" size={20} />
                  <p className="text-sm font-medium">7870284914</p>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="text-blue-600 shrink-0" size={20} />
                  <p className="text-sm font-medium">support@healthko.in</p>
                </div>
              </div>
            </section>
          </div>
        </motion.div>
      </main>

      <footer className="border-t border-black/5 py-12 px-8 text-center text-sm text-gray-500 bg-white">
        <p>© 2026 AHS Healthcare Private Limited. All rights reserved.</p>
        <div className="flex items-center justify-center gap-6 mt-4 text-xs text-gray-400">
          <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <Link href="/contact" className="hover:text-blue-600 transition-colors">Contact Us</Link>
          <Link href="/privacy" className="hover:text-blue-600 transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-blue-600 transition-colors">Terms of Service</Link>
          <Link href="/refund" className="hover:text-blue-600 transition-colors">Refund Policy</Link>
        </div>
      </footer>
    </div>
  );
}
