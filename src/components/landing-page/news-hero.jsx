"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, Clock } from "lucide-react";

export default function NewsHero() {
  const articles = [
    {
      title: "The Importance of Regular Health Check - Ups",
      desc: "Lorem ipsum dolor sit amet consectetur. Imperdiet cursus neque massa pharetra eu.",
      date: "November 05, 2025",
      time: "5 min read",
      img: "https://images.unsplash.com/photo-1587502536263-3a5a6cd08d8f?auto=format&fit=crop&w=400&q=80",
    },
    {
      title: "The Importance of Regular Health Check - Ups",
      desc: "Lorem ipsum dolor sit amet consectetur. Imperdiet cursus neque massa pharetra eu.",
      date: "November 05, 2025",
      time: "5 min read",
      img: "https://images.unsplash.com/photo-1580281657521-1e3d89a250d6?auto=format&fit=crop&w=400&q=80",
    },
    {
      title: "The Importance of Regular Health Check - Ups",
      desc: "Lorem ipsum dolor sit amet consectetur. Imperdiet cursus neque massa pharetra eu.",
      date: "November 05, 2025",
      time: "5 min read",
      img: "https://images.unsplash.com/photo-1580281657514-b2f85728d0c4?auto=format&fit=crop&w=400&q=80",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 lg:px-6 py-16 space-y-10">

      {/* Label */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="flex justify-center"
      >
        <span className="bg-[#127BD0] text-white rounded-full text-sm px-4 py-1 shadow-md">
           Our latest News
        </span>
      </motion.div>

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl  text-center leading-snug"
      >
        Your Guide to <span className="text-blue-600">Better Health</span><br />
        and <span className="text-blue-600">Wellness</span>
      </motion.h2>

      {/* Sub text */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        viewport={{ once: true }}
        className="text-center max-w-3xl mx-auto text-gray-600 text-sm md:text-[16px]"
      >
        Lorem ipsum dolor sit amet consectetur. Imperdiet cursus neque massa pharetra eu.
        Blandit senectus nec odio eget et. Sollicitudin urna consectetur lobortis habitant.
      </motion.p>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-10">

        {/* Featured Article */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="lg:col-span-2 space-y-3"
        >
          <div className="rounded-xl overflow-hidden border-4 border-blue-300 shadow-md">
            <Image
              src="/images/doctor-main.jpg"
              width={1000}
              height={500}
              alt="Doctor"
              className="w-full object-cover"
            />
          </div>

          <h3 className="font-bold text-xl text-gray-900">
            The Importance of Regular Health Check - Ups
          </h3>

          <p className="text-gray-600 text-sm">
            Lorem ipsum dolor sit amet consectetur. Imperdiet cursus neque massa pharetra eu.
            Blandit senectus nec odio eget et. Sollicitudin urna consectetur lobortis habitant.
          </p>

          <div className="flex items-center gap-6 text-gray-500 text-sm">
            <div className="flex items-center gap-2">
              <Calendar size={16} /> November 05, 2025
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} /> 5 min read
            </div>
          </div>
        </motion.div>

        {/* Side Articles */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.15 }}
          className="flex flex-col gap-6"
        >
          {articles.map((item, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, x: 40 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
              }}
              className="grid grid-cols-3 gap-3"
            >
              {/* Img */}
              <div className="rounded-lg overflow-hidden">
                <Image
                  src={item.img}
                  width={200}
                  height={140}
                  alt="Article"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Text */}
              <div className="col-span-2 space-y-1">
                <h4 className="text-[15px] font-semibold text-gray-900 leading-tight">
                  {item.title}
                </h4>
                <p className="text-[13px] text-gray-600 line-clamp-2">
                  {item.desc}{" "}
                  <span className="text-blue-600 cursor-pointer">
                    Read More...
                  </span>
                </p>

                <div className="flex items-center gap-4 text-gray-500 text-xs pt-1">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} /> {item.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} /> {item.time}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
