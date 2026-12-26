"use client";

import { motion } from "framer-motion";
import { ChevronLeft, Mail, Phone, MapPin, Clock, Send, CheckCircle2, MessageSquare, ShieldAlert, Sparkles, HelpCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function ContactPage() {
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "Home Doctor Visit",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The form has no backend: it opens WhatsApp to the HealthKo team with the
  // details filled in, so the enquiry actually reaches someone.
  const whatsappLink = () => {
    const text = [
      "Hello HealthKo, I have an enquiry.",
      `Name: ${formData.name}`,
      `Phone: ${formData.phone}`,
      formData.email && `Email: ${formData.email}`,
      `Topic: ${formData.subject}`,
      `Message: ${formData.message}`,
    ].filter(Boolean).join("\n");
    return `https://wa.me/919818381295?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    window.open(whatsappLink(), "_blank", "noopener,noreferrer");
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      phone: "",
      email: "",
      subject: "Home Doctor Visit",
      message: ""
    });
    setIsSubmitted(false);
  };

  const contactCards = [
    {
      icon: <Phone className="text-blue-600" size={28} />,
      title: "Call Us 24/7",
      subtitle: "Instant phone support for urgent doctor visits & queries",
      detail: "+91 9818381295",
      actionText: "Call Now",
      actionHref: "tel:+919818381295",
      bg: "bg-blue-50/70",
      border: "border-blue-100",
      badge: "24/7 Active"
    },
    {
      icon: <Mail className="text-indigo-600" size={28} />,
      title: "Email Us",
      subtitle: "Write to us for general support, feedback, or partnerships",
      detail: "support@healthko.in",
      actionText: "Send Email",
      actionHref: "mailto:support@healthko.in",
      bg: "bg-indigo-50/70",
      border: "border-indigo-100",
      badge: "Response < 2 hrs"
    },
    {
      icon: <MapPin className="text-emerald-600" size={28} />,
      title: "Visit Headquarters",
      subtitle: "AHS Healthcare Private Limited",
      detail: "H-15/1, Malviya Nagar, Delhi 110017",
      actionText: "Open Maps",
      actionHref: "https://maps.google.com/?q=H-15/1,+Malviya+Nagar,+Delhi+110017",
      bg: "bg-emerald-50/70",
      border: "border-emerald-100",
      badge: "Head Office"
    },
    {
      icon: <Clock className="text-amber-600" size={28} />,
      title: "Operational Hours",
      subtitle: "Round-the-clock medical care & support",
      detail: "Monday – Sunday: 24 Hours Open",
      actionText: "Book Visit",
      actionHref: "#contact-form",
      bg: "bg-amber-50/70",
      border: "border-amber-100",
      badge: "365 Days"
    }
  ];

  const faqs = [
    {
      q: "How fast can a doctor arrive at my home?",
      a: "Our smart matching system dispatches nearest verified healthcare professionals. In prime service areas, doctors arrive in as little as 10 to 20 minutes."
    },
    {
      q: "What medical services are available at home?",
      a: "We offer general physician visits, nursing care, lab sample collection, emergency primary care, and doorstep medicine delivery."
    },
    {
      q: "How do I track my assigned doctor or lab technician?",
      a: "Once booked on the HealthKo mobile app, you get real-time live GPS tracking of your assigned healthcare practitioner."
    },
    {
      q: "How can doctors or nurses join HealthKo?",
      a: "Healthcare professionals can get onboarded by reaching out via email at support@healthko.in or calling our support team."
    }
  ];

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#FAFBFD", color: "#0D0D1A", minHeight: "100vh" }}>
      {/* Top Navbar */}
      <nav className={`fixed top-0 left-0 right-0 h-20 z-50 transition-all duration-300 flex items-center justify-between px-6 md:px-12 border-b ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm border-black/5' : 'bg-transparent border-transparent'}`}>
        <Link href="/" className="flex items-center gap-2 text-[#0D0D1A] font-bold text-xl no-underline hover:opacity-80 transition-opacity">
          <ChevronLeft size={22} />
          <span style={{ fontFamily: "'Familjen Grotesk', sans-serif" }}>HealthKo</span>
        </Link>
        <a 
          href="tel:+919818381295" 
          className="flex items-center gap-2 bg-[#1A5CFF] text-white px-4 py-2 rounded-full font-semibold text-sm shadow-md hover:bg-blue-700 transition-all"
        >
          <Phone size={16} />
          <span>Call +91 9818381295</span>
        </a>
      </nav>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto pt-32 pb-24 px-6">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200/60 rounded-full px-4 py-1.5 mb-6 text-blue-600 text-sm font-semibold">
            <Sparkles size={16} />
            <span>We&apos;re Here For You 24/7</span>
          </div>

          <h1 style={{ fontFamily: "'Familjen Grotesk', sans-serif", fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em" }} className="text-[#0D0D1A] mb-6">
            Get in Touch with <span className="text-[#1A5CFF]">HealthKo Care</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            Have questions about home doctor visits, lab tests, or pharmacy delivery? Our medical support team is ready to assist you anytime.
          </p>
        </motion.div>

        {/* Contact Info Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {contactCards.map((card, idx) => (
            <div 
              key={idx}
              className={`${card.bg} ${card.border} border p-6 rounded-3xl flex flex-col justify-between hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-white rounded-2xl shadow-sm border border-black/5">
                    {card.icon}
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-white/80 rounded-full text-gray-700 shadow-2xs border border-black/5">
                    {card.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0D0D1A] mb-1">{card.title}</h3>
                <p className="text-xs text-gray-500 mb-4">{card.subtitle}</p>
                <p className="text-sm font-semibold text-[#0D0D1A] break-words mb-6">{card.detail}</p>
              </div>

              <a 
                href={card.actionHref}
                target={card.actionHref.startsWith("http") ? "_blank" : "_self"}
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#0D0D1A] border border-black/10 hover:border-[#1A5CFF] hover:text-[#1A5CFF] font-semibold text-sm py-2.5 px-4 rounded-2xl transition-all duration-200 shadow-2xs"
              >
                <span>{card.actionText}</span>
                <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </motion.div>

        {/* Contact Form Section */}
        <div id="contact-form" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          {/* Left Column - Context & Office info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 bg-white p-8 md:p-10 rounded-3xl border border-black/5 shadow-xl shadow-blue-500/5 space-y-8"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#1A5CFF] mb-2 block">Direct Assistance</span>
              <h2 style={{ fontFamily: "'Familjen Grotesk', sans-serif" }} className="text-2xl md:text-3xl font-bold text-[#0D0D1A] mb-4">
                Send Us a Message
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                Whether you are a patient looking for home care, a hospital partner, or a doctor wanting to join our fleet, leave your message here.
              </p>
            </div>

            <div className="space-y-6 pt-4 border-t border-gray-100">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl shrink-0">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-[#0D0D1A] text-sm mb-1">Company Registered Name</h4>
                  <p className="text-xs font-medium text-gray-800">AHS Healthcare Private Limited</p>
                  <p className="text-xs text-gray-500 mt-1">H-15/1, Malviya Nagar, Delhi 110017</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl shrink-0">
                  <ShieldAlert size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-[#0D0D1A] text-sm mb-1">Emergency Care Line</h4>
                  <p className="text-xs text-gray-600">For emergency doctor visit dispatch, call directly at <strong className="text-blue-600">+91 9818381295</strong> for immediate assignment.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl shrink-0">
                  <MessageSquare size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-[#0D0D1A] text-sm mb-1">Patient Support Email</h4>
                  <p className="text-xs text-gray-600">Email: <a href="mailto:support@healthko.in" className="text-blue-600 font-semibold hover:underline">support@healthko.in</a></p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-6 rounded-2xl shadow-md">
              <h4 style={{ fontFamily: "'Familjen Grotesk', sans-serif" }} className="text-lg font-bold mb-2">Need a Doctor Right Now?</h4>
              <p className="text-xs text-blue-100 mb-4 leading-relaxed">Download the HealthKo App for 10-minute doctor home delivery.</p>
              <div className="flex flex-wrap items-center gap-2.5">
                <a href="tel:+919818381295" className="bg-white text-blue-600 text-xs font-bold py-2.5 px-4 rounded-xl hover:bg-blue-50 transition-colors no-underline">
                  Call Helpline
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=com.healthko.client_app&hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/15 hover:bg-white/25 text-white text-xs font-bold py-2.5 px-3.5 rounded-xl transition-colors no-underline"
                >
                  Android App
                </a>
                <a
                  href="https://apps.apple.com/in/app/healthko/id6801448217"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/15 hover:bg-white/25 text-white text-xs font-bold py-2.5 px-3.5 rounded-xl transition-colors no-underline"
                >
                  iOS App
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-7 bg-white p-8 md:p-10 rounded-3xl border border-black/5 shadow-xl shadow-blue-500/5"
          >
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 px-4"
              >
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                  <CheckCircle2 size={44} />
                </div>
                <h3 style={{ fontFamily: "'Familjen Grotesk', sans-serif" }} className="text-2xl md:text-3xl font-bold text-[#0D0D1A] mb-3">
                  Almost done!
                </h3>
                <p className="text-gray-600 max-w-md mx-auto text-sm leading-relaxed mb-4">
                  WhatsApp has opened with your details. Please tap <strong>Send</strong> in WhatsApp so our care team receives your message.
                </p>
                <p className="text-gray-600 max-w-md mx-auto text-sm leading-relaxed mb-8">
                  WhatsApp didn&apos;t open?{" "}
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-blue-600 font-semibold">Open WhatsApp</a>
                  {" "}or call{" "}
                  <a href="tel:+919818381295" className="text-blue-600 font-semibold">+91 9818381295</a>.
                </p>
                <button
                  onClick={handleReset}
                  className="bg-gray-100 text-[#0D0D1A] hover:bg-gray-200 font-bold px-6 py-3 rounded-2xl text-sm transition-colors"
                >
                  Send Another Inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-2xl border border-gray-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none text-sm transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                      Phone Number *
                    </label>
                    <input 
                      type="tel"
                      required
                      placeholder="e.g. 9876543210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-2xl border border-gray-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none text-sm transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                      Email Address
                    </label>
                    <input 
                      type="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-2xl border border-gray-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none text-sm transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                      Topic / Service Interested
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-2xl border border-gray-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none text-sm transition-all bg-white"
                    >
                      <option value="Home Doctor Visit">Home Doctor Visit</option>
                      <option value="Video Consultation">Video Consultation</option>
                      <option value="Lab Test at Home">Lab Test at Home</option>
                      <option value="Pharmacy & Medicine">Pharmacy & Medicine</option>
                      <option value="Doctor / Nurse Partner">Doctor / Nurse Partner</option>
                      <option value="General Support">General Support</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                    Your Message *
                  </label>
                  <textarea 
                    rows={5}
                    required
                    placeholder="Tell us about your healthcare requirement, symptoms, or location details..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-2xl border border-gray-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none text-sm transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#1A5CFF] hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-2xl shadow-lg shadow-blue-500/25 flex items-center justify-center gap-3 text-base transition-all duration-200 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <span>Opening WhatsApp...</span>
                  ) : (
                    <>
                      <Send size={18} />
                      <span>Send via WhatsApp</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>

        {/* FAQs Section */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white p-8 md:p-12 rounded-3xl border border-black/5 shadow-sm mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
              <HelpCircle size={24} />
            </div>
            <div>
              <h2 style={{ fontFamily: "'Familjen Grotesk', sans-serif" }} className="text-2xl font-bold text-[#0D0D1A]">
                Frequently Asked Contact Questions
              </h2>
              <p className="text-xs text-gray-500">Quick answers to common queries regarding HealthKo services</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50/80 p-6 rounded-2xl border border-gray-100 hover:border-blue-100 transition-colors">
                <h4 className="font-bold text-[#0D0D1A] text-base mb-2">{faq.q}</h4>
                <p className="text-xs text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="border-t border-black/5 py-12 px-8 text-center text-sm text-gray-500 bg-white">
        <p>© 2026 AHS Healthcare Private Limited. All rights reserved.</p>
        <div className="flex items-center justify-center gap-6 mt-4 text-xs text-gray-400">
          <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <Link href="/about" className="hover:text-blue-600 transition-colors">About Us</Link>
          <Link href="/privacy" className="hover:text-blue-600 transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-blue-600 transition-colors">Terms of Service</Link>
          <Link href="/refund" className="hover:text-blue-600 transition-colors">Refund Policy</Link>
        </div>
      </footer>
    </div>
  );
}
