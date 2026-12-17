
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    number: "01",
    title: "General Contracting",
    description:
      "Construction coordination and project execution, from initial planning through completion.",
    image: "/images/1.jpg",
  },
  {
    number: "02",
    title: "Commercial Construction",
    description:
      "Building solutions designed around the functional and practical needs of commercial spaces.",
    image: "/images/2.jpg",
  },
  {
    number: "03",
    title: "Industrial Construction",
    description:
      "Construction solutions for industrial facilities and purpose-built working environments.",
    image: "/images/3.jpg",
  },
  {
    number: "04",
    title: "Renovation & Remodeling",
    description:
      "Improving existing spaces through considered upgrades and construction work.",
    image: "/images/4.jpg",
  },
];

export default function Services() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="bg-[#1C1C1C] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#FF6B00]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/50">
                What We Do
              </span>
            </div>

            <h2 className="max-w-3xl text-4xl font-black  leading-[1.05] tracking-[-0.045em] text-white md:text-6xl">
              Construction
              <span className="text-[#FF6B00]"> without</span>
              <br />
              compromise.
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="max-w-[380px] text-sm leading-7 text-white/55"
          >
            Explore the construction services we are proposing for
            Industrial Builders Inc. Each category can be tailored to
            the company's confirmed capabilities.
          </motion.p>
        </div>

        {/* Service cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.article
              key={service.number}
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 35,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: reduceMotion ? 0 : index * 0.1,
              }}
              className="group relative overflow-hidden bg-[#292929]"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 transition-colors duration-500 group-hover:bg-black/45" />

                <span className="absolute left-5 top-5 text-xs font-bold tracking-widest text-white">
                  / {service.number}
                </span>

                <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center bg-[#FF6B00] text-white transition-all duration-300 group-hover:bg-white group-hover:text-[#1C1C1C]">
                  <ArrowUpRight size={19} />
                </span>
              </div>

              {/* Content */}
              <div className="min-h-[210px] p-6 md:p-7">
                <h3 className="text-lg font-extrabold uppercase leading-snug text-white">
                  {service.title}
                </h3>

                <p className="mt-4 text-xs leading-7 text-white/50">
                  {service.description}
                </p>

                <div className="mt-6 h-[2px] w-8 bg-[#FF6B00] transition-all duration-300 group-hover:w-16" />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col justify-between gap-6 border-t border-white/10 pt-9 sm:flex-row sm:items-center">
          <p className="text-sm text-white/60">
            Have a project that needs the right team?
          </p>

          <Link
            href="#contact"
            className="group inline-flex items-center gap-4 text-xs font-bold uppercase tracking-[0.15em] text-white transition-colors hover:text-[#FF6B00]"
          >
            Discuss Your Project
            <span className="flex h-10 w-10 items-center justify-center bg-[#FF6B00] text-white transition-colors group-hover:bg-white group-hover:text-[#1C1C1C]">
              <ArrowUpRight size={18} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
