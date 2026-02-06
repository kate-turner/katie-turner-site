"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-neutral-950 text-white">
      {/* Background Gradient Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-20%] h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute right-[10%] bottom-[-20%] h-[500px] w-[500px] rounded-full bg-emerald-500/20 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-6 pt-32 pb-2.5 lg:pt-40 lg:pb-[10px]">
        <div className="max-w-3xl">

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl"
          >
            Digital Systems & Spatial Experiences
            <span className="block bg-gradient-to-r from-indigo-400 to-emerald-400 bg-clip-text text-transparent">
              Designed To Help Businesses Grow
            </span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 max-w-xl text-lg text-neutral-300"
          >
            I design and build websites, custom software, growth automation,
            and interactive mapping tools that connect data, location, and
            customer experience.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#contact"
              className="rounded-2xl bg-white px-6 py-3 font-medium text-black transition hover:bg-neutral-200"
            >
              Start a Project
            </a>

            <a
              href="#services"
              className="rounded-2xl border border-white/20 px-6 py-3 font-medium text-white transition hover:border-white/40 hover:bg-white/5"
            >
              View Services
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}