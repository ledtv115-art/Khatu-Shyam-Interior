"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE, getWhatsAppUrl } from "@/data/site";
import { KSIMonogram } from "./KSIMonogram";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { ARCHITECTURAL_EASE } from "./MotionPrimitives";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-navy/95 backdrop-blur-md border-b border-copper/30 py-3.5 shadow-[0_12px_40px_rgba(16,29,43,0.35)]"
            : "bg-gradient-to-b from-navy-deep/85 via-navy-deep/35 to-transparent py-6 border-b border-mist/10"
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 flex items-center justify-between gap-6">
          {/* Brand Monogram & Wordmark */}
          <a
            href="#home"
            className="group flex items-center gap-3.5 shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-copper"
            aria-label={`${SITE.name} Home`}
          >
            <KSIMonogram
              size={scrolled ? 40 : 46}
              className="transition-all duration-500 group-hover:scale-[1.03]"
            />
            <div className="flex flex-col leading-none">
              <span className="font-heading text-[13px] sm:text-[14px] font-semibold tracking-[0.2em] text-mist uppercase">
                Khatu Shyam
              </span>
              <span className="font-heading text-[10px] tracking-[0.38em] text-copper-light uppercase mt-1">
                Interior
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8 xl:gap-10"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative font-heading text-[11px] uppercase tracking-[0.2em] text-mist/85 hover:text-mist transition-colors duration-300 py-1 group"
              >
                {link.label}
                <span className="absolute left-0 bottom-0 h-px w-0 bg-copper transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Copper WhatsApp CTA + Mobile Trigger */}
          <div className="flex items-center gap-4">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2.5 bg-copper hover:bg-copper-light text-mist-light px-5 py-2.5 text-[11px] font-heading font-medium uppercase tracking-[0.18em] transition-all duration-300 border border-copper hover:border-copper-light"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-mist/25 text-mist hover:border-copper hover:text-copper-light transition-colors"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Architectural Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
            className="fixed inset-0 z-40 lg:hidden bg-navy-deep/98 backdrop-blur-lg flex flex-col justify-between px-6 sm:px-10 pt-28 pb-12"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.05,
                    ease: ARCHITECTURAL_EASE,
                  }}
                  className="group flex items-baseline gap-4 border-b border-mist/10 pb-4"
                >
                  <span className="font-heading text-xs text-copper tracking-[0.2em]">
                    0{idx + 1}
                  </span>
                  <span className="font-serif text-3xl sm:text-4xl text-mist group-hover:text-copper-light transition-colors">
                    {link.label}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-5 pt-8">
              <p className="text-xs font-heading uppercase tracking-[0.22em] text-stone">
                {SITE.tagline}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2.5 bg-copper hover:bg-copper-light text-mist-light px-6 py-3.5 text-xs font-heading font-medium uppercase tracking-[0.2em] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  WhatsApp Enquiry
                </a>
                <a
                  href={SITE.phoneHref}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2.5 border border-mist/30 text-mist hover:border-copper px-6 py-3.5 text-xs font-heading uppercase tracking-[0.2em] transition-colors"
                >
                  {SITE.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
