"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, RefreshCcw, AlertTriangle } from "lucide-react";
import Link from "next/link";

export default function RefundPage() {


  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#fff", color: "#0D0D1A", minHeight: "100vh" }}>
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
              <p>
                To cancel or change a booking, please call us on <a href="tel:+919818381295" className="font-bold text-blue-600">+91 9818381295</a>.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-bold text-[#0D0D1A] mb-4">2. Refund Process</h3>
              <p className="mb-4">
                All eligible refunds will be processed within <strong>7 (seven) working days</strong>.
              </p>
              <p>
                The refund amount will be credited directly to the original payment method used at the time of booking.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-bold text-[#0D0D1A] mb-4 flex items-center gap-2">
                <AlertTriangle size={20} className="text-amber-600" /> 3. Non-Refundable Situations
              </h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Service already started or completed.</li>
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
                    <p className="text-sm">H-15/1, Malviya Nagar, Delhi 110017</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="text-blue-600 shrink-0" size={20} />
                  <p className="text-sm font-medium">+91 9818381295</p>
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
