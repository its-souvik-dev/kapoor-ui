"use client";
import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Status() {
  const [show, setShow] = useState(false);

  const stats = [
    { id: 1, value: "29", label: "States", sub: "Nationwide Presence" },
    { id: 2, value: "95%", label: "Customer Retention", sub: "High repeat business and loyalty" },
    { id: 3, value: "98.8%", label: "On-Time Deliveries", sub: "Consistent delivery performance" },
    { id: 4, value: "70+", label: "Years", sub: "Industry Leadership" },
    { id: 5, value: "2.1k+", label: "Trucks", sub: "Self-Owned Fleet" },
    { id: 6, value: "2.5k+", label: "Drivers", sub: "Skilled Workforce" }
  ];

  // ✔ FIXED easing — no strings allowed in FM11
  const easing = [0.25, 0.1, 0.25, 1]; // easeOut curve

  const leftVariant = {
    hidden: { x: -80, opacity: 0 },
    show: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.7,
        ease: easing,
      },
    },
  };

  const rightVariant = {
    hidden: { x: 80, opacity: 0 },
    show: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.7,
        ease: easing,
        delay: 0.15,
      },
    },
  };

  return (
    <section
      className="w-screen py-20 mx-auto min-h-[500px] bg-white rounded-xl shadow relative overflow-hidden"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      {/* DEFAULT WHITE SCREEN */}
      {!show && <div className="absolute inset-0 bg-white"></div>}

      <AnimatePresence>
        {show && (
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center px-6"
            initial="hidden"
            animate="show"
            exit="hidden"
          >
            {/* LEFT IMAGE */}
            <motion.div variants={leftVariant} className="flex justify-center">
              <Image
                src="/image/home_animation_s4.webp"
                alt="Logistics"
                width={700}
                height={500}
                className="object-contain"
              />
            </motion.div>

            {/* RIGHT STATS */}
            <motion.div variants={rightVariant} className="grid grid-cols-2 gap-10 text-black">
              {stats.map((item) => (
                <div key={item.id} className="p-4">
                  <h2 className="text-5xl font-extrabold">{item.value}</h2>
                  <p className="text-orange-500 font-semibold">{item.label}</p>
                  <p className="text-gray-600">{item.sub}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
