import Image from "next/image";
import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="w-full bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden">
        {/* background glow */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-0 h-[420px] w-[420px] rounded-full bg-blue-100 blur-3xl opacity-60" />
          <div className="absolute top-20 right-0 h-[520px] w-[520px] rounded-full bg-slate-100 blur-3xl opacity-70" />
          <div className="absolute bottom-0 left-1/3 h-[360px] w-[360px] rounded-full bg-cyan-100 blur-3xl opacity-50" />
        </div>

        <div className="mx-auto max-w-7xl px-4 py-14 md:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            {/* Left */}
            <div>
              <span className="inline-flex items-center rounded-full bg-blue-500 px-4 py-2 text-sm font-medium text-white shadow-md">
                Contact HealthK+
              </span>

              <h1 className="mt-6 text-4xl font-bold leading-tight text-slate-900 md:text-6xl">
                We’re Here to <br />
                <span className="text-blue-500">Help You.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
                Have questions about our services, consultations, prescriptions,
                or support? Send us a message — our team will reach you quickly.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/services"
                  className="rounded-full border border-blue-200 bg-white px-6 py-3 text-sm font-semibold text-blue-600 shadow-sm transition hover:bg-blue-50"
                >
                  Explore Services
                </Link>

                <Link
                  href="/upload-prescription"
                  className="rounded-full bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-700"
                >
                  Upload Prescription →
                </Link>
              </div>
            </div>

            {/* Right */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md">
                {/* floating tags */}
                <div className="absolute left-4 top-10 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-lg">
                  24/7 Support
                </div>
                <div className="absolute right-6 top-24 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-lg">
                  Trusted Team
                </div>
                <div className="absolute bottom-10 left-10 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-lg">
                  Quick Response
                </div>

                <div className="rounded-3xl bg-white p-4 shadow-xl ring-1 ring-slate-100">
                  <Image
                    src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop"
                    alt="Contact healthcare support"
                    width={900}
                    height={900}
                    className="h-[420px] w-full rounded-2xl object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CARDS */}
      <section className="mx-auto max-w-7xl px-4 pb-10 md:pb-14">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <InfoCard
            title="Call Us"
            desc="+91 98765 43210"
            icon={
              <svg
                className="h-5 w-5 text-blue-600"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 5a2 2 0 012-2h2.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-1.6.8a11.042 11.042 0 005.516 5.516l.8-1.6a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            }
          />

          <InfoCard
            title="Email Us"
            desc="support@healthkplus.com"
            icon={
              <svg
                className="h-5 w-5 text-blue-600"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-18 11h18a2 2 0 002-2V7a2 2 0 00-2-2H3a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            }
          />

          <InfoCard
            title="Visit Us"
            desc="New Delhi, India"
            icon={
              <svg
                className="h-5 w-5 text-blue-600"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 11c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 11c0 6-7 10-7 10s-7-4-7-10a7 7 0 1114 0z"
                />
              </svg>
            }
          />
        </div>
      </section>

      {/* FORM + MAP */}
      <section className="mx-auto max-w-7xl px-4 pb-14 md:pb-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Contact Form */}
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
            <h2 className="text-2xl font-bold text-slate-900">
              Send us a message
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Fill the form below and we’ll contact you as soon as possible.
            </p>

            <form className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Input label="Full Name" placeholder="Enter your name" />
                <Input label="Phone" placeholder="Enter your phone" />
              </div>

              <Input label="Email" placeholder="Enter your email" />

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Message
                </label>
                <textarea
                  rows={5}
                  placeholder="Write your message..."
                  className="w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <button
                type="button"
                className="w-full rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-700"
              >
                Send Message →
              </button>

              <p className="text-center text-xs text-slate-500">
                By sending this message, you agree to our{" "}
                <Link href="/" className="text-blue-600 hover:underline">
                  terms & policy
                </Link>
                .
              </p>
            </form>
          </div>

          {/* Map + Support Box */}
          <div className="space-y-6">
            {/* Map */}
            <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
              <div className="p-5">
                <h3 className="text-lg font-bold text-slate-900">
                  Find us on map
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  We are available for support & clinic guidance.
                </p>
              </div>

              <div className="h-[320px] w-full">
                <iframe
                  title="map"
                  src="https://www.google.com/maps?q=New%20Delhi&output=embed"
                  className="h-full w-full"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Support CTA Box */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-500 p-6 text-white shadow-xl">
              <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-white/20 blur-2xl" />
              <div className="absolute -bottom-20 right-0 h-56 w-56 rounded-full bg-white/10 blur-2xl" />

              <div className="relative z-10">
                <h3 className="text-xl font-bold">Need urgent help?</h3>
                <p className="mt-2 text-sm text-white/90">
                  Connect with our care team for quick assistance and guidance.
                </p>

                <div className="mt-4 flex flex-wrap gap-3">
                  <button className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50">
                    Call Now
                  </button>

                  <Link
                    href="/services"
                    className="rounded-full border border-white/30 bg-transparent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    View Services
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-14 md:py-20">
          <div className="flex flex-col items-center text-center">
            <p className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
              Always With You
            </p>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">
              Let’s make healthcare easy & accessible
            </h2>

            <p className="mt-3 max-w-2xl text-slate-600">
              We are committed to support you with better care, better health,
              and quick consultation experience.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/upload-prescription"
                className="rounded-full bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-700"
              >
                Upload Prescription
              </Link>

              <Link
                href="/about"
                className="rounded-full border border-blue-200 bg-white px-7 py-3 text-sm font-semibold text-blue-600 shadow-sm transition hover:bg-blue-50"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ✅ Components */

function InfoCard({ title, desc, icon }) {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50">
          {icon}
        </div>
        <div>
          <h4 className="text-sm font-bold text-slate-900">{title}</h4>
          <p className="mt-0.5 text-sm text-slate-600">{desc}</p>
        </div>
      </div>
    </div>
  );
}

function Input({ label, placeholder }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>
      <input
        placeholder={placeholder}
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
      />
    </div>
  );
}
