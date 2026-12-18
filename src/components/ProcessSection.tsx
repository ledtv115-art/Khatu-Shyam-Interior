"use client";

import React from "react";
import { PROCESS_STEPS } from "@/data/site";
import { Reveal, SectionEyebrow } from "./MotionPrimitives";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative bg-navy text-mist py-24 sm:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="max-w-2xl mb-16 sm:mb-20">
          <Reveal>
            <SectionEyebrow theme="dark">How We Work</SectionEyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-heading text-[clamp(2.1rem,4vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.025em] text-mist">
              From First Sketch to{" "}
              <span className="font-serif italic font-normal text-copper-light">
                Final Handover.
              </span>
            </h2>
          </Reveal>
        </div>

        {/* Clean Horizontal Architectural Timeline */}
        <div className="relative">
          {/* Connecting copper horizontal line on desktop */}
          <div
            className="hidden lg:block absolute top-[26px] left-0 right-0 h-px bg-mist/15"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {PROCESS_STEPS.map((step, index) => (
              <Reveal
                key={step.number}
                delay={index * 0.1}
                className="relative group"
              >
                {/* Node + Copper segment */}
                <div className="flex items-center gap-4 mb-7">
                  <div className="relative z-10 w-[52px] h-[52px] flex items-center justify-center border border-copper/70 bg-navy-deep text-copper-light font-heading text-xs font-semibold tracking-[0.2em] transition-all duration-400 group-hover:bg-copper group-hover:text-mist-light">
                    {step.number}
                  </div>
                  <div
                    className="hidden md:block lg:hidden h-px flex-1 bg-mist/15"
                    aria-hidden="true"
                  />
                </div>

                {/* Desktop progressive accent underline on hover */}
                <div
                  className="hidden lg:block absolute top-[26px] left-[52px] right-0 h-px bg-copper scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />

                <h3 className="font-serif text-2xl sm:text-[26px] text-mist tracking-[-0.01em]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.75] text-mist/70 max-w-xs">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
