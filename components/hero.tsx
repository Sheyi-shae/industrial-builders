
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[760px] h-[100svh] max-h-[1000px] items-center justify-center overflow-hidden bg-[#1C1C1C]"
    >
      {/* Background image */}
      <motion.div
        initial={reduceMotion ? false : { scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: "easeOut" }}
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/construction-hero.jpg')",
        }}
      />

      {/* Dark overlays */}
      <div className="absolute inset-0 bg-[#111111]/65" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1C1C1C]/45 via-transparent to-[#1C1C1C]" />

      {/* Animated orange light */}
      {!reduceMotion && (
        <motion.div
          animate={{
            opacity: [0.12, 0.23, 0.12],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6B00]/20 blur-[140px]"
        />
      )}

      {/* Decorative grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.25) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Hero content */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 pt-20 text-center md:px-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: reduceMotion ? 0 : 0.14,
                delayChildren: reduceMotion ? 0 : 0.25,
              },
            },
          }}
        >
         
          {/* Heading */}
          <motion.h2
            variants={fadeUp}
            className="text-4xl font-black capitalize leading-[0.98] tracking-[-0.045em] text-white sm:text-5xl md:text-6xl lg:text-[78px]"
          >
            Building with
            <span className="mt-2 block text-[#FF6B00]">
              Purpose.
            </span>
            Building to Last.
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-8 max-w-[590px] text-sm leading-7 text-white/75 md:text-base md:leading-8"
          >
            Strong foundations. Thoughtful execution. A commitment to
            quality in every project. Discover a better approach to
            construction with Industrial Builders Inc.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              href="#contact"
              className="group flex min-w-[190px] items-center justify-center gap-4 bg-[#FF6B00] px-7 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:bg-white hover:text-[#1C1C1C]"
            >
              Discuss Your Project
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              href="#about"
              className="flex min-w-[190px] items-center justify-center border border-white/40 px-7 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#1C1C1C]"
            >
              Discover Our Company
            </Link>
          </motion.div>
        </motion.div>
      </div>

     

      
    </section>
  );
}
