
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MoveUpRight,
} from "lucide-react";

const contactDetails = [
  {
    icon: Mail,
    label: "Email Address",
    value: "onkengsawdy174@hotmail.com",
    href: "mailto:onkengsawdy174@hotmail.com",
  },
  {
    icon: Phone,
    label: "Phone Number",
    value: "+1 (208) 249-6082",
    href: "tel:+18082496082",
  },
];

export default function Contact() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-white py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">

        {/* Contact heading */}
       

        {/* Main contact panel */}
        <div className="relative overflow-hidden bg-[#1C1C1C]">

          {/* Decorative background */}
          <div className="pointer-events-none absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full border border-white/[0.07] md:h-[600px] md:w-[600px]" />

          <div className="pointer-events-none absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-white/[0.07] md:h-[470px] md:w-[470px]" />

          <div className="relative grid gap-14 p-8 md:p-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:p-20">

            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, x: reduceMotion ? 0 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex flex-col justify-center"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
                Industrial Builders Inc.
              </span>

              <h3 className="mt-7 text-5xl font-black  leading-[0.95] tracking-[-0.05em] text-white md:text-6xl lg:text-[76px]">
                Your next
                <br />
                project
                <br />
                <span className="text-[#FF6B00]">starts here.</span>
              </h3>

              <p className="mt-8 max-w-md text-sm leading-8 text-white/55 md:text-base">
                Have a construction project in mind? Get in touch
                with our team and let's start a conversation about
                bringing your vision to life.
              </p>

              <a
                href="mailto:onkengsawdy174@hotmail.com?subject=Construction%20Project%20Inquiry"
                className="group mt-10 inline-flex w-fit items-center gap-5 bg-[#FF6B00] px-7 py-5 text-[10px] font-bold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:bg-white hover:text-[#1C1C1C]"
              >
                Send Us an Inquiry

                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </motion.div>

            {/* Right contact details */}
            <motion.div
              initial={{ opacity: 0, x: reduceMotion ? 0 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="flex flex-col justify-center"
            >
              <div className="mb-8">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                  Contact Information
                </span>

                <p className="mt-4 text-sm leading-7 text-white/55">
                  Reach out directly using the contact details below.
                  We look forward to hearing about your project.
                </p>
              </div>

              <div className="border-t border-white/15">
                {contactDetails.map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      className="group flex items-center gap-5 border-b border-white/15 py-7"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-white/10 text-[#FF6B00] transition-colors duration-300 group-hover:bg-[#FF6B00] group-hover:text-white">
                        <Icon size={20} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <span className="block text-[9px] font-bold uppercase tracking-[0.18em] text-white/40">
                          {item.label}
                        </span>

                        <span className="mt-2 block break-all text-sm font-semibold text-white transition-colors duration-300 group-hover:text-[#FF6B00] md:text-base">
                          {item.value}
                        </span>
                      </div>

                      <MoveUpRight
                        size={17}
                        className="shrink-0 text-white/40 transition-colors group-hover:text-[#FF6B00]"
                      />
                    </a>
                  );
                })}
              </div>

              {/* Owner information */}
              <div className="mt-9 flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center bg-[#FF6B00] text-sm font-black text-white">
                  DE
                </div>

                <div>
                  <p className="text-sm font-bold text-white">
                    Dave C Erlebach
                  </p>
                  <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/40">
                    Owner · Industrial Builders Inc.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom accent */}
          <div className="h-[5px] w-full bg-[#FF6B00]" />
        </div>

        {/* Bottom statement */}
        <div className="mt-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#777]">
            Industrial Builders Inc.
          </p>

          <Link
            href="#home"
            className="group inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#1C1C1C] transition-colors hover:text-[#FF6B00]"
          >
            Back to top
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
