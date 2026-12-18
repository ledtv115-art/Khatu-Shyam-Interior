"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
  getWhatsAppUrl,
} from "@/data/site";
import { ARCHITECTURAL_EASE, Reveal, SectionEyebrow } from "./MotionPrimitives";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative bg-mist text-charcoal py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Heading + Category Filter Bar */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-10 mb-14 sm:mb-16">
          <div className="max-w-2xl">
            <Reveal>
              <SectionEyebrow theme="light">Design Portfolio</SectionEyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 font-heading text-[clamp(2.2rem,4.5vw,3.85rem)] font-medium leading-[1.06] tracking-[-0.025em] text-navy">
                Spaces. Stories.{" "}
                <span className="font-serif italic font-normal text-copper-dark">
                  Signature Designs.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-4 text-xs font-heading uppercase tracking-[0.2em] text-charcoal/60">
                Curated concept &amp; visual direction showcase (replaceable demo photography)
              </p>
            </Reveal>
          </div>

          {/* Interactive Category Tabs */}
          <Reveal delay={0.22}>
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-2 sm:gap-1 border-b border-navy/15 pb-3"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isActive = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`relative px-3.5 sm:px-4 py-2 font-heading text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                      isActive
                        ? "text-navy font-semibold"
                        : "text-charcoal/60 hover:text-navy"
                    }`}
                  >
                    {category}
                    {isActive && (
                      <motion.span
                        layoutId="portfolioFilterUnderline"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-x-3.5 -bottom-[13px] h-[2px] bg-copper"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Asymmetric Masonry Portfolio Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6 auto-rows-[290px] sm:auto-rows-[320px]"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => {
              const spanClass =
                activeCategory !== "All"
                  ? "lg:col-span-6 lg:row-span-1"
                  : project.layout === "featured"
                  ? "lg:col-span-7 lg:row-span-2"
                  : project.layout === "tall"
                  ? "lg:col-span-5 lg:row-span-2"
                  : project.layout === "wide"
                  ? "lg:col-span-8 lg:row-span-1"
                  : "lg:col-span-4 lg:row-span-1";

              return (
                <motion.button
                  key={project.id}
                  layout
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.55,
                    delay: Math.min(index * 0.04, 0.2),
                    ease: ARCHITECTURAL_EASE,
                  }}
                  className={`group relative overflow-hidden bg-navy text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-copper ${spanClass}`}
                >
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 58vw"
                    className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
                  />

                  {/* Subtle dark editorial overlay */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-navy-deep/88 via-navy-deep/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500"
                    aria-hidden="true"
                  />

                  {/* Top Badges */}
                  <div className="absolute top-5 inset-x-5 flex items-center justify-between gap-3">
                    <span className="font-heading text-[10px] uppercase tracking-[0.22em] text-mist bg-navy-deep/70 backdrop-blur-xs px-3 py-1.5 border border-mist/15">
                      {project.category}
                    </span>
                    <span className="font-heading text-[9px] uppercase tracking-[0.2em] text-copper-light bg-navy-deep/75 backdrop-blur-xs px-2.5 py-1 border border-copper/40">
                      Concept Demo
                    </span>
                  </div>

                  {/* Bottom Details */}
                  <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7 flex items-end justify-between gap-4">
                    <div className="transform transition-transform duration-500 group-hover:-translate-y-1">
                      <p className="font-heading text-[10px] uppercase tracking-[0.24em] text-copper-light">
                        {project.materials}
                      </p>
                      <h3 className="mt-2 font-serif text-2xl sm:text-[28px] leading-tight text-mist">
                        {project.title}
                      </h3>
                    </div>

                    <span className="shrink-0 w-11 h-11 flex items-center justify-center border border-mist/30 text-mist bg-navy-deep/40 backdrop-blur-xs transition-all duration-300 group-hover:bg-copper group-hover:border-copper">
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Architectural Project Concept Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-navy-deep/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-navy border border-mist/15 overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center bg-navy-deep/80 border border-mist/25 text-mist hover:bg-copper hover:border-copper transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative lg:col-span-7 aspect-[4/3] lg:aspect-auto lg:min-h-[500px] bg-navy-deep">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-8 text-mist">
                <div>
                  <span className="inline-block font-heading text-[10px] uppercase tracking-[0.24em] text-copper-light border border-copper/45 px-3 py-1">
                    {selectedProject.styleLabel}
                  </span>

                  <h3 className="mt-5 font-serif text-3xl sm:text-4xl leading-tight text-mist">
                    {selectedProject.title}
                  </h3>

                  <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-mist/80">
                    {selectedProject.conceptNote}
                  </p>

                  <div className="mt-7 pt-6 border-t border-mist/15">
                    <p className="font-heading text-[10px] uppercase tracking-[0.24em] text-stone">
                      Material Direction
                    </p>
                    <p className="mt-2 font-heading text-xs sm:text-sm text-mist">
                      {selectedProject.materials}
                    </p>
                  </div>

                  <p className="mt-6 text-[11px] leading-relaxed text-stone">
                    Note: Visual shown is a replaceable design inspiration concept used to illustrate aesthetic direction and spatial styling.
                  </p>
                </div>

                <a
                  href={getWhatsAppUrl(
                    `Hello Khatu Shyam Interior, I love the "${selectedProject.title}" (${selectedProject.category}) direction and would like to discuss something similar.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-copper hover:bg-copper-light text-mist-light px-6 py-4 text-xs font-heading font-medium uppercase tracking-[0.2em] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Discuss This Style</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
