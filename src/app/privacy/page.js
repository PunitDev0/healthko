"use client";

import { motion } from "framer-motion";
import { ChevronLeft, Mail, Phone, MapPin, Lock, Shield, UserCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-gray-500 mb-12">This Privacy Policy explains how AHS Healthcare Private Limited collects and protects your data.</p>

          <div className="space-y-12 text-[#3D3D50] leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-[#0D0D1A] mb-4">1. Information We Collect</h2>
              <p className="mb-4">To provide accurate medical care, we collect the following information:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Personal Details:</strong> Name, phone number, and age.</li>
                <li><strong>Address:</strong> Location details for home visits and medicine delivery.</li>
                <li><strong>Medical Information:</strong> Health history, symptoms, and prescriptions.</li>
                <li><strong>Payment Details:</strong> Secure transaction info for service billing.</li>
              </ul>
            </section>

            <section>
              <h3 className="text-lg font-bold text-[#0D0D1A] mb-4">2. Usage</h3>
              <p className="mb-4">We use your information exclusively to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Provide and fulfill your requested healthcare services.</li>
                <li>Assign the appropriate healthcare professionals to your location.</li>
                <li>Improve our platform experience and customer support.</li>
              </ul>
            </section>

            <section>
              <h3 className="text-lg font-bold text-[#0D0D1A] mb-4">3. Data Sharing</h3>
              <p>Your data is shared ONLY with relevant healthcare professionals, diagnostic labs, and consulting doctors involved in your care. We <strong>never sell</strong> your personal or medical data to third parties.</p>
            </section>

            <section>
              <h3 className="text-lg font-bold text-[#0D0D1A] mb-4">4. Security</h3>
              <p>We implement strict internal data protection measures and encryption to ensure your personal health records remain confidential and secure.</p>
            </section>

            <section>
              <h3 className="text-lg font-bold text-[#0D0D1A] mb-4">5. Confidentiality</h3>
              <p>All medical professionals and staff at HealthKo are verified and bound by strict confidentiality agreements regarding patient data.</p>
            </section>

            <section>
              <h3 className="text-lg font-bold text-[#0D0D1A] mb-4">6. Data Retention</h3>
              <p className="mb-4">We retain personal information only for as long as necessary to provide our services, comply with legal obligations, resolve disputes, and enforce our agreements.</p>
              <p className="mb-4">User account information is retained while the account remains active. If a user requests account deletion, personal data will be deleted or anonymized within 30 days, except where retention is required by law.</p>
              <p>Medical records and healthcare-related information may be retained for a longer period where required under applicable healthcare regulations and legal obligations.</p>
            </section>

            <section>
              <h3 className="text-lg font-bold text-[#0D0D1A] mb-4">7. User Rights</h3>
              <p>Users have the right to request access to their data, ask for corrections, or request deletion of their account information at any time via our support channels.</p>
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
          <Link href="/terms" className="hover:text-blue-600 transition-colors">Terms of Service</Link>
          <Link href="/refund" className="hover:text-blue-600 transition-colors">Refund Policy</Link>
        </div>
      </footer>
    </div>
  );
}
