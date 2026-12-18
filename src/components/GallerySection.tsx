"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/site";
import { ARCHITECTURAL_EASE, Reveal, SectionEyebrow } from "./MotionPrimitives";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const showPrev = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  };

  const showNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    if (activeIndex !== null) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="relative bg-mist text-charcoal py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div>
            <Reveal>
              <SectionEyebrow theme="light">Visual Gallery</SectionEyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 font-heading text-[clamp(2.2rem,4.2vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.025em] text-navy">
                Light, Marble &amp;{" "}
                <span className="font-serif italic font-normal text-copper-dark">
                  Atmosphere.
                </span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.18}>
            <p className="text-sm sm:text-[15px] text-charcoal/70 max-w-sm lg:text-right">
              An edited visual study of contemporary living rooms, timber detailing, kitchens, bedrooms, and architectural illumination.
            </p>
          </Reveal>
        </div>

        {/* Asymmetric Visual Mosaic */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 auto-rows-[260px] sm:auto-rows-[290px]">
          {GALLERY_ITEMS.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={(idx % 4) * 0.06}
              className={`relative overflow-hidden bg-navy group ${item.gridClass}`}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${item.label} in full screen`}
                className="relative block w-full h-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 66vw"
                  className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
                />

                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  aria-hidden="true"
                />

                <div className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center border border-mist/40 bg-navy-deep/55 text-mist opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
                  <Expand className="w-4 h-4" />
                </div>

                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
                  <p className="font-heading text-[10px] uppercase tracking-[0.24em] text-copper-light">
                    {item.category}
                  </p>
                  <p className="mt-1 font-serif text-xl sm:text-2xl text-mist">
                    {item.label}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 bg-navy-deep/96 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.label}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close gallery lightbox"
              className="absolute top-5 right-5 z-20 w-11 h-11 flex items-center justify-center border border-mist/25 text-mist hover:bg-copper hover:border-copper transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous image"
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 flex items-center justify-center border border-mist/25 bg-navy-deep/65 text-mist hover:bg-copper hover:border-copper transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 flex items-center justify-center border border-mist/25 bg-navy-deep/65 text-mist hover:bg-copper hover:border-copper transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy border border-mist/15">
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fill
                  sizes="95vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 text-mist px-1">
                <div>
                  <p className="font-heading text-[10px] uppercase tracking-[0.24em] text-copper-light">
                    {activeItem.category}
                  </p>
                  <p className="font-serif text-xl sm:text-2xl mt-0.5">
                    {activeItem.label}
                  </p>
                </div>
                <span className="font-heading text-xs tracking-[0.22em] text-stone">
                  0{activeIndex + 1} / 0{GALLERY_ITEMS.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
