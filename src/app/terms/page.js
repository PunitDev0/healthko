"use client";

import { motion } from "framer-motion";
import { ChevronLeft, Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function TermsPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#fff", color: "#0D0D1A", minHeight: "100vh" }}>
      {/* Navbar (Simplified) */}
      <nav className={`fixed top-0 left-0 right-0 h-20 z-50 transition-all duration-300 flex items-center px-8 border-b ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm border-black/5' : 'bg-transparent border-transparent'}`}>
        <Link href="/" className="flex items-center gap-2 text-[#0D0D1A] font-bold text-xl no-underline">
          <ChevronLeft size={20} />
          <span>HealthKo</span>
        </Link>
      </nav>

      <main className="max-w-4xl mx-auto pt-32 pb-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 style={{ fontFamily: "'Familjen Grotesk', sans-serif", fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 800, marginBottom: 12, letterSpacing: "-0.03em" }}>
            Terms of Service
          </h1>
          <p className="text-gray-500 mb-12">Last updated: April 16, 2026</p>

          <div className="space-y-12 text-[#3D3D50] leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-[#0D0D1A] mb-4">Welcome to HealthKo</h2>
              <p>
                These Terms of Service (“Terms”) govern your use of services provided by <strong>AHS Healthcare Private Limited</strong>, operating under the brand name <strong>HealthKo</strong>.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-bold text-[#0D0D1A] mb-4">1. Services Overview</h3>
              <p className="mb-4">AHS Healthcare Private Limited provides:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>At-home healthcare professionals</li>
                <li>First-level treatment at home</li>
                <li>Lab testing at home</li>
                <li>Medicine delivery</li>
                <li>Video consultation with doctors</li>
              </ul>
            </section>

            <section>
              <h3 className="text-lg font-bold text-[#0D0D1A] mb-4">2. Eligibility</h3>
              <p>Users must be 18+ or under guardian supervision to access HealthKo services.</p>
            </section>

            <section>
              <h3 className="text-lg font-bold text-[#0D0D1A] mb-4">3. User Responsibilities</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Provide accurate and complete details during booking.</li>
                <li>Cooperate fully with our healthcare professionals.</li>
                <li>Use services only for lawful purposes.</li>
              </ul>
            </section>

            <section>
              <h3 className="text-lg font-bold text-[#0D0D1A] mb-4">4. Medical Disclaimer</h3>
              <p>
                Our services are supportive in nature and are <strong>not a replacement for emergency or hospital care</strong>. In case of critical emergencies, please reach out to the nearest hospital immediately.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-bold text-[#0D0D1A] mb-4">5. Appointment & Delivery</h3>
              <p>Requested services depend on availability and patient location. We strive to provide timely care as per stated windows.</p>
            </section>

            <section>
              <h3 className="text-lg font-bold text-[#0D0D1A] mb-4">6. Payments</h3>
              <p>All applicable charges for services, tests, or medicine must be paid as per the pricing shown in the platform.</p>
            </section>

            <section>
              <h3 className="text-lg font-bold text-[#0D0D1A] mb-4">7. Limitation of Liability</h3>
              <p>The company is not liable for service delays or outcomes that arise from incorrect information provided by the user.</p>
            </section>

            <section>
              <h3 className="text-lg font-bold text-[#0D0D1A] mb-4">8. Termination</h3>
              <p>We reserve the right to suspend or terminate services in case of misuse, fraud, or violation of these Terms.</p>
            </section>

            <section>
              <h3 className="text-lg font-bold text-[#0D0D1A] mb-4">9. Modifications</h3>
              <p>Terms may be updated at any time. Continued use of our platform constitutes acceptance of the revised Terms.</p>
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
          <Link href="/refund" className="hover:text-blue-600 transition-colors">Refund Policy</Link>
        </div>
      </footer>
    </div>
  );
}
