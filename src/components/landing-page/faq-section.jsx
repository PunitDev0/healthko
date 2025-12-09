"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqItems = [
    {
        question: "What is finance analytics and how can it help my business?",
        answer:
            "Finance analytics helps you understand your financial data better, so you can make smarter decisions, spot trends, and improve your business strategy.",
    },
    {
        question: "How do I start using your finance analytics platform?",
        answer:
            "You can start by signing up for a free trial and exploring our dashboard features. Our support team will help you get onboard.",
    },
    {
        question: "How do I start using your finance analytics platform?",
        answer:
            "You can start by signing up for a free trial and exploring our dashboard features. Our support team will help you get onboard.",
    },
    {
        question: "How do I start using your finance analytics platform?",
        answer:
            "You can start by signing up for a free trial and exploring our dashboard features. Our support team will help you get onboard.",
    },
];

export default function FaqSection() {
    const [openIndex, setOpenIndex] = useState(0);

    const toggle = (i) =>
        setOpenIndex(openIndex === i ? null : i);

    return (
        <section className="py-20 px-6  bg-gray-50   text-black">
            <div className=" max-w-7xl mx-auto flex justify-between sm:flex-row flex-col  gap-10 lg:px-24">
                <div className="w-full flex flex-col justify-between">
                    {/* Badge */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-xs mb-3 text-blue-600 font-semibold"
                        >
                            🔍 Data based. SaaS analytics
                        </motion.div>

                        {/* Title */}
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-4xl md:text-6xl "
                        >
                            Frequently asked <br /> questions
                        </motion.h2>
                    </div>

                    {/* Email support box */}
                    <motion.div
                        initial={{ x: -50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="bg-blue-100 p-10 rounded-xl shadow-md relative"
                    >
                        <h3 className="text-2xl font-semibold mb-3">
                            Still have a questions?
                        </h3>
                        <p className="text-sm text-gray-600 mb-6">
                            Can't find the answer to your question? Send us an email and we'll get back to you as soon as possible!
                        </p>
                        <button className="bg-blue-400 text-white px-6 py-3 rounded-sm  hover:bg-blue-300 transition-all w-fit">
                            Send email
                        </button>
                    </motion.div>
                </div>



                <div className="mt-16 w-full  gap-12">


                    {/* FAQ List */}
                    <div className="space-y-4">
                        {faqItems.map((faq, i) => (
                            <div key={i} className="bg-[#F3F4F6] p-10 rounded-xl shadow p-4 cursor-pointer">
                                <div
                                    onClick={() => toggle(i)}
                                    className="flex justify-between h-full items-center"
                                >
                                    <p className="font-semibold">{faq.question}</p>
                                    <ChevronDown
                                        className={`w-5 h-5 text-gray-700 transition-transform ${openIndex === i ? "rotate-180" : ""
                                            }`}
                                    />
                                </div>

                                {/* Answer Content */}
                                <AnimatePresence>
                                    {openIndex === i && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.4 }}
                                            className="overflow-hidden text-gray-600 mt-2"
                                        >
                                            {faq.answer}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
