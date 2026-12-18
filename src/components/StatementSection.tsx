"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { STATEMENT_IMAGE } from "@/data/site";
import { Reveal } from "./MotionPrimitives";

export function StatementSection() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={ref}
      className="relative min-h-[72vh] w-full overflow-hidden bg-navy flex items-center justify-center py-28 sm:py-36"
    >
      {/* Subtle Parallax Background Photograph */}
      <motion.div
        style={{ y }}
        className="absolute -inset-y-16 inset-x-0 will-change-transform"
      >
        <Image
          src={STATEMENT_IMAGE.src}
          alt={STATEMENT_IMAGE.alt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Deep Midnight Navy Atmospheric Tint */}
      <div
        className="absolute inset-0 bg-navy-deep/74"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-transparent to-navy-deep/75"
        aria-hidden="true"
      />

      {/* Copper Architectural Top & Bottom Framing Hairlines */}
      <div
        className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-copper/55 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-copper/55 to-transparent"
        aria-hidden="true"
      />

      {/* Centered Editorial Typography */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 sm:px-10 text-center">
        <Reveal>
          <span className="inline-flex items-center gap-3 font-heading text-[11px] uppercase tracking-[0.3em] text-copper-light">
            <span className="w-8 h-px bg-copper" aria-hidden="true" />
            Architectural Direction
            <span className="w-8 h-px bg-copper" aria-hidden="true" />
          </span>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="mt-7 font-serif text-[clamp(2.4rem,5.4vw,4.8rem)] leading-[1.04] tracking-[-0.02em] text-mist font-normal">
            Your Vision Deserves{" "}
            <span className="italic text-copper-light">
              Exceptional Design.
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-7 mx-auto max-w-xl text-base sm:text-[17px] leading-relaxed text-mist/80 font-light">
            From thoughtful planning to refined details, every space deserves a distinctive identity.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-11">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3.5 bg-copper hover:bg-copper-light text-mist-light px-9 py-4.5 text-[11px] sm:text-xs font-heading font-semibold uppercase tracking-[0.24em] transition-all duration-300 shadow-[0_14px_40px_rgba(184,115,78,0.3)]"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
