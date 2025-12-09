"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

export default function TestimonialsShowcase() {
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);
  const [testimonials, setTestimonials] = useState([]);

  // Fetch random profiles from API
  useEffect(() => {
    async function loadData() {
      const res = await fetch("https://randomuser.me/api/?results=7");
      const data = await res.json();

      const formatted = data.results.map((u) => ({
        message:
          "Amazing experience with friendly doctors & advanced medical care. Highly recommended!",
        name: `${u.name.first} ${u.name.last}`,
        location: u.location.city,
        image: u.picture.large,
      }));

      setTestimonials(formatted);
    }

    loadData();
  }, []);

  // GSAP animation after data loaded
  useEffect(() => {
    if (testimonials.length < 1) return;

    const row1 = row1Ref.current;
    const row2 = row2Ref.current;

    const width1 = row1.scrollWidth / 2;
    const width2 = row2.scrollWidth / 2;

    let ctx = gsap.context(() => {
      gsap.fromTo(row1, { x: 0 }, { x: -width1, duration: 35, ease: "linear", repeat: -1 });
      gsap.fromTo(row2, { x: -width2 }, { x: 0, duration: 35, ease: "linear", repeat: -1 });
    });

    return () => ctx.revert();
  }, [testimonials]);

  return (
    <section className="bg-white py-24 overflow-hidden">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-10 px-4">
        <h2 className="text-[42px] font-bold leading-tight">
          What Our Patients Are Saying
        </h2>
        <p className="mt-4 text-gray-600 text-lg">
          We truly care about your health and comfort. Here’s what our patients say about us.
        </p>
      </div>

      {testimonials.length > 0 && (
        <>
          {/* Row 1 */}
          <div className="overflow-hidden w-full mb-10">
            <div ref={row1Ref} className="flex gap-8 w-max">
              {[...testimonials, ...testimonials].map((t, i) => (
                <Card key={`1-${i}`} t={t} />
              ))}
            </div>
          </div>

          {/* Row 2 */}
          <div className="overflow-hidden w-full">
            <div ref={row2Ref} className="flex gap-8 w-max">
              {[...testimonials, ...testimonials].map((t, i) => (
                <Card key={`2-${i}`} t={t} />
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
}

const Card = ({ t }) => (
  <div className="bg-[#EEF7FF] w-[320px] md:w-[360px] rounded-xl p-6 border border-[#DDEBFF] shadow-sm">
    <p className="text-gray-700 text-[15px] leading-relaxed min-h-[120px]">
      “{t.message}”
    </p>
    <div className="flex items-center gap-4 mt-6">
      <Image
        src={t.image}
        alt="User"
        width={52}
        height={52}
        className="rounded-full"
      />
      <div className="text-sm">
        <p className="font-bold">{t.name}</p>
        <p className="text-gray-500 text-xs">{t.location}</p>
      </div>
    </div>
  </div>
);
