"use client";

import { motion } from "framer-motion";
import { ChevronLeft, Mail, Phone, MapPin, XCircle, RefreshCcw, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function RefundPage() {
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
            Refund & Cancellation
          </h1>
          <p className="text-gray-500 mb-12">This policy is governed by AHS Healthcare Private Limited for services provided under HealthKo.</p>

          <div className="space-y-12 text-[#3D3D50] leading-relaxed">
            <section className="bg-green-50/50 p-8 rounded-3xl border border-green-100">
              <h2 className="text-xl font-bold text-[#0D0D1A] mb-4 flex items-center gap-2">
                <RefreshCcw size={20} className="text-green-600" /> 1. Cancellation Policy
              </h2>
              <p className="mb-4">
                Users can cancel bookings up to <strong>1 hour before the scheduled service time</strong>. In such cases, a <strong>100% refund</strong> will be provided to the user.
              </p>
            </section>

            <section className="bg-red-50/50 p-8 rounded-3xl border border-red-100">
              <h3 className="text-lg font-bold text-[#0D0D1A] mb-4 flex items-center gap-2">
                <XCircle size={20} className="text-red-600" /> 2. Late Cancellation
              </h3>
              <p>
                If cancellation is made <strong>less than 1 hour</strong> before the scheduled service, <strong>no refund will be issued</strong>. This policy ensures fairness to our healthcare professionals who are dispatched to your location.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-bold text-[#0D0D1A] mb-4">3. Refund Process</h3>
              <p className="mb-4">
                All eligible refunds will be processed within <strong>7 (seven) working days</strong>.
              </p>
              <p>
                The refund amount will be credited directly to the original payment method used at the time of booking.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-bold text-[#0D0D1A] mb-4 flex items-center gap-2">
                <AlertTriangle size={20} className="text-amber-600" /> 4. Non-Refundable Situations
              </h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Service already started or completed.</li>
                <li>Cancellation made within 1 hour of scheduled time.</li>
                <li>Incorrect or incomplete booking details provided by the user leading to service failure.</li>
              </ul>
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
          <Link href="/about" className="hover:text-blue-600 transition-colors">About Us</Link>
          <Link href="/contact" className="hover:text-blue-600 transition-colors">Contact Us</Link>
          <Link href="/privacy" className="hover:text-blue-600 transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-blue-600 transition-colors">Terms of Service</Link>
        </div>
      </footer>
    </div>
  );
}
