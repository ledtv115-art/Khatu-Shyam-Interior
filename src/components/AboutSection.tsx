"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_IMAGE, SITE } from "@/data/site";
import { ImageReveal, Reveal, SectionEyebrow } from "./MotionPrimitives";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-mist architectural-grid-light text-charcoal py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* Left Architectural Image Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto lg:mx-0 max-w-xl">
              {/* Offset Burnt Copper Hairline Frame */}
              <div
                className="hidden sm:block absolute -top-5 -left-5 w-full h-full border border-copper/55 pointer-events-none"
                aria-hidden="true"
              />

              <ImageReveal className="relative aspect-[4/5] w-full overflow-hidden bg-navy">
                <Image
                  src={ABOUT_IMAGE.src}
                  alt={ABOUT_IMAGE.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-center transition-transform duration-1000 hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-deep/40 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </ImageReveal>

              {/* Floating Editorial Caption Plate */}
              <Reveal
                delay={0.25}
                className="sm:absolute sm:-bottom-8 sm:-right-8 bg-navy text-mist px-7 py-6 sm:max-w-[260px] border-l-2 border-copper shadow-2xl"
              >
                <p className="font-heading text-[10px] uppercase tracking-[0.26em] text-copper-light">
                  Studio Philosophy
                </p>
                <p className="font-serif italic text-xl leading-snug mt-2 text-mist">
                  &ldquo;Quiet details outlast passing trends.&rdquo;
                </p>
              </Reveal>
            </div>
          </div>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-6 lg:pl-12 xl:pl-20 mt-6 sm:mt-10 lg:mt-0">
            <Reveal>
              <SectionEyebrow theme="light">About the Studio</SectionEyebrow>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="mt-6 font-heading text-[clamp(2.15rem,4.2vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.025em] text-navy">
                Design With Purpose.{" "}
                <span className="font-serif italic font-normal text-copper-dark">
                  Create With Passion.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="mt-8 text-[15px] sm:text-base leading-[1.8] text-charcoal/80 max-w-xl">
                Based on Gill Road in Ludhiana, <strong className="font-semibold text-navy">{SITE.name}</strong> crafts refined residential and commercial interiors rooted in proportion, honest materials, and purposeful spatial flow.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <p className="mt-5 text-[15px] sm:text-base leading-[1.8] text-charcoal/75 max-w-xl">
                Every commission is approached as an architectural composition—pairing natural stone, rich timber, layered lighting, and custom joinery to shape spaces that feel unmistakably yours.
              </p>
            </Reveal>

            {/* Architectural Pillars Row (No fake metrics) */}
            <Reveal delay={0.32}>
              <div className="mt-12 pt-8 border-t border-navy/15 grid grid-cols-3 gap-6 max-w-lg">
                <div>
                  <p className="font-serif text-2xl sm:text-3xl text-navy">01</p>
                  <p className="mt-1.5 font-heading text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-copper-dark">
                    Spatial Clarity
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl sm:text-3xl text-navy">02</p>
                  <p className="mt-1.5 font-heading text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-copper-dark">
                    Material Depth
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl sm:text-3xl text-navy">03</p>
                  <p className="mt-1.5 font-heading text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-copper-dark">
                    Turnkey Craft
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.38}>
              <a
                href="#services"
                className="group mt-10 inline-flex items-center gap-3 font-heading text-xs font-semibold uppercase tracking-[0.22em] text-navy hover:text-copper-dark transition-colors"
              >
                <span className="border-b border-navy/40 pb-1 group-hover:border-copper-dark transition-colors">
                  Explore Our Disciplines
                </span>
                <ArrowUpRight className="w-4 h-4 text-copper transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
