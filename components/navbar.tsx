
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen
          ? "bg-[#1C1C1C] shadow-lg shadow-black/10"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-[82px] max-w-[1440px] items-center justify-between px-6 md:px-10 lg:px-16">
        {/* Logo */}
        <Link
          href="#home"
          onClick={closeMenu}
          className="relative z-50 flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center bg-[#FF6B00]">
            <span className="text-xl font-black tracking-tighter text-white">
              IB
            </span>
          </div>

          <div className="leading-tight">
            <span className="block text-sm font-extrabold tracking-[0.13em] text-white">
              INDUSTRIAL
            </span>
            <span className="block text-[10px] font-semibold tracking-[0.22em] text-white/65">
              BUILDERS INC.
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-9 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group relative py-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/75 transition-colors hover:text-white"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#FF6B00] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <Link
          href="#contact"
          className="hidden items-center gap-3 bg-[#FF6B00] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:bg-white hover:text-[#1C1C1C] lg:flex"
        >
          Let's Talk
          <ArrowUpRight size={16} />
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="relative z-50 flex h-11 w-11 items-center justify-center text-white lg:hidden"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-x-0 top-full min-h-[calc(100dvh-82px)] bg-[#1C1C1C] px-6 pb-12 pt-8 lg:hidden"
          >
            <div className="flex flex-col">
              {navigation.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.07 }}
                >
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className="flex items-center justify-between border-b border-white/10 py-5 text-lg font-semibold text-white transition-colors hover:text-[#FF6B00]"
                  >
                    {item.label}
                    <ArrowUpRight size={19} />
                  </Link>
                </motion.div>
              ))}
            </div>

            <Link
              href="#contact"
              onClick={closeMenu}
              className="mt-10 flex items-center justify-center gap-3 bg-[#FF6B00] px-6 py-4 text-xs font-bold uppercase tracking-widest text-white"
            >
              Start a Conversation
              <ArrowUpRight size={17} />
            </Link>

            <div className="mt-12 space-y-2 text-sm text-white/50">
              <p>Have a project in mind?</p>
              <a
                href="tel:+18082496082"
                className="block font-semibold text-white"
              >
                +1 (208) 249-6082
              </a>
              <a
                href="mailto:onkengsawdy174@hotmail.com"
                className="block break-all text-white/70"
              >
                onkengsawdy174@hotmail.com
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
