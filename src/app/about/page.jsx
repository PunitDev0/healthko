import Image from "next/image";
import { 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  ArrowRight,
  Star,
  ShieldCheck,
  Activity,
  Clock
} from "lucide-react";

// --- EXTERNAL IMAGE URLs ---
const HERO_BG = "https://source.unsplash.com/1600x900/?medical,doctor-hands";
const DOC_1 = "https://source.unsplash.com/600x900/?doctor-male,smiling";
const DOC_2 = "https://source.unsplash.com/600x900/?doctor-female,pediatrician";
const DOC_3 = "https://source.unsplash.com/600x900/?doctor-senior,glasses";
const DOC_4 = "https://source.unsplash.com/600x900/?doctor-surgeon,young";
const WHY_US_DOC = "https://source.unsplash.com/800x1200/?medical-professional,smiling";


export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 selection:bg-clinic-primary selection:text-white">
      
      {/* ================= Hero Section ================= */}
      <section className="relative h-[50vh] min-h-[400px] w-full overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={HERO_BG} 
            alt="Clinic Hero"
            fill
            className="object-cover transform scale-105"
            priority
            sizes="(max-width: 1200px) 100vw, 1200px" // Recommended for Next Image optimization
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/50 to-transparent"></div>
        </div>
        
        <div className="relative container mx-auto px-6 h-full flex flex-col justify-center text-white">
          <div className="animate-fade-in-up">
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-wider mb-4">
              HOME &gt; ABOUT US
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">
              About <span className="text-clinic-accent">Us</span>
            </h1>
            <p className="text-slate-200 text-lg max-w-xl font-light">
              Pioneering compassionate healthcare with cutting-edge technology.
            </p>
          </div>
        </div>
      </section>

      {/* ================= Welcome & Mission Section ================= */}
      <section className="container mx-auto px-6 py-24">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 text-slate-900">
            Welcome to <span className="text-clinic-primary relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-full after:h-1 after:bg-clinic-primary/30 after:rounded-full">HealthKo!</span>
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            At HealthKo, we bridge the gap between advanced medical science and human compassion. 
            Our facility is designed to provide a calming atmosphere where healing begins the moment you step inside.
          </p>
        </div>

        {/* Mission Box - Modern Glass Style */}
        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-soft border border-slate-100 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden group hover:shadow-xl transition-shadow duration-500">
          {/* Decorative background blob */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-16 -mt-16 opacity-50 blur-3xl group-hover:bg-blue-100 transition-colors"></div>

          <div className="md:w-1/3 relative z-10">
            <h3 className="text-5xl font-bold text-slate-900 leading-none">
              Our<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-clinic-primary to-blue-600">
                Mission
              </span>
            </h3>
            <div className="h-1 w-20 bg-clinic-primary mt-6 rounded-full"></div>
          </div>
          <div className="md:w-2/3 relative z-10 border-l-0 md:border-l border-slate-200 md:pl-12">
            <p className="text-slate-600 text-lg leading-relaxed">
              Our mission is to democratize access to world-class healthcare. We are driven by a commitment 
              to integrity, innovation, and patient-centric care. We don't just treat symptoms; we nurture 
              long-term wellness through personalized health strategies.
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <button className="group bg-clinic-primary hover:bg-blue-600 text-white px-10 py-4 rounded-full font-semibold transition-all shadow-glow hover:shadow-lg flex items-center gap-2 mx-auto">
            Meet Our Team
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* ================= Skilled Team Section ================= */}
      <section className="bg-white py-24 border-t border-slate-100">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <span className="text-clinic-primary font-bold tracking-widest uppercase text-sm flex items-center gap-2">
                <Activity className="w-4 h-4" /> Our Specialists
              </span>
              <h2 className="text-4xl font-bold text-slate-900 mt-3">
                Experienced & <span className="text-clinic-primary">Skilled Team</span>
              </h2>
            </div>
            
            {/* Navigation Buttons */}
            <div className="flex gap-3">
              <button className="p-3 rounded-full border border-slate-200 text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition-colors hover:border-slate-300">
                <ChevronLeft className="w-6 h-6"/>
              </button>
              <button className="p-3 rounded-full bg-clinic-primary text-white hover:bg-blue-600 shadow-lg shadow-blue-500/30 transition-all">
                <ChevronRight className="w-6 h-6"/>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Team Members */}
            {[
              { name: "Dr. Sarah Johnson", role: "Chief Cardiologist", img: DOC_1 },
              { name: "Dr. Mark Davis", role: "Senior Pediatrician", img: DOC_2 },
              { name: "Dr. Emily Chen", role: "Dermatology Lead", img: DOC_3 },
              { name: "Dr. James Wilson", role: "Orthopedic Surgeon", img: DOC_4 },
            ].map((doctor, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative h-96 w-full mb-5 rounded-[2rem] overflow-hidden shadow-md">
                   <Image 
                     src={doctor.img} 
                     alt={doctor.name} 
                     fill 
                     className="object-cover transition-transform duration-700 group-hover:scale-110" 
                     sizes="(max-width: 768px) 100vw, 25vw"
                   />
                   {/* Gradient overlay on hover */}
                   <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <p className="text-white text-sm font-medium flex items-center gap-2">
                        View Profile <ArrowRight className="w-4 h-4"/>
                      </p>
                   </div>
                </div>
                <h4 className="text-xl font-bold text-slate-900 group-hover:text-clinic-primary transition-colors">{doctor.name}</h4>
                <p className="text-slate-500 font-medium">{doctor.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

       {/* ================= Why Choose Us Section ================= */}
      <section className="bg-slate-50 py-24 relative overflow-hidden">
        {/* Background decorative blob */}
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-blue-100 rounded-full blur-[100px] opacity-60 pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Column */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-clinic-primary text-sm font-bold mb-6">
                <Star className="w-4 h-4 fill-current" /> Why Choose Us
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-10 leading-tight">
                Why Pick Us For <br />
                <span className="text-clinic-primary">Your Health Care</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Dark Card - More Experience */}
                <div className="bg-clinic-dark text-white p-8 rounded-3xl shadow-xl hover:-translate-y-1 transition-transform duration-300 border border-slate-800">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                    <ShieldCheck className="w-6 h-6 text-clinic-accent"/>
                  </div>
                  <h4 className="text-xl font-bold mb-3">More Experience</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">Top-tier specialists with over 20 years of combined hands-on experience.</p>
                </div>

                 {/* Light Card - Seamless Care */}
                <div className="bg-white text-slate-800 p-8 rounded-3xl shadow-soft hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100">
                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                    <Activity className="w-6 h-6 text-clinic-primary"/>
                  </div>
                  <h4 className="text-xl font-bold mb-3">Seamless Care</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">Integrated digital health records ensuring your history travels with you.</p>
                </div>

                 {/* Light Card - The Right Answers */}
                 <div className="bg-white text-slate-800 p-8 rounded-3xl shadow-soft hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100">
                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-6 h-6 text-clinic-primary"/>
                  </div>
                  <h4 className="text-xl font-bold mb-3">The Right Answers</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">Evidence-based diagnostics to get to the root cause, not just symptoms.</p>
                </div>

                 {/* Dark Card - 24/7 Support */}
                 <div className="bg-clinic-dark text-white p-8 rounded-3xl shadow-xl hover:-translate-y-1 transition-transform duration-300 border border-slate-800">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                    <Clock className="w-6 h-6 text-clinic-accent"/>
                  </div>
                  <h4 className="text-xl font-bold mb-3">24/7 Support</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">Round-the-clock nursing support for critical post-op care queries.</p>
                </div>
              </div>
            </div>

            {/* Right Column - Image */}
            <div className="relative h-[650px] w-full rounded-[3rem] overflow-hidden shadow-2xl group">
               <Image 
                 src={WHY_US_DOC} 
                 alt="Smiling Doctor" 
                 fill 
                 className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                 sizes="(max-width: 1024px) 100vw, 50vw"
               />
               {/* Badge */}
               <div className="absolute bottom-0 left-0 bg-clinic-dark/95 backdrop-blur-sm text-white p-10 rounded-tr-[3rem] min-w-[220px] flex flex-col justify-center items-center text-center border-t border-r border-white/10">
                 <span className="text-6xl font-bold block bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400">25+</span>
                 <span className="text-lg text-clinic-accent font-medium tracking-wide uppercase mt-2">Years Service</span>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= Vision Section ================= */}
      <section className="container mx-auto px-6 py-24">
         <div className="bg-gradient-to-br from-blue-50 to-white rounded-[2.5rem] p-8 md:p-16 shadow-soft border border-slate-100 flex flex-col md:flex-row-reverse items-center gap-12">
          <div className="md:w-1/3 text-right">
            <h3 className="text-5xl font-bold text-slate-900 leading-none">
              Our<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-clinic-primary to-blue-600">Vision</span>
            </h3>
            <div className="h-1 w-20 bg-clinic-primary mt-6 rounded-full ml-auto"></div>
          </div>
          <div className="md:w-2/3 border-r-0 md:border-r border-slate-200 md:pr-12">
            <p className="text-slate-600 text-lg leading-relaxed text-right">
              To redefine the healthcare experience by creating a clinic that feels less like a hospital and more like a sanctuary. 
              We envision a future where preventative care is prioritized, ensuring a healthier, happier community for generations to come.
            </p>
          </div>
        </div>
      </section>

      {/* ================= Gallery Section ================= */}
      <section className="container mx-auto px-6 py-10 mb-20">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900">
            Our <span className="text-clinic-primary">Gallery</span>
          </h2>
          <div className="flex gap-3">
            <button className="p-3 rounded-full border border-slate-200 text-slate-400 hover:bg-slate-50 transition-colors">
                <ChevronLeft className="w-5 h-5"/>
            </button>
            <button className="p-3 rounded-full bg-clinic-primary text-white hover:bg-blue-600 shadow-lg shadow-blue-500/30 transition-all">
                <ChevronRight className="w-5 h-5"/>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {[DOC_1, DOC_2, DOC_3].map((imgUrl, index) => (
             <div key={index} className="relative h-80 w-full rounded-3xl overflow-hidden group cursor-pointer shadow-lg">
                <Image src={imgUrl} alt={`Gallery Image ${index + 1}`} fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="(max-width: 768px) 100vw, 33vw"/>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                        <ArrowRight className="w-5 h-5 text-white" />
                    </div>
                </div>
             </div>
           ))}
        </div>
      </section>

    </main>
  );
}