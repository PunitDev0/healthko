"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, MapPin, Stethoscope, Clock, Smartphone, Menu, X,
  Zap, Activity, Heart, Baby, Star, Play, ArrowRight,
  CheckCircle, CalendarCheck, Award, Users, TrendingUp,
  Brain, Bone, ChevronDown, Shield, User, Mail, Phone,
  Instagram, Linkedin, Facebook, Twitter
} from "lucide-react";
import Link from "next/link";

// ─── DATA ──────────────────────────────────────────────────────────────────
const CITIES = ["Mumbai", "Delhi NCR", "Bengaluru", "Hyderabad", "Pune", "Chennai"];

const SPECIALTIES = [
  { key: "video-consultation", name: "Doctor Consultation", cta: "Consult Online", icon: <Stethoscope size={28} />, desc: "Expert online and in-clinic medical appointments with verified doctors.", rating: "4.9", bg: "linear-gradient(135deg, #F0F4FF 0%, #E0E7FF 100%)", iconBg: "#1A5CFF", iconColor: "#fff" },
  { key: "home-visit", name: "Home Healthcare", cta: "Book Home Visit", icon: <Heart size={28} />, desc: "Professional doctor visits, nursing care, and dedicated elderly care at your home.", rating: "4.8", bg: "linear-gradient(135deg, #FFF5F0 0%, #FFE4E0 100%)", iconBg: "#FF6B2C", iconColor: "#fff" },
  { key: "pharmacy", name: "Medicine Delivery", cta: "Order Medicines", icon: <Zap size={28} />, desc: "Handy prescription-based medicine delivery delivered straight to your doorstep.", rating: "4.9", bg: "linear-gradient(135deg, #F0FFF8 0%, #D1FAE5 100%)", iconBg: "#10B981", iconColor: "#fff" },
  { key: "lab-test", name: "Diagnostic Services", cta: "Book Lab Test", icon: <Activity size={28} />, desc: "Convenient lab tests and comprehensive health checkups conducted at your home.", rating: "4.7", bg: "linear-gradient(135deg, #FDF4FF 0%, #F5D0FE 100%)", iconBg: "#D946EF", iconColor: "#fff" },
  { key: "digital-healthcare", name: "Digital Healthcare", cta: "View Features", icon: <Shield size={28} />, desc: "Secure digital health records and seamless appointment tracking for your family.", rating: "4.8", bg: "linear-gradient(135deg, #FFFBF0 0%, #FEF3C7 100%)", iconBg: "#F59E0B", iconColor: "#fff" },
];

const SERVICES_DATA = {
  "home-visit": {
    id: "home-visit",
    title: "Home Doctor Visit",
    subtitle: "Doctor at your doorstep within 20 minutes",
    badge: "24/7 Available",
    icon: <Heart size={28} />,
    iconBg: "#FF6B2C",
    rating: "4.8",
    description: "Get certified, experienced doctors to visit your home for general checkups, acute illness, elderly care, and post-surgery care without traveling to a clinic.",
    features: [
      "Average arrival time: 20 minutes across Delhi NCR",
      "MBBS / MD certified and verified doctors",
      "Full portable diagnostic kit & vitals check",
      "Digital prescription sent directly on WhatsApp"
    ],
    whatsappMsg: "Hello Healthko, I want to book a Home Doctor Visit."
  },
  "video-consultation": {
    id: "video-consultation",
    title: "Online Video Consultation",
    subtitle: "Consult verified specialists in under 2 minutes",
    badge: "Instant Connect",
    icon: <Stethoscope size={28} />,
    iconBg: "#1A5CFF",
    rating: "4.9",
    description: "Connect face-to-face with certified physicians, pediatricians, dermatologists, and specialists from anywhere on your smartphone or laptop.",
    features: [
      "Connect with doctors within 2 minutes",
      "100% private, encrypted & confidential video call",
      "Digital valid prescription & follow-up chat included",
      "Specialists across 20+ medical departments"
    ],
    whatsappMsg: "Hello Healthko, I want to book an Online Video Consultation."
  },
  "lab-test": {
    id: "lab-test",
    title: "Lab Test at Home",
    subtitle: "Doorstep sample collection with NABL certified reports",
    badge: "100% NABL Accredited",
    icon: <Activity size={28} />,
    iconBg: "#D946EF",
    rating: "4.7",
    description: "Book blood tests, complete health checkups, thyroid, lipid profile, and full body packages with hygienic doorstep sample collection.",
    features: [
      "Safe, sterile and painless doorstep sample collection",
      "Processed in 100% NABL/CAP accredited diagnostic labs",
      "Accurate digital test reports delivered in 6-12 hours",
      "Free doctor consultation on lab report review"
    ],
    whatsappMsg: "Hello Healthko, I want to book a Lab Test at Home."
  },
  "pharmacy": {
    id: "pharmacy",
    title: "Doorstep Pharmacy",
    subtitle: "Genuine medicines delivered straight to your door",
    badge: "Flat Discounts",
    icon: <Zap size={28} />,
    iconBg: "#10B981",
    rating: "4.9",
    description: "Order all prescribed medicines and healthcare essentials with express doorstep delivery. Upload your prescription or order via phone/WhatsApp.",
    features: [
      "100% authentic medicines from licensed pharmacies",
      "Express delivery within 60 minutes in service areas",
      "Flat discounts and digital GST invoice",
      "Automatic refills & medicine reminders available"
    ],
    whatsappMsg: "Hello Healthko, I want to order medicines via Pharmacy."
  },
  "digital-healthcare": {
    id: "digital-healthcare",
    title: "Digital Healthcare",
    subtitle: "Seamless digital health records & tracking",
    badge: "Secure & Encrypted",
    icon: <Shield size={28} />,
    iconBg: "#F59E0B",
    rating: "4.8",
    description: "Access your family's medical history, lab reports, doctor prescriptions, and appointment history securely anytime in one place.",
    features: [
      "Cloud-synced digital health locker",
      "Easily share reports with your consulting doctors",
      "Appointment reminders & medication alerts",
      "End-to-end data encryption & privacy compliance"
    ],
    whatsappMsg: "Hello Healthko, I want to know more about Digital Healthcare."
  }
};

const STEPS = [
  { num: "01", phase: "Onboarding", title: "Sign Up / Login", desc: "Create your account to access a full suite of medical services at your fingertips.", icon: <User size={24} /> },
  { num: "02", phase: "Selection", title: "Choose Service", desc: "Select from online consultation, medicine delivery, or professional home care services.", icon: <Activity size={24} /> },
  { num: "03", phase: "Action", title: "Book / Upload", desc: "Book your appointment instantly or upload your prescription to order essential medicines.", icon: <CalendarCheck size={24} /> },
  { num: "04", phase: "Service", title: "Get Service", desc: "Receive your doctor consultation or home medical service at your preferred time and location.", icon: <Stethoscope size={24} /> },
  { num: "05", phase: "Care", title: "Follow-Up", desc: "Track your health records and easily schedule follow-up appointments for continuous care.", icon: <TrendingUp size={24} /> },
];

const STATS = [
  { num: "5", unit: "L+", label: "Patients Served" },
  { num: "20", unit: "min", label: "Average Arrival" },
  { num: "98", unit: "%", label: "Satisfaction Rate" },
  { num: "10,000", unit: "+", label: "Verified Doctors" },
];

const TESTIMONIALS = [
  { initials: "PS", name: "Priya Sharma", city: "Delhi", text: "My son had a high fever at midnight. Within 15 minutes a doctor was at our door. Healthko is an absolute lifesaver.", rating: 5 },
  { initials: "RM", name: "Rohit Mehta", city: "Mumbai", text: "The cardiologist was extremely thorough and professional. Saved me a 3-hour hospital trip on a weekday morning.", rating: 5 },
  { initials: "AI", name: "Ananya Iyer", city: "Bengaluru", text: "Booked a dermatologist at 9 PM for a skin rash. Doctor arrived in 18 minutes. Cannot recommend Healthko enough.", rating: 5 },
];

const PATIENT_APP_LINKS = {
  android: "https://play.google.com/store/apps/details?id=com.healthko.client_app&hl=en",
  ios: "https://apps.apple.com/in/app/healthko/id6801448217",
};

const DOCTOR_APP_LINKS = {
  android: "https://play.google.com/store/apps/details?id=com.healthko.doctor_app",
  ios: "https://apps.apple.com/in/app/healthko-pro-for-professionals/id6797877196",
};

const FAQS = [
  { q: "What is HealthKo?", a: "A digital healthcare platform offering consultations and home services." },
  { q: "How can I book a doctor?", a: "Book via app or website." },
  { q: "Do you provide home services?", a: "Yes, including doctor visits and nursing care." },
  { q: "Is HealthKo available 24/7?", a: "Yes, services are available 24×7." },
  { q: "How quickly can a doctor reach my home?", a: "Usually within 20 minutes." },
  { q: "Are professionals verified?", a: "Yes, through a strict multi-level verification process." },
  { q: "What kind of professionals are available?", a: "Experienced doctors, nurses, and caregivers." },
  { q: "Is online consultation safe?", a: "Yes, secure and with verified doctors." },
  { q: "How can I order medicines?", a: "Upload prescription and order online." },
  { q: "Are services available in my city?", a: "Expanding across India." },
  { q: "What if I need urgent help?", a: "Contact support for quick assistance." },
  { q: "How do I contact support?", a: "Via phone, email, or app support." },
];

const WHY_FEATURES = [
  { icon: <Award className="text-blue-600" />, title: "Convenience First", desc: "Access premium healthcare services from the total comfort and safety of your own home." },
  { icon: <Shield className="text-blue-600" />, title: "Trusted Medical Network", desc: "Every doctor and professional on our platform is thoroughly verified and credentialed." },
  { icon: <Clock className="text-blue-600" />, title: "Fast & Reliable Service", desc: "We prioritize quick response times and timely care for all your family's medical needs." },
  { icon: <CheckCircle className="text-blue-600" />, title: "Affordable Healthcare", desc: "Experience high-quality healthcare with transparent, reasonable, and competitive pricing." },
  { icon: <MapPin className="text-blue-600" />, title: "Pan-India Reach", desc: "We are rapidly expanding our trusted services across major cities throughout India." },
  { icon: <Brain className="text-blue-600" />, title: "Tech-Driven Platform", desc: "Seamless booking and digital health record management through our advanced platform." },
];

const METRICS = [
  { label: "Avg Arrival", val: "20", unit: "min", sub: "Quick & Reliable", variant: "blue" },
  { label: "Patient Rating", val: "4.9", unit: "", sub: "From 50K+ reviews", variant: "dark" },
  { label: "Active Doctors", val: "10,000+", unit: "", sub: "Across India", variant: "dark" },
  { label: "Availability", val: "24/7", unit: "", sub: "All 365 days", variant: "indigo" },
];

const PARTNERS = ["Niva Bupa", "Star Health", "Care Health", "HDFC ERGO", "Reliance General", "TATA AIG"];

// ─── TINY COMPONENTS ───────────────────────────────────────────────────────
const SectionTag = ({ children, dark = false }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", gap: 6,
    background: dark ? "rgba(26,92,255,0.2)" : "#EEF3FF",
    color: dark ? "rgba(150,190,255,0.9)" : "#1A5CFF",
    fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em",
    padding: "5px 14px", borderRadius: 100, marginBottom: 16,
  }}>
    {children}
  </span>
);

const SectionHeading = ({ children, dark = false, centered = true }) => (
  <h2 style={{
    fontFamily: "'Familjen Grotesk', sans-serif",
    fontSize: "clamp(36px,4vw,54px)", fontWeight: 700,
    lineHeight: 1.05, letterSpacing: "-0.025em",
    color: dark ? "#fff" : "#0D0D1A",
    marginBottom: 16,
    textAlign: centered ? "center" : "left",
  }}>
    {children}
  </h2>
);

const ItalicSpan = ({ children }) => (
  <em style={{ color: "#1A5CFF", fontStyle: "italic" }}>{children}</em>
);

// ─── MAIN PAGE ──────────────────────────────────────────────────────────────
export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [hoveredSpec, setHoveredSpec] = useState(null);
  const [hoveredFeat, setHoveredFeat] = useState(null);
  const [hoveredStep, setHoveredStep] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const handleServiceClick = (key) => {
    if (SERVICES_DATA[key]) {
      setSelectedService(SERVICES_DATA[key]);
      scrollToSection("services");
    }
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setMenuOpen(false);
    }
  };

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#fff", color: "#0D0D1A", overflowX: "hidden" }}>

      {/* ── NAVBAR ─────────────────────────────────────────────────────── */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-[700px] z-[100]">
        <nav className={`
          relative flex items-center justify-between h-[56px] px-6 rounded-full border border-black/5 
          shadow-[0_4px_32px_rgba(0,0,0,0.06)] backdrop-blur-[20px] transition-all duration-300
          ${scrolled ? 'bg-white/90' : 'bg-white/75'}
        `}>
          {/* Left Side: Links & Mobile Logo */}
          <div className="flex-1 flex items-center gap-2">
            {/* Mobile Logo */}
            <div className="md:hidden">
              <img
                src="/assets/logo/icon.svg"
                alt="Healthko Logo"
                className="h-10 w-auto object-contain block"
              />
            </div>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-2">
              {[
                { label: "Why us", id: "why-us" },
                { label: "Services", id: "services" }
              ].map(l => (
                <span key={l.id} 
                  onClick={() => scrollToSection(l.id)}
                  className="text-[20px] font-semibold text-[#6B6B80] px-4 py-2 rounded-full cursor-pointer hover:bg-[#F5F6FA] hover:text-[#0D0D1A] transition-all"
                >
                  {l.label}
                </span>
              ))}
            </div>
          </div>

          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-white/40 backdrop-blur-md rounded-full p-2 border border-white/50 shadow-sm">
            <img
              src="/assets/logo/icon.svg"
              alt="Healthko Logo"
              className="h-12 w-auto object-contain block"
            />
          </div>

          {/* Right Side: Links & Mobile Toggle (Balanced with flex-1) */}
          <div className="flex-1 flex items-center justify-end gap-2">
            <div className="hidden md:flex items-center gap-2">
              {[
                { label: "How it works", id: "how-it-works" },
                { label: "FAQs", id: "faqs" }
              ].map(l => (
                <span key={l.id} 
                  onClick={() => scrollToSection(l.id)}
                  className="text-[20px] font-semibold text-[#6B6B80] px-4 py-2 rounded-full cursor-pointer hover:bg-[#F5F6FA] hover:text-[#0D0D1A] transition-all"
                >
                  {l.label}
                </span>
              ))}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden flex items-center justify-center bg-transparent border-none cursor-pointer p-2 hover:bg-black/5 rounded-full transition-colors"
            >
              <Menu size={22} className="text-[#0D0D1A]" />
            </button>
          </div>
        </nav>
      </div>

      {/* ── HERO ───────────────────────────────────────────────────────── */}
      <section style={{
        minHeight: isMobile ? "auto" : "100vh",
        padding: isMobile ? "120px 5% 60px" : "140px 5% 80px",
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
        gap: isMobile ? 40 : 60,
        alignItems: "center",
        maxWidth: 1200, margin: "0 auto",
      }}>
        {/* Left */}
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          {/* Eyebrow pill */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#EEF3FF", border: "1px solid rgba(26,92,255,0.15)", borderRadius: 100, padding: "5px 14px 5px 8px", marginBottom: 28 }}>
            <div style={{ width: 6, height: 6, background: "#1A5CFF", borderRadius: "50%", animation: "pulse 2s infinite" }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: "#1A5CFF", letterSpacing: "0.04em", textTransform: "uppercase" }}>Live in {CITIES.length} Indian Cities</span>
          </div>

          <h1 style={{ fontFamily: "'Familjen Grotesk',sans-serif", fontSize: "clamp(48px,5.5vw,82px)", fontWeight: 700, lineHeight: 0.95, letterSpacing: "-0.04em", marginBottom: 28, color: "#0D0D1A" }}>
            Healthcare at your door in{" "}
            <br />
            <span style={{ color: "#1A5CFF", fontStyle: "italic", background: "linear-gradient(90deg, #1A5CFF 0%, #4F46E5 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>minutes.</span>
          </h1>

          <p style={{ fontSize: 17, color: "#6B6B80", lineHeight: 1.7, maxWidth: 420, marginBottom: 40 }}>
            India's fastest home medical service. From specialist doctor visits to lab tests and medicines, we bring quality care to your doorstep.
          </p>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 48 }}>
            <a
              href={PATIENT_APP_LINKS.android}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "#1A5CFF", color: "#fff", border: "none", borderRadius: 16,
                padding: "16px 32px", fontSize: 15, fontWeight: 600, cursor: "pointer",
                display: "flex", alignItems: "center", gap: 10, fontFamily: "'DM Sans',sans-serif",
                boxShadow: "0 10px 30px rgba(26,92,255,0.3)",
                transition: "all 0.3s cubic-bezier(0.23, 1, 0.32, 1)",
                textDecoration: "none"
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "#0F3FCC"; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 15px 40px rgba(26,92,255,0.4)" }}
              onMouseLeave={e => { e.currentTarget.style.background = "#1A5CFF"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 10px 30px rgba(26,92,255,0.3)" }}
            >
              <Smartphone size={20} /> Get on Android
            </a>
            <a
              href={PATIENT_APP_LINKS.ios}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "#fff", color: "#0D0D1A", border: "1.5px solid rgba(0,0,0,0.08)",
                borderRadius: 16, padding: "16px 32px", fontSize: 15, fontWeight: 600, cursor: "pointer",
                display: "flex", alignItems: "center", gap: 10, fontFamily: "'DM Sans',sans-serif",
                transition: "all 0.3s cubic-bezier(0.23, 1, 0.32, 1)", boxShadow: "0 4px 12px rgba(0,0,0,0.03)",
                textDecoration: "none"
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#1A5CFF"; e.currentTarget.style.color = "#1A5CFF"; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.08)" }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(0,0,0,0.08)"; e.currentTarget.style.color = "#0D0D1A"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.03)" }}
            >
              <Smartphone size={20} /> Get on iPhone
            </a>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16, background: "rgba(245, 246, 250, 0.5)", padding: "12px 20px", borderRadius: 20, width: "fit-content", border: "1.5px solid #fff" }}>
            <div style={{ display: "flex" }}>
              {["#3B82F6", "#8B5CF6", "#06B6D4", "#10B981"].map((c, i) => (
                <div key={i} style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, " + c + " 0%, #fff6 100%)", border: "2px solid #fff", marginLeft: i === 0 ? 0 : -10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: "#fff", boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}>
                  {["P", "R", "A", "S"][i]}
                </div>
              ))}
            </div>
            <span style={{ fontSize: 13, color: "#6B6B80", fontWeight: 500 }}>
              <span style={{ color: "#0D0D1A", fontWeight: 700 }}>50,000+</span> patients trust us · <span style={{ color: "#F59E0B" }}>⭐ 4.9</span> rating
            </span>
          </div>
        </motion.div>

        {/* Right – App Mockup */}
        <motion.div
          initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: "flex", justifyContent: "center", alignItems: "center", position: "relative" }}
        >
          {/* Floating badges */}
          {[
            { label: "Doctor Verified", icon: <CheckCircle size={14} />, iconBg: "#DCFCE7", iconColor: "#16A34A", style: { top: 60, left: -50 } },
            { label: "Live Tracking", icon: <MapPin size={14} />, iconBg: "#DBEAFE", iconColor: "#1D4ED8", style: { top: 160, right: -50 } },
            { label: "Avg. 20 mins", icon: <Clock size={14} />, iconBg: "#FEF9C3", iconColor: "#D97706", style: { bottom: 120, left: -40 } },
          ].map((fb, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + i * 0.15, type: "spring", stiffness: 200 }}
              whileHover={{ scale: 1.05, y: -5 }}
              style={{
                position: "absolute", background: "rgba(255,255,255,0.85)", backdropFilter: "blur(12px)", border: "1.5px solid #fff",
                borderRadius: 24, padding: "10px 20px 10px 12px",
                display: "flex", alignItems: "center", gap: 10,
                fontSize: 13, fontWeight: 600, color: "#0D0D1A",
                boxShadow: "0 12px 32px rgba(0,0,0,0.06)", whiteSpace: "nowrap", zIndex: 3,
                ...fb.style,
              }}
            >
              <div style={{ width: 32, height: 32, borderRadius: 12, background: fb.iconBg, color: fb.iconColor, display: "flex", alignItems: "center", justifyContent: "center" }}>{fb.icon}</div>
              {fb.label}
            </motion.div>
          ))}

          {/* High-Fidelity iPhone Mockup (Hero) */}
          <div style={{
            width: isMobile ? 260 : 300,
            height: isMobile ? 540 : 620,
            background: "#08080A", borderRadius: isMobile ? 40 : 48, padding: isMobile ? 6 : 8,
            boxShadow: "0 40px 100px rgba(8,0,31,0.25)",
            position: "relative", zIndex: 2,
            border: "1.5px solid rgba(255,255,255,0.12)",
            marginRight: isMobile ? -40 : 0
          }}>
            {/* Device Physical Buttons */}
            <div style={{ position: "absolute", top: 100, left: -2.5, width: 2.5, height: 35, background: "#222", borderRadius: "4px 0 0 4px", border: "0.5px solid rgba(255,255,255,0.05)" }} /> {/* Action */}
            <div style={{ position: "absolute", top: 155, left: -2.5, width: 2.5, height: 60, background: "#222", borderRadius: "4px 0 0 4px", border: "0.5px solid rgba(255,255,255,0.05)" }} /> {/* Vol + */}
            <div style={{ position: "absolute", top: 225, left: -2.5, width: 2.5, height: 60, background: "#222", borderRadius: "4px 0 0 4px", border: "0.5px solid rgba(255,255,255,0.05)" }} /> {/* Vol - */}
            <div style={{ position: "absolute", top: 180, right: -2.5, width: 2.5, height: 95, background: "#222", borderRadius: "0 4px 4px 0", border: "0.5px solid rgba(255,255,255,0.05)" }} /> {/* Power */}

            {/* Inner Screen */}
            <div style={{
              width: "100%", height: "100%",
              background: "#fff", borderRadius: 40,
              overflow: "hidden", display: "flex", flexDirection: "column",
              position: "relative",
              boxShadow: "inset 0 0 1px 1px rgba(255,255,255,0.05)"
            }}>
              {/* Dynamic Island */}
              <div style={{
                position: "absolute", top: 12, left: "50%", transform: "translateX(-50%)",
                width: 84, height: 26, background: "#000", borderRadius: 20, zIndex: 100
              }}>
                <div style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", width: 6, height: 6, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
              </div>

              {/* App UI Content (Static Image) */}
              <img src="/assets/screen1.png" alt="App Home Screen" style={{ width: "100%", height: "100%", objectFit: "cover" }} />

              {/* Glass ReflectionOverlay */}
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(110deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 25%, rgba(255,255,255,0) 75%, rgba(255,255,255,0.05) 100%)",
                pointerEvents: "none", zIndex: 101
              }} />
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── APP SHOWCASE (Reference style) ────────────────────────────── */}
      <section style={{
        padding: "120px 5%",
        background: "#fff",
        position: "relative",
        borderTop: "1px solid rgba(0,0,0,0.05)",
        overflow: "hidden"
      }}>
        <div style={{ textAlign: "center", maxWidth: 700, margin: "0 auto 80px", position: "relative", zIndex: 5 }}>

          <SectionHeading>Our app is your <ItalicSpan>personal clinic</ItalicSpan></SectionHeading>
          <p style={{ fontSize: 18, color: "#6B6B80", lineHeight: 1.7 }}>
            Manage your family's health with ease. Book doctors, track arrivals in real-time, and access digital prescriptions anytime.
          </p>
        </div>

        <div style={{
          display: "flex", justifyContent: "center", alignItems: "center",
          gap: 0, position: "relative",
          minHeight: isMobile ? 400 : 700,
          perspective: "1500px",
          marginTop: isMobile ? 40 : 0
        }}>
          {/* Enhanced iPhone Mockups */}
          {[
            { id: 'left', img: '/assets/screen2.png', size: { w: isMobile ? 160 : 260, h: isMobile ? 330 : 540 }, pos: "absolute", left: isMobile ? "calc(50% - 150px)" : "calc(50% - 340px)", rot: 28, z: 2, delay: 0 },
            { id: 'center', img: '/assets/screen1.png', size: { w: isMobile ? 180 : 300, h: isMobile ? 370 : 620 }, pos: "relative", left: "0", rot: 0, z: 10, delay: 0.2 },
            { id: 'right', img: '/assets/screen3.png', size: { w: isMobile ? 160 : 260, h: isMobile ? 330 : 540 }, pos: "absolute", right: isMobile ? "calc(50% - 150px)" : "calc(50% - 340px)", rot: -28, z: 2, delay: 0.1 }
          ].map((phone) => (
            <motion.div
              key={phone.id}
              initial={{ opacity: 0, scale: 0.8, rotateY: phone.rot, y: 100 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: phone.rot, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: phone.delay, ease: [0.22, 1, 0.36, 1] }}
              style={{
                zIndex: phone.z, position: phone.pos, left: phone.left, right: phone.right,
                width: phone.size.w, height: phone.size.h,
                background: "#08080A", borderRadius: isMobile ? 32 : 48, padding: isMobile ? 6 : 8,
                boxShadow: phone.id === 'center' ? "0 60px 120px rgba(0,0,0,0.3)" : "20px 40px 80px rgba(0,0,0,0.15)",
                border: "1.5px solid rgba(255,255,255,0.12)",
              }}
            >
              {/* Device Physical Buttons (iPhone Style) */}
              <div style={{ position: "absolute", top: 100, left: -2.5, width: 2.5, height: 35, background: "#222", borderRadius: "4px 0 0 4px", border: "0.5px solid rgba(255,255,255,0.05)" }} /> {/* Action */}
              <div style={{ position: "absolute", top: 155, left: -2.5, width: 2.5, height: 60, background: "#222", borderRadius: "4px 0 0 4px", border: "0.5px solid rgba(255,255,255,0.05)" }} /> {/* Vol + */}
              <div style={{ position: "absolute", top: 225, left: -2.5, width: 2.5, height: 60, background: "#222", borderRadius: "4px 0 0 4px", border: "0.5px solid rgba(255,255,255,0.05)" }} /> {/* Vol - */}
              <div style={{ position: "absolute", top: 180, right: -2.5, width: 2.5, height: 95, background: "#222", borderRadius: "0 4px 4px 0", border: "0.5px solid rgba(255,255,255,0.05)" }} /> {/* Power */}

              {/* Ultra Thin Bezel Container */}
              <div style={{
                position: "relative", width: "100%", height: "100%",
                background: "#000", borderRadius: 40, overflow: "hidden",
                boxShadow: "inset 0 0 1px 1px rgba(255,255,255,0.05)"
              }}>
                <img src={phone.img} alt="App Screen" style={{ width: "100%", height: "100%", objectFit: "cover" }} />

                {/* Dynamic Island */}
                <div style={{
                  position: "absolute", top: 12, left: "50%", transform: "translateX(-50%)",
                  width: 84, height: 26, background: "#000", borderRadius: 20, zIndex: 100,
                  boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
                }}>
                  {/* Speaker Grill & FaceID dots (Subtle) */}
                  <div style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", width: 6, height: 6, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
                </div>

                {/* Glass Reflection Overlay */}
                <div style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(110deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 25%, rgba(255,255,255,0) 75%, rgba(255,255,255,0.08) 100%)",
                  pointerEvents: "none"
                }} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Decorative background blobs */}
        <div style={{ position: "absolute", top: "20%", left: "-10%", width: 500, height: 500, background: "rgba(26,92,255,0.04)", borderRadius: "50%", filter: "blur(100px)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "10%", right: "-10%", width: 600, height: 600, background: "rgba(16,185,129,0.03)", borderRadius: "50%", filter: "blur(100px)", pointerEvents: "none" }} />
      </section>

      {/* ── STATS BAND ─────────────────────────────────────────────────── */}
      <section style={{ background: "#fff", padding: "60px 5%", borderTop: "1px solid rgba(0,0,0,0.05)" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(4,1fr)" }}>
          {STATS.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              style={{ textAlign: "center", padding: "32px 20px" }}
            >
              <div style={{ fontFamily: "'Familjen Grotesk',sans-serif", fontSize: isMobile ? 36 : 48, fontWeight: 700, color: "#0D0D1A", lineHeight: 1, marginBottom: 8, letterSpacing: "-0.03em" }}>
                {s.num}<span style={{ color: "#1A5CFF" }}>{s.unit}</span>
              </div>
              <div style={{ fontSize: 13, color: "#6B6B80", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.06em" }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── PARTNERS ────────────────────────────────────────────────────── */}
      <section className="py-12 border-y border-black/5 bg-gray-50/50">
        <div className="max-w-[1100px] mx-auto px-5">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#6B6B80] whitespace-nowrap">Accepted by Top Insurers</span>
            <div className="flex flex-wrap justify-center gap-8 md:gap-12 opacity-40 grayscale group">
              {PARTNERS.map(p => (
                <span key={p} className="font-['Familjen_Grotesk'] text-lg md:text-xl font-bold hover:grayscale-0 hover:opacity-100 transition-all cursor-default">{p}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SPECIALTIES ────────────────────────────────────────────────── */}
      <section id="services" style={{ padding: "120px 5%", background: "#fff" }}>
        <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto 64px" }}>
          <SectionTag>🩺 Our Services</SectionTag>
          <SectionHeading><ItalicSpan>Specialists</ItalicSpan> for every need</SectionHeading>
          <p style={{ fontSize: 17, color: "#6B6B80", lineHeight: 1.7 }}>From quick checkups to complex diagnostics — our certified experts come to you.</p>
        </div>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3,1fr)", gap: 16 }}>
          {SPECIALTIES.map((s, i) => (
            <motion.div
              key={i}
              id={`service-${s.key}`}
              onClick={() => handleServiceClick(s.key)}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              onHoverStart={() => setHoveredSpec(i)}
              onHoverEnd={() => setHoveredSpec(null)}
              style={{
                background: s.bg, borderRadius: 32, padding: "40px 32px",
                border: `1px solid ${hoveredSpec === i ? "rgba(26,92,255,0.25)" : "rgba(255,255,255,0.4)"}`,
                transform: hoveredSpec === i ? "translateY(-10px)" : "translateY(0)",
                boxShadow: hoveredSpec === i ? "0 30px 64px rgba(26,92,255,0.12)" : "0 4px 20px rgba(0,0,0,0.02)",
                transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                cursor: "pointer", position: "relative",
              }}
            >
              <div style={{ position: "absolute", top: 24, right: 24, fontSize: 13, fontWeight: 800, color: "#B45309", background: "rgba(251, 191, 36, 0.2)", backdropFilter: "blur(4px)", borderRadius: 100, padding: "4px 12px" }}>
                {s.rating}★
              </div>
              <div style={{ width: 60, height: 60, borderRadius: 18, background: s.iconBg, color: s.iconColor, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 28, boxShadow: `0 8px 20px ${s.iconBg}33` }}>
                {s.icon}
              </div>
              <div style={{ fontFamily: "'Familjen Grotesk',sans-serif", fontSize: 22, fontWeight: 700, marginBottom: 12, letterSpacing: "-0.01em", color: "#0D0D1A" }}>{s.name}</div>
              <p style={{ fontSize: 15, color: "#6B6B80", lineHeight: 1.65, marginBottom: 28 }}>{s.desc}</p>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#1A5CFF", display: "flex", alignItems: "center", gap: hoveredSpec === i ? 10 : 6, transition: "gap 0.2s" }}>
                {s.cta || "Book Now"} <ArrowRight size={16} />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ───────────────────────────────────────────────── */}
      <section id="how-it-works" style={{ padding: "120px 5%", background: "#fff", borderTop: "1px solid rgba(0,0,0,0.05)" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div style={{ marginBottom: 56 }}>
            <SectionTag>⚡ Simple Process</SectionTag>
            <SectionHeading centered={false}>How Healthko <ItalicSpan>works</ItalicSpan></SectionHeading>
            <p style={{ fontSize: 17, color: "#6B6B80", lineHeight: 1.7, maxWidth: 480 }}>Five steps from booking to better health.</p>
          </div>

          <div style={{ position: "relative" }}>
            {/* Vertical Flow Line */}
            <div style={{ position: "absolute", left: 40, top: 40, bottom: 40, width: 2, borderLeft: "2px dashed rgba(26,92,255,0.2)", zIndex: 0, display: isMobile ? "none" : "block" }} />
            
            {STEPS.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                onHoverStart={() => setHoveredStep(i)}
                onHoverEnd={() => setHoveredStep(null)}
                style={{
                  display: "grid", gridTemplateColumns: isMobile ? "1fr" : "80px 1fr", gap: 32,
                  alignItems: "start", padding: "48px 0",
                  borderBottom: i < STEPS.length - 1 ? "1px solid rgba(0,0,0,0.06)" : "none",
                  position: "relative", zIndex: 1
                }}
              >
                <div style={{ 
                  display: "flex", alignItems: "center", justifyContent: "center",
                  width: 80, height: 80, 
                  background: hoveredStep === i ? "#1A5CFF" : "#fff",
                  color: hoveredStep === i ? "#fff" : "#1A5CFF",
                  borderRadius: 24, 
                  border: "2px solid #EEF3FF",
                  fontFamily: "'Familjen Grotesk',sans-serif", fontSize: 32, fontWeight: 700, 
                  transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                  boxShadow: hoveredStep === i ? "0 10px 25px rgba(26,92,255,0.25)" : "none",
                  transform: hoveredStep === i ? "scale(1.1)" : "scale(1)"
                }}>
                  {step.num}
                </div>
                <div style={{ paddingTop: 8 }}>
                  <span style={{ display: "inline-block", fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: "#1A5CFF", background: "#EEF3FF", borderRadius: 100, padding: "4px 12px", marginBottom: 14 }}>
                    {step.phase}
                  </span>
                  <div style={{ fontFamily: "'Familjen Grotesk',sans-serif", fontSize: 28, fontWeight: 700, marginBottom: 12, letterSpacing: "-0.025em", color: "#0D0D1A" }}>{step.title}</div>
                  <p style={{ fontSize: 16, color: "#6B6B80", lineHeight: 1.75, maxWidth: 540 }}>{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* ── TESTIMONIALS ───────────────────────────────────────────────── */}
      <section style={{ padding: "120px 5%", background: "#fff" }}>
        <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto 64px" }}>
          <SectionTag>❤️ Patient Stories</SectionTag>
          <SectionHeading>Why patients <ItalicSpan>love us</ItalicSpan></SectionHeading>
        </div>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3,1fr)", gap: 20 }}>
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, boxShadow: "0 24px 80px rgba(26,92,255,0.12)", borderColor: "rgba(26,92,255,0.2)" }}
              style={{ background: "rgba(245, 246, 250, 0.6)", backdropFilter: "blur(12px)", borderRadius: 32, padding: 40, border: "1.5px solid #fff", transition: "all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)" }}
            >
              <div style={{ display: "flex", gap: 3, marginBottom: 24 }}>
                {Array(t.rating).fill(null).map((_, j) => <Star key={j} size={14} fill="#F59E0B" color="#F59E0B" />)}
              </div>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: "#3D3D50", marginBottom: 32, fontStyle: "italic", fontWeight: 500 }}>"{t.text}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 48, height: 48, borderRadius: 16, background: "linear-gradient(135deg, #1A5CFF 0%, #4F46E5 100%)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 700, color: "#fff", boxShadow: "0 8px 16px rgba(26,92,255,0.2)" }}>{t.initials}</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>
                    {t.name} <CheckCircle size={14} className="text-blue-500" />
                  </div>
                  <div style={{ fontSize: 13, color: "#6B6B80", fontWeight: 500 }}>{t.city}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── WHY US (LIGHT) ──────────────────────────────────────────────── */}
      <section id="why-us" style={{ padding: "120px 5%", background: "#fff", borderTop: "1px solid rgba(0,0,0,0.05)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 40 : 80, alignItems: "start" }}>
          {/* Left */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <SectionTag>🛡️ Why Choose Us</SectionTag>
            <SectionHeading centered={false}>Why Choose <ItalicSpan>HealthKo</ItalicSpan></SectionHeading>
            <p style={{ fontSize: 17, color: "#6B6B80", lineHeight: 1.7, marginBottom: 40 }}>At HealthKo, we are redefining healthcare by making it simple, accessible, and reliable for everyone.</p>
            {WHY_FEATURES.map((f, i) => (
              <div
                key={i}
                onMouseEnter={() => setHoveredFeat(i)}
                onMouseLeave={() => setHoveredFeat(null)}
                style={{ display: "flex", alignItems: "flex-start", gap: 16, padding: "18px 20px", borderRadius: 16, marginBottom: 4, background: hoveredFeat === i ? "#F5F6FA" : "transparent", cursor: "pointer", transition: "background 0.2s" }}
              >
                <div style={{ width: 48, height: 48, background: hoveredFeat === i ? "#1A5CFF" : "#EEF3FF", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 20, transition: "all 0.3s", color: hoveredFeat === i ? "#fff" : "#1A5CFF" }}>{f.icon}</div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#0D0D1A", marginBottom: 4 }}>{f.title}</div>
                  <div style={{ fontSize: 14, color: "#6B6B80", lineHeight: 1.6 }}>{f.desc}</div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Right – Metric grid */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, paddingTop: 20 }}>
            {METRICS.map((m, i) => (
              <div key={i} style={{
                borderRadius: 24, padding: "32px 28px",
                minHeight: 180, display: "flex", flexDirection: "column", justifyContent: "space-between",
                background: m.variant === "blue" ? "#1A5CFF" : m.variant === "indigo" ? "#4F46E5" : "#F5F6FA",
                border: m.variant === "dark" ? "1px solid rgba(0,0,0,0.05)" : "none",
              }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: m.variant === "dark" ? "#6B6B80" : "rgba(255,255,255,0.6)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{m.label}</div>
                <div>
                  <div style={{ fontFamily: "'Familjen Grotesk',sans-serif", fontSize: m.val.length > 4 ? 36 : 44, fontWeight: 700, color: m.variant === "dark" ? "#0D0D1A" : "#fff", lineHeight: 1, letterSpacing: "-0.03em", marginTop: 8 }}>{m.val}</div>
                  <div style={{ fontSize: 12, color: m.variant === "dark" ? "#999" : "rgba(255,255,255,0.5)", marginTop: 6 }}>{m.sub}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>


      {/* ── FAQ ────────────────────────────────────────────────────────── */}
      <section id="faqs" style={{ padding: "120px 5%", background: "#fff" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <SectionTag>❓ Questions</SectionTag>
            <SectionHeading>Common <ItalicSpan>questions</ItalicSpan></SectionHeading>
            <p style={{ fontSize: 17, color: "#6B6B80", lineHeight: 1.7 }}>Everything you need to know before your first visit.</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {FAQS.map((faq, i) => (
              <div
                key={i}
                style={{ border: `1px solid ${openFaq === i ? "rgba(26,92,255,0.2)" : "rgba(0,0,0,0.07)"}`, borderRadius: 18, overflow: "hidden", transition: "border-color 0.2s" }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "22px 28px", background: "#fff", border: "none", cursor: "pointer", textAlign: "left" }}
                >
                  <span style={{ fontFamily: "'Familjen Grotesk',sans-serif", fontSize: 16, fontWeight: 700, color: "#0D0D1A", letterSpacing: "-0.01em", paddingRight: 16 }}>{faq.q}</span>
                  <div style={{ width: 32, height: 32, borderRadius: 10, background: openFaq === i ? "#1A5CFF" : "#F5F6FA", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 18, color: openFaq === i ? "#fff" : "#6B6B80", transform: openFaq === i ? "rotate(45deg)" : "none", transition: "all 0.25s" }}>+</div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }} style={{ overflow: "hidden" }}
                    >
                      <div style={{ padding: "0 28px 22px", fontSize: 14, color: "#6B6B80", lineHeight: 1.75, borderTop: "1px solid #F5F6FA", paddingTop: 16 }}>{faq.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ── FINAL DOWNLOAD CTA (Light Style) ─────────────────────── */}
      <section style={{
        padding: isMobile ? "80px 5% 60px" : "120px 5% 100px",
        background: "#fff",
        position: "relative",
        overflow: "hidden",
        color: "#0D0D1A",
        borderTop: "1px solid rgba(0,0,0,0.05)"
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>

          {/* Fanned-out iPhones Layout */}
          <div style={{
            display: "flex", justifyContent: "center", alignItems: "flex-end",
            position: "relative",
            height: isMobile ? 280 : 460,
            marginBottom: isMobile ? 20 : 0,
            perspective: "1000px",
            width: "100%"
          }}>
            {/* Left Phone */}
            <motion.div
              initial={{ opacity: 0, x: -50, rotate: -20, scale: 0.8 }}
              whileInView={{
                opacity: 0.8,
                x: isMobile ? "-100%" : "-150%",
                rotate: -15,
                scale: isMobile ? 0.75 : 0.9,
                left: isMobile ? "calc(50% + 30px)" : "calc(50% + 80px)"
              }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: isMobile ? 160 : 250, height: isMobile ? 320 : 500,
                background: "#08080A", borderRadius: isMobile ? 24 : 44, padding: isMobile ? 4 : 7,
                border: "1px solid rgba(0,0,0,0.1)",
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                position: "absolute", bottom: 0,
                zIndex: 2, transformOrigin: "bottom center"
              }}
            >
              <div style={{ width: "100%", height: "100%", background: "#000", borderRadius: isMobile ? 20 : 38, overflow: "hidden" }}>
                <img src="/assets/screen2.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.8 }} />
              </div>
            </motion.div>

            {/* Right Phone */}
            <motion.div
              initial={{ opacity: 0, x: 50, rotate: 20, scale: 0.8 }}
              whileInView={{
                opacity: 0.8,
                x: isMobile ? "0%" : "50%",
                rotate: 15,
                scale: isMobile ? 0.75 : 0.9,
                left: isMobile ? "calc(50% - 30px)" : "calc(50% - 80px)"
              }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              style={{
                width: isMobile ? 160 : 250, height: isMobile ? 320 : 500,
                background: "#08080A", borderRadius: isMobile ? 24 : 44, padding: isMobile ? 4 : 7,
                border: "1px solid rgba(0,0,0,0.1)",
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                position: "absolute", bottom: 0,
                zIndex: 2, transformOrigin: "bottom center"
              }}
            >
              <div style={{ width: "100%", height: "100%", background: "#000", borderRadius: isMobile ? 20 : 38, overflow: "hidden" }}>
                <img src="/assets/screen3.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.8 }} />
              </div>
            </motion.div>

            {/* Center Phone */}
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: isMobile ? 0.85 : 1, left: "50%", x: "-50%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: isMobile ? 180 : 280, height: isMobile ? 370 : 580,
                background: "#08080A", borderRadius: isMobile ? 28 : 48, padding: isMobile ? 5 : 8,
                boxShadow: "0 40px 100px rgba(0,0,0,0.15)",
                border: "1.5px solid rgba(255,255,255,0.12)",
                position: "absolute", bottom: isMobile ? -10 : 0,
                zIndex: 10
              }}
            >
              {/* Dynamic Island */}
              <div style={{
                position: "absolute", top: 12, left: "50%", transform: "translateX(-50%)",
                width: isMobile ? 60 : 80, height: isMobile ? 18 : 24, background: "#000", borderRadius: 20, zIndex: 20
              }} />
              <div style={{ width: "100%", height: "100%", background: "#000", borderRadius: isMobile ? 24 : 40, overflow: "hidden" }}>
                <img src="/assets/screen1.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            </motion.div>
          </div>

          {/* Text & Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              position: "relative", zIndex: 30,
              paddingTop: isMobile ? 40 : 60,
            }}
          >
            <h2 style={{
              fontFamily: "'Familjen Grotesk', 'Arial Black', sans-serif",
              fontSize: isMobile ? "32px" : "clamp(36px, 4.5vw, 62px)",
              fontWeight: 800, color: "#0D0D1A",
              lineHeight: 1.05, letterSpacing: "-0.04em",
              marginBottom: 20, maxWidth: 860, margin: "0 auto 20px"
            }}>
              Download Our App
            </h2>
            <p style={{ fontSize: isMobile ? 15 : 18, color: "#6B6B80", fontWeight: 400, marginBottom: 44, letterSpacing: "-0.01em", maxWidth: 600, margin: "0 auto 44px" }}>
              Experience seamless healthcare at your fingertips. Our app is available on Android and iOS, bringing professional medical services directly to your doorstep.
            </p>

            {/* Download Badges */}
            <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
              <motion.a
                href={PATIENT_APP_LINKS.android}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{ background: "#111", borderRadius: 12, padding: "2px", display: "flex", alignItems: "center", border: "1px solid rgba(0,0,0,0.1)" }}
              >
                <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" style={{ height: isMobile ? 40 : 48 }} />
              </motion.a>
              <motion.a
                href={PATIENT_APP_LINKS.ios}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{ background: "#111", borderRadius: 12, padding: "2px", display: "flex", alignItems: "center", border: "1px solid rgba(0,0,0,0.1)" }}
              >
                <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" style={{ height: isMobile ? 40 : 48 }} />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
      {/* ── FOOTER ─────────────────────────────────────────────────────── */}
      <footer style={{ background: "#fff", padding: isMobile ? "54px 5% 36px" : "72px 5% 36px", borderTop: "1px solid rgba(0,0,0,0.08)" }}>
        {/* Navigation Grid */}
        <div style={{
          maxWidth: 1100, margin: "0 auto",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1.5fr 1fr 1fr 1fr",
          gap: isMobile ? 36 : 60,
          paddingBottom: isMobile ? 36 : 48,
        }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <img
                src="/assets/logo/logo.svg"
                alt="Healthko Logo"
                style={{ height: 36, width: "auto", objectFit: "contain" }}
              />
            </div>
            <p style={{ fontSize: 13, color: "#6B6B80", lineHeight: 1.7, maxWidth: 220, marginBottom: 12 }}>India&apos;s fastest home doctor service. Professional care at your doorstep, 24/7.</p>
            <div style={{ fontSize: 12, color: "#999", display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}><MapPin size={14} /> H-15/1, Malviya Nagar, Delhi 110017</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}><Phone size={14} /> +91 9818381295</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}><Mail size={14} /> support@healthko.in</div>
            </div>
          </div>
          {[
            { title: "Services", links: ["Home visit", "Video Consultation", "lab test at home", "Pharmacy"] },
            { title: "Company", links: ["About us", "Blog", "Careers", "Safety"] },
            { title: "Support", links: ["Contact", "Privacy", "Terms", "Refund Policy"] },
          ].map((col) => (
            <div key={col.title}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#0D0D1A", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 20, opacity: 0.4 }}>{col.title}</div>
              <div className="flex flex-col gap-2">
                {col.links.map(l => {
                  let href = "#";
                  let serviceKey = null;
                  let isExternal = false;

                  if (l === "Home visit") { href = "#services"; serviceKey = "home-visit"; }
                  else if (l === "Video Consultation") { href = "#services"; serviceKey = "video-consultation"; }
                  else if (l === "lab test at home") { href = "#services"; serviceKey = "lab-test"; }
                  else if (l === "Pharmacy") { href = "#services"; serviceKey = "pharmacy"; }
                  else if (l === "Safety") { href = "#why-us"; }
                  else if (l === "About us") href = "/about";
                  else if (l === "Blog") href = "/blog";
                  else if (l === "Privacy") href = "/privacy";
                  else if (l === "Terms") href = "/terms";
                  else if (l === "Refund Policy") href = "/refund";
                  else if (l === "Careers") { href = "mailto:career@healthko.in"; isExternal = true; }
                  else if (l === "Contact") href = "/contact";

                  if (serviceKey) {
                    return (
                      <a
                        key={l}
                        href={`#${serviceKey}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleServiceClick(serviceKey);
                        }}
                        style={{ display: "block", fontSize: 13, color: "#6B6B80", cursor: "pointer", transition: "color 0.2s", textDecoration: "none" }}
                        onMouseEnter={e => e.target.style.color = "#1A5CFF"}
                        onMouseLeave={e => e.target.style.color = "#6B6B80"}
                      >
                        {l}
                      </a>
                    );
                  }

                  if (l === "Safety") {
                    return (
                      <a
                        key={l}
                        href="#why-us"
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection("why-us");
                        }}
                        style={{ display: "block", fontSize: 13, color: "#6B6B80", cursor: "pointer", transition: "color 0.2s", textDecoration: "none" }}
                        onMouseEnter={e => e.target.style.color = "#1A5CFF"}
                        onMouseLeave={e => e.target.style.color = "#6B6B80"}
                      >
                        {l}
                      </a>
                    );
                  }

                  return isExternal ? (
                    <a key={l} href={href} style={{ display: "block", fontSize: 13, color: "#6B6B80", cursor: "pointer", transition: "color 0.2s", textDecoration: "none" }}
                      onMouseEnter={e => e.target.style.color = "#1A5CFF"}
                      onMouseLeave={e => e.target.style.color = "#6B6B80"}>{l}</a>
                  ) : (
                    <Link href={href} key={l} style={{ display: "block", fontSize: 13, color: "#6B6B80", cursor: "pointer", transition: "color 0.2s", textDecoration: "none" }}
                      onMouseEnter={e => e.target.style.color = "#1A5CFF"}
                      onMouseLeave={e => e.target.style.color = "#6B6B80"}>{l}</Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* ── HEALTHCARE PROFESSIONALS BANNER ── */}
        <div style={{
          maxWidth: 1100,
          margin: isMobile ? "28px auto" : "36px auto",
          padding: isMobile ? "22px 20px" : "28px 36px",
          background: "linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 100%)",
          border: "1px solid rgba(26, 92, 255, 0.14)",
          borderRadius: 20,
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          alignItems: isMobile ? "flex-start" : "center",
          justifyContent: "space-between",
          gap: isMobile ? 20 : 32,
          boxShadow: "0 8px 30px -10px rgba(26, 92, 255, 0.08)",
          position: "relative",
          overflow: "hidden"
        }}>
          {/* Subtle background glow */}
          <div style={{
            position: "absolute",
            top: -40,
            right: -40,
            width: 160,
            height: 160,
            background: "radial-gradient(circle, rgba(26, 92, 255, 0.12) 0%, transparent 70%)",
            borderRadius: "50%",
            pointerEvents: "none"
          }} />

          {/* Left Text Info */}
          <div style={{ maxWidth: 580, position: "relative", zIndex: 1 }}>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: "rgba(26, 92, 255, 0.08)",
              color: "#1A5CFF",
              fontSize: 11,
              fontWeight: 700,
              padding: "4px 10px",
              borderRadius: 100,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              marginBottom: 10
            }}>
              <Stethoscope size={13} />
              Healthcare Professionals
            </div>
            <h3 style={{
              fontFamily: "'Familjen Grotesk', 'Arial Black', sans-serif",
              fontSize: isMobile ? 20 : 23,
              fontWeight: 800,
              color: "#0D0D1A",
              lineHeight: 1.25,
              marginBottom: 6,
              letterSpacing: "-0.02em"
            }}>
              Are you a Healthcare Professional?
            </h3>
            <p style={{
              fontSize: isMobile ? 13.5 : 14.5,
              color: "#6B6B80",
              lineHeight: 1.5,
              margin: 0
            }}>
              Just Download our Professionals Apps and Start Earning
            </p>
          </div>

          {/* Right Action Download Buttons */}
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap",
            width: isMobile ? "100%" : "auto",
            position: "relative",
            zIndex: 1
          }}>
            {/* Android / Google Play */}
            <motion.a
              href={DOCTOR_APP_LINKS.android}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              style={{
                background: "#0D0D1A",
                color: "#fff",
                borderRadius: 12,
                padding: "10px 18px",
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                textDecoration: "none",
                border: "1px solid rgba(255,255,255,0.12)",
                boxShadow: "0 6px 18px rgba(0,0,0,0.16)",
                flex: isMobile ? "1 1 calc(50% - 6px)" : "initial",
                justifyContent: isMobile ? "center" : "flex-start",
                transition: "all 0.2s ease"
              }}
            >
              <svg width="22" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M3.6 1.8L13.8 12 3.6 22.2c-.4-.3-.6-.8-.6-1.4V3.2c0-.6.2-1.1.6-1.4z" fill="#00D3FF"/>
                <path d="M17.2 8.6L13.8 12l3.4 3.4 3.8-2.2c1.1-.6 1.1-1.7 0-2.4l-3.8-2.2z" fill="#FFCE00"/>
                <path d="M3.6 1.8l10.2 10.2 3.4-3.4-11.5-6.6c-.8-.5-1.6-.4-2.1-.2z" fill="#00F076"/>
                <path d="M17.2 15.4L13.8 12 3.6 22.2c.5.2 1.3.3 2.1-.2l11.5-6.6z" fill="#FF3A44"/>
              </svg>
              <div style={{ display: "flex", flexDirection: "column", textAlign: "left" }}>
                <span style={{ fontSize: 9.5, textTransform: "uppercase", letterSpacing: "0.06em", color: "#9CA3AF", lineHeight: 1.1, fontWeight: 600 }}>Get it on</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: "#fff", lineHeight: 1.2 }}>Google Play</span>
              </div>
            </motion.a>

            {/* iOS / App Store */}
            <motion.a
              href={DOCTOR_APP_LINKS.ios}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              style={{
                background: "#0D0D1A",
                color: "#fff",
                borderRadius: 12,
                padding: "10px 18px",
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                textDecoration: "none",
                border: "1px solid rgba(255,255,255,0.12)",
                boxShadow: "0 6px 18px rgba(0,0,0,0.16)",
                flex: isMobile ? "1 1 calc(50% - 6px)" : "initial",
                justifyContent: isMobile ? "center" : "flex-start",
                transition: "all 0.2s ease"
              }}
            >
              <svg width="22" height="24" viewBox="0 0 170 170" fill="currentColor">
                <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.74 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.08-7.7-7.93-12-14.56-6.42-9.92-11.23-21.13-14.42-33.64-3.19-12.51-4.78-24.11-4.78-34.8 0-16.14 4.09-29.41 12.27-39.81 8.18-10.4 18.25-15.7 30.21-15.9 4.9 0 10.45 1.25 16.66 3.76 6.21 2.5 10.15 3.82 11.83 3.96 1.83-.14 5.92-1.5 12.27-4.08 6.35-2.58 11.75-3.75 16.2-3.51 13.9.7 24.8 5.76 32.7 15.17-11.53 6.96-17.18 16.5-16.94 28.62.24 9.94 4.12 18.25 11.64 24.93 7.51 6.67 16.48 10.55 26.9 11.64-2.18 6.53-4.8 13.19-7.88 19.98zm-29.21-118.89c.12 2.65-.4 5.4-1.57 8.24-1.17 2.85-2.85 5.56-5.04 8.14-2.52 2.92-5.46 5.15-8.83 6.69-3.37 1.54-6.66 2.45-9.87 2.73-.37-2.65.2-5.45 1.7-8.4 1.51-2.95 3.32-5.6 5.45-7.94 2.4-2.73 5.3-4.93 8.71-6.6 3.42-1.68 6.57-2.63 9.45-2.86z" />
              </svg>
              <div style={{ display: "flex", flexDirection: "column", textAlign: "left" }}>
                <span style={{ fontSize: 9.5, textTransform: "uppercase", letterSpacing: "0.06em", color: "#9CA3AF", lineHeight: 1.1, fontWeight: 600 }}>Download on the</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: "#fff", lineHeight: 1.2 }}>App Store</span>
              </div>
            </motion.a>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div style={{
          maxWidth: 1100,
          margin: "0 auto",
          paddingTop: 28,
          borderTop: "1px solid rgba(0,0,0,0.06)",
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          justifyContent: "space-between",
          alignItems: isMobile ? "flex-start" : "center",
          gap: 16
        }}>
          <span style={{ fontSize: 12, color: "#999" }}>© 2026 AHS Healthcare Private Limited</span>
          <div style={{ display: "flex", gap: 10 }}>
            {[
              { icon: <Instagram size={18} />, url: "https://www.instagram.com/healthko_care?igsh=YjVnMzBlMzFsNDlh" },
              { icon: <Twitter size={18} />, url: "https://x.com/healthko_care" },
              { icon: <Linkedin size={18} />, url: "https://www.linkedin.com/company/healthko-official/" },
              { icon: <Facebook size={18} />, url: "https://www.facebook.com/share/17TCEVFabc/" },
            ].map((social, i) => (
              <a
                key={i}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: 38, height: 38,
                  border: "1px solid rgba(0,0,0,0.08)",
                  borderRadius: 12,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", transition: "all 0.3s cubic-bezier(0.23, 1, 0.32, 1)",
                  color: "#6B6B80",
                  textDecoration: "none"
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = "#1A5CFF";
                  e.currentTarget.style.borderColor = "#1A5CFF";
                  e.currentTarget.style.color = "#fff";
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.boxShadow = "0 8px 16px rgba(26,92,255,0.2)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.borderColor = "rgba(0,0,0,0.08)";
                  e.currentTarget.style.color = "#6B6B80";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}>
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* ── MOBILE MENU ────────────────────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            style={{
              position: "fixed", inset: 0, zIndex: 200, background: "#fff",
              display: "flex", flexDirection: "column", padding: "28px 24px 32px",
              overflowY: "auto"
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 36 }}>
              <span style={{ fontFamily: "'Familjen Grotesk',sans-serif", fontSize: 22, fontWeight: 700 }}>Healthko</span>
              <button onClick={() => setMenuOpen(false)} style={{ background: "#F5F6FA", border: "none", borderRadius: 12, width: 40, height: 40, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><X /></button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {[
                { label: "Why us", id: "why-us" },
                { label: "Services", id: "services" },
                { label: "How it works", id: "how-it-works" },
                { label: "FAQs", id: "faqs" }
              ].map(l => (
                <span
                  key={l.id}
                  onClick={() => { setMenuOpen(false); scrollToSection(l.id); }}
                  style={{ fontFamily: "'Familjen Grotesk',sans-serif", fontSize: 32, fontWeight: 700, letterSpacing: "-0.025em", cursor: "pointer" }}
                >
                  {l.label}
                </span>
              ))}
              <div style={{ display: "flex", gap: 20, flexWrap: "wrap", marginTop: 4 }}>
                {[
                  { label: "Blog", href: "/blog" },
                  { label: "About", href: "/about" },
                  { label: "Contact", href: "/contact" },
                ].map(l => (
                  <Link key={l.href} href={l.href} style={{ fontSize: 18, fontWeight: 600, color: "#1A5CFF", textDecoration: "none" }}>
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* ── HEALTHCARE PROFESSIONALS (DOCTOR APP) SECTION ── */}
            <div style={{
              marginTop: 24,
              padding: "16px 18px",
              background: "linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 100%)",
              border: "1px solid rgba(26, 92, 255, 0.15)",
              borderRadius: 18,
              display: "flex",
              flexDirection: "column",
              gap: 12,
              boxShadow: "0 6px 20px -6px rgba(26, 92, 255, 0.08)"
            }}>
              <div>
                <div style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  background: "rgba(26, 92, 255, 0.08)",
                  color: "#1A5CFF",
                  fontSize: 10.5,
                  fontWeight: 700,
                  padding: "3px 8px",
                  borderRadius: 100,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  marginBottom: 6
                }}>
                  <Stethoscope size={12} />
                  Healthcare Professionals
                </div>
                <div style={{
                  fontFamily: "'Familjen Grotesk', 'Arial Black', sans-serif",
                  fontSize: 17,
                  fontWeight: 800,
                  color: "#0D0D1A",
                  lineHeight: 1.25,
                  letterSpacing: "-0.02em"
                }}>
                  Are you a Healthcare Professional?
                </div>
                <div style={{
                  fontSize: 12.5,
                  color: "#6B6B80",
                  lineHeight: 1.4,
                  marginTop: 3
                }}>
                  Download our Professionals App and Start Earning.
                </div>
              </div>

              {/* Doctor App Download Buttons */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {/* Doctor Android */}
                <a
                  href={DOCTOR_APP_LINKS.android}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    background: "#0D0D1A",
                    color: "#fff",
                    borderRadius: 12,
                    padding: "9px 10px",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    textDecoration: "none",
                    border: "1px solid rgba(255,255,255,0.12)",
                    boxShadow: "0 3px 10px rgba(0,0,0,0.14)"
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
                    <path d="M3.6 1.8L13.8 12 3.6 22.2c-.4-.3-.6-.8-.6-1.4V3.2c0-.6.2-1.1.6-1.4z" fill="#00D3FF"/>
                    <path d="M17.2 8.6L13.8 12l3.4 3.4 3.8-2.2c1.1-.6 1.1-1.7 0-2.4l-3.8-2.2z" fill="#FFCE00"/>
                    <path d="M3.6 1.8l10.2 10.2 3.4-3.4-11.5-6.6c-.8-.5-1.6-.4-2.1-.2z" fill="#00F076"/>
                    <path d="M17.2 15.4L13.8 12 3.6 22.2c.5.2 1.3.3 2.1-.2l11.5-6.6z" fill="#FF3A44"/>
                  </svg>
                  <div style={{ display: "flex", flexDirection: "column", textAlign: "left", minWidth: 0 }}>
                    <span style={{ fontSize: 8.5, textTransform: "uppercase", letterSpacing: "0.05em", color: "#9CA3AF", lineHeight: 1, fontWeight: 600 }}>Doctor App</span>
                    <span style={{ fontSize: 12.5, fontWeight: 700, color: "#fff", lineHeight: 1.2, whiteSpace: "nowrap" }}>Google Play</span>
                  </div>
                </a>

                {/* Doctor iOS */}
                <a
                  href={DOCTOR_APP_LINKS.ios}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    background: "#0D0D1A",
                    color: "#fff",
                    borderRadius: 12,
                    padding: "9px 10px",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    textDecoration: "none",
                    border: "1px solid rgba(255,255,255,0.12)",
                    boxShadow: "0 3px 10px rgba(0,0,0,0.14)"
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 170 170" fill="currentColor" style={{ flexShrink: 0 }}>
                    <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.74 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.08-7.7-7.93-12-14.56-6.42-9.92-11.23-21.13-14.42-33.64-3.19-12.51-4.78-24.11-4.78-34.8 0-16.14 4.09-29.41 12.27-39.81 8.18-10.4 18.25-15.7 30.21-15.9 4.9 0 10.45 1.25 16.66 3.76 6.21 2.5 10.15 3.82 11.83 3.96 1.83-.14 5.92-1.5 12.27-4.08 6.35-2.58 11.75-3.75 16.2-3.51 13.9.7 24.8 5.76 32.7 15.17-11.53 6.96-17.18 16.5-16.94 28.62.24 9.94 4.12 18.25 11.64 24.93 7.51 6.67 16.48 10.55 26.9 11.64-2.18 6.53-4.8 13.19-7.88 19.98zm-29.21-118.89c.12 2.65-.4 5.4-1.57 8.24-1.17 2.85-2.85 5.56-5.04 8.14-2.52 2.92-5.46 5.15-8.83 6.69-3.37 1.54-6.66 2.45-9.87 2.73-.37-2.65.2-5.45 1.7-8.4 1.51-2.95 3.32-5.6 5.45-7.94 2.4-2.73 5.3-4.93 8.71-6.6 3.42-1.68 6.57-2.63 9.45-2.86z" />
                  </svg>
                  <div style={{ display: "flex", flexDirection: "column", textAlign: "left", minWidth: 0 }}>
                    <span style={{ fontSize: 8.5, textTransform: "uppercase", letterSpacing: "0.05em", color: "#9CA3AF", lineHeight: 1, fontWeight: 600 }}>Doctor App</span>
                    <span style={{ fontSize: 12.5, fontWeight: 700, color: "#fff", lineHeight: 1.2, whiteSpace: "nowrap" }}>App Store</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Patient App Buttons */}
            <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 10, paddingTop: 20 }}>
              <a
                href={PATIENT_APP_LINKS.android}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: "#1A5CFF",
                  color: "#fff",
                  border: "none",
                  borderRadius: 14,
                  padding: "14px 24px",
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: "pointer",
                  fontFamily: "'DM Sans',sans-serif",
                  textAlign: "center",
                  textDecoration: "none",
                  display: "block"
                }}
              >
                Get on Android
              </a>
              <a
                href={PATIENT_APP_LINKS.ios}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: "transparent",
                  color: "#0D0D1A",
                  border: "1.5px solid rgba(0,0,0,0.12)",
                  borderRadius: 14,
                  padding: "14px 24px",
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: "pointer",
                  fontFamily: "'DM Sans',sans-serif",
                  textAlign: "center",
                  textDecoration: "none",
                  display: "block"
                }}
              >
                Get on iOS
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── SERVICE DETAILS & BOOKING MODAL ────────────────────────────── */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 300,
              background: "rgba(13, 13, 26, 0.65)",
              backdropFilter: "blur(8px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 20
            }}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background: "#fff",
                borderRadius: 24,
                width: "100%",
                maxWidth: 480,
                padding: isMobile ? "24px 20px" : "32px 28px",
                position: "relative",
                boxShadow: "0 25px 60px -15px rgba(0,0,0,0.3)",
                border: "1px solid rgba(0,0,0,0.06)",
                maxHeight: "90vh",
                overflowY: "auto"
              }}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                style={{
                  position: "absolute",
                  top: 20,
                  right: 20,
                  background: "#F5F6FA",
                  border: "none",
                  borderRadius: "50%",
                  width: 36,
                  height: 36,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  color: "#6B6B80",
                  transition: "all 0.2s"
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "#E5E7EB"; e.currentTarget.style.color = "#0D0D1A"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#F5F6FA"; e.currentTarget.style.color = "#6B6B80"; }}
              >
                <X size={18} />
              </button>

              {/* Service Header */}
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                <div style={{
                  width: 52,
                  height: 52,
                  borderRadius: 16,
                  background: selectedService.iconBg,
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: `0 8px 20px ${selectedService.iconBg}40`,
                  flexShrink: 0
                }}>
                  {selectedService.icon}
                </div>
                <div>
                  <div style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 11,
                    fontWeight: 700,
                    color: "#1A5CFF",
                    background: "rgba(26,92,255,0.08)",
                    padding: "2px 8px",
                    borderRadius: 100,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    marginBottom: 4
                  }}>
                    {selectedService.badge}
                  </div>
                  <h3 style={{
                    fontFamily: "'Familjen Grotesk', 'Arial Black', sans-serif",
                    fontSize: 22,
                    fontWeight: 800,
                    color: "#0D0D1A",
                    margin: 0,
                    lineHeight: 1.2
                  }}>
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <p style={{ fontSize: 14, color: "#6B6B80", lineHeight: 1.6, marginBottom: 20 }}>
                {selectedService.description}
              </p>

              {/* Key Features */}
              <div style={{
                background: "#F8FAFC",
                borderRadius: 16,
                padding: "16px 18px",
                marginBottom: 24,
                border: "1px solid rgba(0,0,0,0.04)"
              }}>
                <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#9CA3AF", marginBottom: 10 }}>
                  Service Highlights
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {selectedService.features.map((feat, idx) => (
                    <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 13, color: "#374151" }}>
                      <CheckCircle size={15} style={{ color: "#10B981", flexShrink: 0, marginTop: 2 }} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {/* Call Now Button */}
                <a
                  href="tel:+919818381295"
                  style={{
                    background: "#1A5CFF",
                    color: "#fff",
                    borderRadius: 14,
                    padding: "14px 20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    fontWeight: 700,
                    fontSize: 15,
                    textDecoration: "none",
                    boxShadow: "0 6px 20px rgba(26,92,255,0.25)",
                    transition: "transform 0.2s"
                  }}
                  onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
                >
                  <Phone size={18} /> Call to Book (+91 9818381295)
                </a>

                {/* WhatsApp Button */}
                <a
                  href={`https://wa.me/919818381295?text=${encodeURIComponent(selectedService.whatsappMsg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    background: "#25D366",
                    color: "#fff",
                    borderRadius: 14,
                    padding: "14px 20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    fontWeight: 700,
                    fontSize: 15,
                    textDecoration: "none",
                    boxShadow: "0 6px 20px rgba(37,211,102,0.2)",
                    transition: "transform 0.2s"
                  }}
                  onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.67 12.05 3.67M9.07 7.49C8.91 7.49 8.65 7.55 8.43 7.79C8.21 8.03 7.6 8.6 7.6 9.76C7.6 10.92 8.45 12.04 8.57 12.2C8.69 12.36 10.24 14.74 12.61 15.77C14.59 16.62 14.99 16.45 15.41 16.41C15.84 16.37 16.79 15.85 16.99 15.29C17.19 14.73 17.19 14.25 17.13 14.15C17.07 14.05 16.91 13.99 16.67 13.87C16.43 13.75 15.25 13.17 15.03 13.09C14.81 13.01 14.65 12.97 14.49 13.21C14.33 13.45 13.87 14.01 13.73 14.17C13.59 14.33 13.45 14.35 13.21 14.23C12.97 14.11 12.2 13.86 11.28 13.04C10.57 12.4 10.09 11.61 9.95 11.37C9.81 11.13 9.93 11 10.05 10.88C10.16 10.77 10.3 10.59 10.42 10.45C10.54 10.31 10.58 10.21 10.66 10.05C10.74 9.89 10.7 9.75 10.64 9.63C10.58 9.51 10.12 8.39 9.93 7.91C9.73 7.45 9.54 7.51 9.38 7.5L9.07 7.49Z"/>
                  </svg>
                  Book via WhatsApp
                </a>

                {/* Book on App option */}
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 12,
                  marginTop: 6,
                  paddingTop: 12,
                  borderTop: "1px solid rgba(0,0,0,0.06)"
                }}>
                  <span style={{ fontSize: 12, color: "#6B6B80", fontWeight: 600 }}>Or book via Healthko App:</span>
                  <a
                    href={PATIENT_APP_LINKS.android}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: 12, color: "#1A5CFF", fontWeight: 700, textDecoration: "none" }}
                  >
                    Android
                  </a>
                  <span style={{ color: "#D1D5DB" }}>•</span>
                  <a
                    href={PATIENT_APP_LINKS.ios}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: 12, color: "#1A5CFF", fontWeight: 700, textDecoration: "none" }}
                  >
                    iOS
                  </a>
                </div>

                {/* Close text */}
                <button
                  onClick={() => setSelectedService(null)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "#9CA3AF",
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: "pointer",
                    padding: "8px 0"
                  }}
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global pulse animation */}
      <style>{`@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.6;transform:scale(1.3)}}`}</style>
    </div>
  );
}