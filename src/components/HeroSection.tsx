"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { HERO_IMAGE, SITE, getWhatsAppUrl } from "@/data/site";
import { ARCHITECTURAL_EASE } from "./MotionPrimitives";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-navy-deep flex items-end lg:items-center"
    >
      {/* Parallax Cinematic Background Image */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        initial={{ scale: 1.09, opacity: 0.45 }}
        animate={{ scale: 1.02, opacity: 1 }}
        transition={{ duration: 1.5, ease: ARCHITECTURAL_EASE }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Architectural Midnight Navy Scrim for Editorial Contrast */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy-deep/92 via-navy/68 to-navy-deep/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-transparent to-navy-deep/45"
        aria-hidden="true"
      />

      {/* Subtle architectural vertical margin guide lines */}
      <div
        className="pointer-events-none hidden lg:block absolute inset-y-0 left-14 w-px bg-mist/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none hidden lg:block absolute inset-y-0 right-14 w-px bg-mist/10"
        aria-hidden="true"
      />

      {/* Asymmetric Foreground Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 w-full mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-36 pb-20 lg:pt-28 lg:pb-16"
      >
        <div className="max-w-3xl lg:ml-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: ARCHITECTURAL_EASE }}
            className="inline-flex items-center gap-3.5 mb-7"
          >
            <span className="h-px w-12 bg-copper" aria-hidden="true" />
            <span className="font-heading text-[11px] uppercase tracking-[0.28em] text-copper-light font-medium">
              Ludhiana · Architectural Interior Studio
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease: ARCHITECTURAL_EASE }}
            className="font-serif text-[clamp(3rem,7.2vw,6.4rem)] leading-[0.98] tracking-[-0.02em] text-mist font-normal"
          >
            Interiors That
            <br />
            <span className="italic text-copper-light">Make a Statement.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: ARCHITECTURAL_EASE }}
            className="mt-7 max-w-lg text-[15px] sm:text-base lg:text-[17px] leading-relaxed text-mist/85 font-light tracking-[0.01em]"
          >
            Thoughtfully designed spaces. Beautifully crafted experiences.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.62, ease: ARCHITECTURAL_EASE }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 bg-copper hover:bg-copper-light text-mist-light px-7 py-4 text-[11px] sm:text-xs font-heading font-medium uppercase tracking-[0.22em] transition-all duration-300"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-3 border border-mist/40 hover:border-copper bg-navy-deep/30 backdrop-blur-xs text-mist px-7 py-4 text-[11px] sm:text-xs font-heading font-medium uppercase tracking-[0.22em] transition-all duration-300"
            >
              <span>Let&apos;s Talk</span>
              <ArrowDownRight className="w-4 h-4 text-copper-light transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href={getWhatsAppUrl(
                "Hello Khatu Shyam Interior, I would like to discuss a new interior design project."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-2 py-2 text-[11px] font-heading uppercase tracking-[0.2em] text-mist/80 hover:text-copper-light transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-copper-light" />
              <span className="border-b border-mist/30 pb-0.5 hover:border-copper-light">
                Quick WhatsApp
              </span>
            </a>
          </motion.div>
        </div>

        {/* Bottom Architectural Meta Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-16 lg:mt-24 pt-6 border-t border-mist/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] font-heading uppercase tracking-[0.24em] text-mist/65 lg:mx-6"
        >
          <span>{SITE.tagline}</span>
          <a
            href="#about"
            className="inline-flex items-center gap-3 hover:text-copper-light transition-colors group"
          >
            <span>Scroll to Explore</span>
            <span className="block w-8 h-px bg-copper transition-all duration-300 group-hover:w-12" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
