"use client";

import React from "react";
import { motion } from "framer-motion";

export const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 28,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.85, delay, ease: ARCHITECTURAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function ImageReveal({
  children,
  className = "",
  delay = 0,
}: ImageRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.04 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.05, delay, ease: ARCHITECTURAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionEyebrowProps {
  children: React.ReactNode;
  theme?: "light" | "dark";
  className?: string;
}

export function SectionEyebrow({
  children,
  theme = "light",
  className = "",
}: SectionEyebrowProps) {
  return (
    <div className={`inline-flex items-center gap-3.5 ${className}`}>
      <span className="block h-px w-10 bg-copper" aria-hidden="true" />
      <span
        className={`font-heading text-[11px] uppercase tracking-[0.26em] font-medium ${
          theme === "dark" ? "text-copper-light" : "text-copper-dark"
        }`}
      >
        {children}
      </span>
    </div>
  );
}
