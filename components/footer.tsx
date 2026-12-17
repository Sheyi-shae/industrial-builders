
"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  ArrowUp,
  Mail,
  Phone,
  MoveUpRight,
} from "lucide-react";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const contactDetails = [
  {
    label: "Email Address",
    value: "onkengsawdy174@hotmail.com",
    href: "mailto:onkengsawdy174@hotmail.com",
    icon: Mail,
  },
  {
    label: "Phone Number",
    value: "+1 (208) 249-6082",
    href: "tel:+18082496082",
    icon: Phone,
  },
];

export default function Footer() {
 

  return (
    <footer className="relative overflow-hidden bg-[#1C1C1C] text-white">

      {/* Main footer */}
      <div className="mx-auto max-w-[1440px] px-6 pt-20 md:px-10 md:pt-24 lg:px-16">

        <div className="grid gap-14 border-b border-white/10 pb-16 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr] lg:gap-20">

          {/* Brand column */}
          <div>
            <Link
              href="#home"
              className="inline-flex items-center gap-3"
            >
              <div className="flex h-12 w-12 items-center justify-center bg-[#FF6B00]">
                <span className="text-xl font-black tracking-tighter">
                  IB
                </span>
              </div>

              <div className="leading-tight">
                <span className="block text-base font-extrabold tracking-[0.13em]">
                  INDUSTRIAL
                </span>
                <span className="block text-[10px] font-semibold tracking-[0.22em] text-white/50">
                  BUILDERS INC.
                </span>
              </div>
            </Link>

            <p className="mt-7 max-w-sm text-sm leading-8 text-white/45">
              Building with purpose. Building to last. Industrial
              Builders Inc. is ready to hear about your next
              construction project.
            </p>

            <Link
              href="#contact"
              className="group mt-8 inline-flex items-center gap-4 bg-[#FF6B00] px-6 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:bg-white hover:text-[#1C1C1C]"
            >
              Let's Talk

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          {/* Navigation column */}
          <div>
            <h3 className="mb-8 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
              <span className="h-[2px] w-5 bg-[#FF6B00]" />
              Explore
            </h3>

            <ul className="space-y-5">
              {navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-3 text-sm font-medium text-white/70 transition-colors duration-300 hover:text-white"
                  >
                    <span className="h-[2px] w-0 bg-[#FF6B00] transition-all duration-300 group-hover:w-4" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h3 className="mb-8 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
              <span className="h-[2px] w-5 bg-[#FF6B00]" />
              Contact Information
            </h3>

            <div className="space-y-8">
              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="group flex items-start gap-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-white/[0.06] text-[#FF6B00] transition-colors duration-300 group-hover:bg-[#FF6B00] group-hover:text-white">
                      <Icon size={19} />
                    </div>

                    <div className="min-w-0">
                      <span className="block text-[9px] font-bold uppercase tracking-[0.17em] text-white/35">
                        {item.label}
                      </span>

                      <span className="mt-2 block break-all text-sm text-white/75 transition-colors duration-300 group-hover:text-[#FF6B00]">
                        {item.value}
                      </span>
                    </div>

                    <MoveUpRight
                      size={15}
                      className="mt-1 shrink-0 text-white/30 transition-colors group-hover:text-[#FF6B00]"
                    />
                  </a>
                );
              })}
            </div>

          </div>
        </div>

       

        {/* Bottom footer bar */}
        <div className="flex flex-col gap-6 border-t border-white/10 py-7 md:flex-row md:items-center md:justify-between">

          <p className="text-[10px] tracking-wide text-white/40">
            © 2026 Industrial Builders Inc. All rights reserved.
          </p>

          <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-white/40">
            Owned & Managed by Dave C Erlebach
          </p>

          <Link
            href="#home"
            aria-label="Back to top"
            className="group flex h-10 w-10 items-center justify-center border border-white/15 text-white transition-all duration-300 hover:border-[#FF6B00] hover:bg-[#FF6B00]"
          >
            <ArrowUp
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>
    </footer>
  );
}
