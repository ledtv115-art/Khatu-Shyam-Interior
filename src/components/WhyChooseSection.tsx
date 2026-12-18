"use client";

import React from "react";
import { Compass, Gem, LayoutGrid, Sparkles } from "lucide-react";
import { WHY_CHOOSE_US } from "@/data/site";
import { Reveal, SectionEyebrow } from "./MotionPrimitives";

const ICON_MAP = {
  compass: Compass,
  gem: Gem,
  layout: LayoutGrid,
  sparkles: Sparkles,
};

export function WhyChooseSection() {
  return (
    <section className="relative bg-mist architectural-grid-light text-charcoal py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-14 sm:mb-16">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionEyebrow theme="light">Why Choose Us</SectionEyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 font-heading text-[clamp(2.1rem,3.8vw,3.2rem)] font-medium leading-[1.1] tracking-[-0.025em] text-navy">
                Precision in Craft.{" "}
                <span className="font-serif italic font-normal text-copper-dark">
                  Clarity in Living.
                </span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.18} className="lg:col-span-5 lg:justify-self-end">
            <p className="text-sm sm:text-[15px] leading-relaxed text-charcoal/70 max-w-sm">
              Four quiet principles guiding every residence, showroom, and workspace we shape.
            </p>
          </Reveal>
        </div>

        {/* 4 Minimalist Feature Blocks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-navy/15">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <Reveal
                key={item.title}
                delay={idx * 0.08}
                className="group relative border-r border-b border-navy/15 bg-mist-light/55 hover:bg-navy p-8 sm:p-9 transition-colors duration-500 flex flex-col justify-between min-h-[270px]"
              >
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 flex items-center justify-center border border-copper/45 text-copper group-hover:text-copper-light group-hover:border-copper-light transition-colors duration-500">
                    <Icon className="w-5 h-5" strokeWidth={1.35} />
                  </div>
                  <span className="font-heading text-[11px] tracking-[0.22em] text-stone group-hover:text-copper-light transition-colors">
                    0{idx + 1}
                  </span>
                </div>

                <div className="mt-10">
                  <h3 className="font-heading text-lg font-medium text-navy group-hover:text-mist transition-colors duration-500">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[13px] sm:text-sm leading-relaxed text-charcoal/70 group-hover:text-mist/75 transition-colors duration-500">
                    {item.description}
                  </p>
                </div>

                <span
                  className="absolute bottom-0 left-0 h-[2px] w-0 bg-copper transition-all duration-500 group-hover:w-full"
                  aria-hidden="true"
                />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
