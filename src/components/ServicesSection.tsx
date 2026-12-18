"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, getWhatsAppUrl } from "@/data/site";
import { Reveal, SectionEyebrow } from "./MotionPrimitives";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative bg-navy architectural-grid text-mist py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 sm:mb-20">
          <div className="max-w-2xl">
            <Reveal>
              <SectionEyebrow theme="dark">Our Expertise</SectionEyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 font-heading text-[clamp(2.2rem,4.5vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.025em] text-mist">
                Architectural{" "}
                <span className="font-serif italic font-normal text-copper-light">
                  Services.
                </span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="flex flex-col items-start lg:items-end gap-4">
            <p className="text-sm sm:text-[15px] leading-relaxed text-stone max-w-sm lg:text-right">
              Eight specialized interior disciplines—executed seamlessly from spatial concept through final styling.
            </p>
            <a
              href={getWhatsAppUrl(
                "Hello Khatu Shyam Interior, I would like to enquire about your interior design services."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-copper hover:bg-copper-light text-mist-light px-5 py-3 text-[11px] font-heading font-medium uppercase tracking-[0.2em] transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Enquire on WhatsApp</span>
            </a>
          </Reveal>
        </div>

        {/* Asymmetric Visual Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
          {SERVICES.map((service, index) => {
            const colClass =
              index === 0
                ? "lg:col-span-7 aspect-[16/10]"
                : index === 1
                ? "lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:min-h-[380px]"
                : index === 2
                ? "lg:col-span-4 aspect-[4/5]"
                : index === 3
                ? "lg:col-span-4 aspect-[4/5]"
                : index === 4
                ? "lg:col-span-4 aspect-[4/5]"
                : index === 5
                ? "lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:min-h-[380px]"
                : index === 6
                ? "lg:col-span-7 aspect-[16/10]"
                : "lg:col-span-12 aspect-[16/9] lg:aspect-[21/8]";

            return (
              <Reveal
                key={service.id}
                delay={(index % 3) * 0.08}
                className={`group relative overflow-hidden bg-navy-deep ${colClass}`}
              >
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes={
                    index === 7
                      ? "100vw"
                      : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 60vw"
                  }
                  className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
                />

                {/* Gradient overlay tuned for photography dominance + crisp readability */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-deep/92 via-navy-deep/35 to-navy-deep/10 transition-opacity duration-500 group-hover:from-navy-deep/95 group-hover:via-navy-deep/50"
                  aria-hidden="true"
                />

                {/* Subtle copper top hairline on hover */}
                <div
                  className="absolute top-0 inset-x-0 h-[2px] bg-copper scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />

                {/* Content Plate */}
                <div className="relative z-10 h-full p-6 sm:p-8 flex flex-col justify-between">
                  <div className="flex items-start justify-between">
                    <span className="font-heading text-xs font-medium tracking-[0.26em] text-copper-light bg-navy-deep/65 backdrop-blur-xs px-3 py-1.5 border border-mist/15">
                      {service.number}
                    </span>

                    <a
                      href={getWhatsAppUrl(
                        `Hello Khatu Shyam Interior, I am interested in ${service.title}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Enquire about ${service.title} on WhatsApp`}
                      className="w-10 h-10 flex items-center justify-center border border-mist/25 bg-navy-deep/45 text-mist backdrop-blur-xs transition-all duration-300 group-hover:bg-copper group-hover:border-copper group-hover:text-mist-light"
                    >
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>

                  <div className="max-w-lg">
                    <h3 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.015em] text-mist">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-[13px] sm:text-sm leading-relaxed text-mist/80 line-clamp-2 group-hover:text-mist transition-colors">
                      {service.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
