import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="w-full bg-white">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        {/* background curves */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-0 h-[400px] w-[400px] rounded-full bg-blue-100 blur-3xl opacity-60" />
          <div className="absolute top-16 right-0 h-[500px] w-[500px] rounded-full bg-slate-100 blur-3xl opacity-70" />
          <div className="absolute bottom-0 left-1/3 h-[350px] w-[350px] rounded-full bg-cyan-100 blur-3xl opacity-50" />
        </div>

        <div className="mx-auto max-w-7xl px-4 py-14 md:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            {/* Left */}
            <div>
              <span className="inline-flex items-center rounded-full bg-blue-500 px-4 py-2 text-sm font-medium text-white shadow-md">
                About HealthK+
              </span>

              <h1 className="mt-6 text-4xl font-bold leading-tight text-slate-900 md:text-6xl">
                Your Health, <br />
                <span className="text-blue-500">Our Priority.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
                We are dedicated to providing quality healthcare services with
                a modern approach. From consultations to wellness support — our
                mission is to make healthcare easy, reliable, and accessible for
                everyone.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/services"
                  className="rounded-full border border-blue-200 bg-white px-6 py-3 text-sm font-semibold text-blue-600 shadow-sm transition hover:bg-blue-50"
                >
                  Explore Services
                </Link>

                <Link
                  href="/contact"
                  className="rounded-full bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-700"
                >
                  Contact Us →
                </Link>
              </div>

             
            </div>

            {/* Right */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md">
                {/* floating tags */}
                <div className="absolute left-4 top-10 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-lg">
                  Better Care
                </div>
                <div className="absolute right-6 top-24 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-lg">
                  Better Health
                </div>
                <div className="absolute bottom-10 left-10 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-lg">
                  Trusted Doctors
                </div>

                <div className="rounded-3xl bg-white p-4 shadow-xl ring-1 ring-slate-100">
                  <Image
                    src="https://images.unsplash.com/photo-1576765607924-3f7b8410a787?q=80&w=1200&auto=format&fit=crop"
                    alt="Doctor taking care of senior patient"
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

      {/* ABOUT CONTENT */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          {/* Image */}
          <div className="relative">
            <div className="absolute -left-6 -top-6 h-24 w-24 rounded-3xl bg-blue-100 blur-xl opacity-70" />
            <div className="rounded-3xl bg-white p-4 shadow-lg ring-1 ring-slate-100">
              <Image
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop"
                alt="Healthcare professional"
                width={1200}
                height={900}
                className="h-[360px] w-full rounded-2xl object-cover"
              />
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600">
              Who We Are
            </p>

            <h2 className="mt-5 text-3xl font-bold text-slate-900 md:text-4xl">
              A Modern Healthcare Platform for Everyone
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-600">
              HealthK+ is built to simplify your healthcare journey. Whether you
              need online consultation, lab services, or reliable support — we
              provide a trusted ecosystem designed around your wellbeing.
            </p>

            <div className="mt-6 space-y-4">
              <FeatureItem text="Expert doctors & specialists available" />
              <FeatureItem text="Fast prescription uploads & medicine ordering" />
              <FeatureItem text="Secure health records and privacy-focused design" />
              <FeatureItem text="Transparent pricing & reliable support" />
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto max-w-7xl px-4 pb-14 md:pb-20">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <StatCard title="20+" desc="Expert Doctors" />
          <StatCard title="5k+" desc="Happy Patients" />
          <StatCard title="50+" desc="Healthcare Services" />
          <StatCard title="24/7" desc="Support Available" />
        </div>
      </section>

      {/* MISSION / VISION */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-14 md:py-20">
          <div className="text-center">
            <p className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
              Our Values
            </p>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">
              Mission & Vision
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-600">
              We aim to make healthcare more accessible and modern with a
              patient-first mindset.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <ValueCard
              title="Our Mission"
              desc="To provide reliable healthcare services with a seamless experience — making wellness accessible for everyone."
            />
            <ValueCard
              title="Our Vision"
              desc="To become a trusted healthcare platform in India by combining technology, care, and quality service."
            />
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        <div className="flex flex-col items-center text-center">
          <p className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600">
            Our Team
          </p>
          <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">
            Meet Our Specialists
          </h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            A skilled team of professionals dedicated to your health and
            wellbeing.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <TeamCard
            name="Dr. Ananya Sharma"
            role="Cardiologist"
            img="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop"
          />
          <TeamCard
            name="Dr. Rohan Verma"
            role="Orthopedic Specialist"
            img="https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=600&auto=format&fit=crop"
          />
          <TeamCard
            name="Dr. Meera Joshi"
            role="General Physician"
            img="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&auto=format&fit=crop"
          />
          <TeamCard
            name="Dr. Kabir Singh"
            role="Neurologist"
            img="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-14 md:pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-12 text-white shadow-xl md:px-12">
          <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-white/20 blur-2xl" />
          <div className="absolute -bottom-24 right-0 h-64 w-64 rounded-full bg-white/10 blur-2xl" />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-3xl font-bold md:text-4xl">
                Ready to take care of your health?
              </h3>
              <p className="mt-3 max-w-lg text-white/90">
                Book appointments, consult professionals and get medical support
                at your convenience.
              </p>
            </div>

            <div className="flex flex-wrap justify-start gap-3 md:justify-end">
              <Link
                href="/upload-prescription"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-blue-700 shadow-lg transition hover:bg-blue-50"
              >
                Upload Prescription
              </Link>

              <Link
                href="/services"
                className="rounded-full border border-white/30 bg-transparent px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ✅ Components */

function FeatureItem({ text }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-blue-600">
        ✓
      </span>
      <p className="text-sm leading-relaxed text-slate-700 md:text-base">
        {text}
      </p>
    </div>
  );
}

function StatCard({ title, desc }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 text-center shadow-sm transition hover:shadow-md">
      <h3 className="text-2xl font-bold text-slate-900 md:text-3xl">{title}</h3>
      <p className="mt-1 text-sm text-slate-600">{desc}</p>
    </div>
  );
}

function ValueCard({ title, desc }) {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition hover:shadow-md">
      <h3 className="text-xl font-bold text-slate-900">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-base">
        {desc}
      </p>
    </div>
  );
}

function TeamCard({ name, role, img }) {
  return (
    <div className="group rounded-3xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="overflow-hidden rounded-2xl">
        <Image
          src={img}
          alt={name}
          width={600}
          height={600}
          className="h-48 w-full object-cover transition duration-500 group-hover:scale-110"
        />
      </div>
      <div className="mt-4">
        <h4 className="text-base font-bold text-slate-900">{name}</h4>
        <p className="mt-1 text-sm text-blue-600">{role}</p>
      </div>
    </div>
  );
}
