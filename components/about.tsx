
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MoveUpRight } from "lucide-react";

export default function About() {
  const reduceMotion = useReducedMotion();

  const reveal = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.75, ease: "easeOut" as const },
    },
  };

  return (
    <section
      id="about"
      className="overflow-hidden bg-white py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        {/* Section heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={reveal}
          className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#FF6B00]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#777]">
                Who We Are
              </span>
            </div>

            <h2 className="max-w-3xl text-4xl font-black leading-[1.05] tracking-[-0.045em] text-[#1C1C1C] md:text-6xl lg:text-7xl">
              Built on a foundation
              <span className="text-[#FF6B00]"> of purpose.</span>
            </h2>
          </div>

          {/* <p className="max-w-[350px] text-sm leading-7 text-[#666]">
            Introducing Industrial Builders Inc. and the people behind
            the company.
          </p> */}
        </motion.div>

        {/* Main content */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: reduceMotion ? 0 : -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9 }}
            className="relative"
          >
            <div className="relative aspect-[4/4.5] overflow-hidden bg-[#D3D3D3] md:aspect-[4/3.8]">
              <Image
                src="/images/about-us.jpg"
                alt="Industrial construction and building work"
                fill
                priority={false}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-1000 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-5 -right-5 -z-0 h-32 w-32 border-b-[8px] border-r-[8px] border-[#FF6B00] md:-bottom-7 md:-right-7 md:h-44 md:w-44" />

            <div className="absolute bottom-6 left-6 z-10">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                INDUSTRIAL BUILDERS INC.
              </span>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.15 },
              },
            }}
            className="relative z-10"
          >
            <motion.span
              variants={reveal}
              className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF6B00]"
            >
              A Commitment to Building
            </motion.span>

            <motion.h3
              variants={reveal}
              className="mt-5 text-3xl font-extrabold uppercase leading-tight tracking-[-0.035em] text-[#1C1C1C] md:text-4xl"
            >
              Strong structures.
              <br />
              Thoughtful execution.
              <br />
              Lasting value.
            </motion.h3>

            <motion.p
              variants={reveal}
              className="mt-7 text-sm leading-8 text-[#666] md:text-base"
            >
              At Industrial Builders Inc., we believe every successful
              construction project starts with a clear vision and a
              commitment to getting the details right.
            </motion.p>

            <motion.p
              variants={reveal}
              className="mt-4 text-sm leading-8 text-[#666] md:text-base"
            >
              Our focus is on delivering construction solutions with
              careful planning, dependable communication and attention
              to quality throughout the building process.
            </motion.p>

            {/* Owner */}
            <motion.div
              variants={reveal}
              className="mt-10 flex items-center gap-4 border-t border-[#D3D3D3] pt-7"
            >
              <div className="flex h-14 w-14 items-center justify-center bg-[#1C1C1C] text-xl font-black text-[#FF6B00]">
                DE
              </div>

              <div>
                <p className="text-base font-bold text-[#1C1C1C]">
                  Dave C Erlebach
                </p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#777]">
                  Owner · Industrial Builders Inc.
                </p>
              </div>
            </motion.div>

            <motion.div variants={reveal} className="mt-9">
              <Link
                href="#services"
                className="group inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.15em] text-[#1C1C1C]"
              >
                Explore What We Do
                <span className="flex h-9 w-9 items-center justify-center bg-[#FF6B00] text-white transition-all group-hover:bg-[#1C1C1C]">
                  <ArrowUpRight size={17} />
                </span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
