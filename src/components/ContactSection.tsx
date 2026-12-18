"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
  Phone,
  Send,
} from "lucide-react";
import { PROJECT_TYPE_OPTIONS, SITE, getWhatsAppUrl } from "@/data/site";
import { Reveal, SectionEyebrow } from "./MotionPrimitives";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface FormState {
  name: string;
  phone: string;
  email: string;
  projectType: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  phone: "",
  email: "",
  projectType: PROJECT_TYPE_OPTIONS[0],
  message: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError(null);
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setError("Please enter your name and phone number so we can reach you.");
      return;
    }

    const composedMessage = [
      `Hello Khatu Shyam Interior,`,
      ``,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
      `Project Type: ${form.projectType}`,
      form.message.trim() ? `Message: ${form.message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappHref = getWhatsAppUrl(composedMessage);
    window.open(whatsappHref, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative bg-charcoal text-mist py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      {/* Subtle copper top accent line */}
      <div
        className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-copper/50 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Studio Details Column */}
          <div className="lg:col-span-5">
            <Reveal>
              <SectionEyebrow theme="dark">Start a Conversation</SectionEyebrow>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="mt-5 font-heading text-[clamp(2.2rem,4.2vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.025em] text-mist">
                Let&apos;s Build{" "}
                <span className="font-serif italic font-normal text-copper-light">
                  Something Beautiful.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-stone max-w-md">
                Share your floor plan, vision, or renovation timeline with {SITE.name}. Visit our Ludhiana studio or connect instantly over call or WhatsApp.
              </p>
            </Reveal>

            {/* Contact Info Rows */}
            <Reveal delay={0.24} className="mt-10 space-y-6 border-t border-mist/12 pt-8">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 shrink-0 flex items-center justify-center border border-copper/50 text-copper-light">
                  <MapPin className="w-4.5 h-4.5" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="font-heading text-[10px] uppercase tracking-[0.24em] text-copper-light">
                    Studio Address
                  </p>
                  <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-mist/90">
                    {SITE.address.line1}
                    <br />
                    {SITE.address.line2}
                    <br />
                    {SITE.address.line3}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 shrink-0 flex items-center justify-center border border-copper/50 text-copper-light">
                  <Phone className="w-4.5 h-4.5" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="font-heading text-[10px] uppercase tracking-[0.24em] text-copper-light">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={SITE.phoneHref}
                    className="mt-1.5 inline-block text-lg font-heading text-mist hover:text-copper-light transition-colors"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 shrink-0 flex items-center justify-center border border-copper/50 text-copper-light">
                  <Clock className="w-4.5 h-4.5" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="font-heading text-[10px] uppercase tracking-[0.24em] text-copper-light">
                    Studio Hours
                  </p>
                  <p className="mt-1.5 text-sm text-mist/85">{SITE.hours}</p>
                </div>
              </div>
            </Reveal>

            {/* Quick Action Buttons */}
            <Reveal delay={0.32} className="mt-9 flex flex-wrap gap-3">
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2.5 border border-mist/30 hover:border-copper text-mist px-5 py-3 text-[11px] font-heading uppercase tracking-[0.2em] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-copper-light" />
                <span>Call Now</span>
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-copper hover:bg-copper-light text-mist-light px-5 py-3 text-[11px] font-heading font-medium uppercase tracking-[0.2em] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>

              <a
                href={SITE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-mist/30 hover:border-copper text-mist px-5 py-3 text-[11px] font-heading uppercase tracking-[0.2em] transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-copper-light" />
                <span>Get Directions</span>
              </a>
            </Reveal>
          </div>

          {/* Right Enquiry Form Card */}
          <Reveal delay={0.18} className="lg:col-span-7">
            <div className="bg-navy border border-mist/12 p-7 sm:p-10 lg:p-12 shadow-2xl">
              <div className="flex items-center justify-between gap-4 border-b border-mist/12 pb-6 mb-8">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-mist">
                    Project Enquiry
                  </h3>
                  <p className="mt-1 text-xs font-heading uppercase tracking-[0.2em] text-stone">
                    Opens directly in WhatsApp with your brief
                  </p>
                </div>
                <span className="hidden sm:block w-10 h-px bg-copper" aria-hidden="true" />
              </div>

              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-heading text-[10px] uppercase tracking-[0.24em] text-copper-light mb-2.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full bg-navy-deep/75 border border-mist/18 focus:border-copper px-4 py-3.5 text-sm text-mist placeholder:text-stone/60 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block font-heading text-[10px] uppercase tracking-[0.24em] text-copper-light mb-2.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full bg-navy-deep/75 border border-mist/18 focus:border-copper px-4 py-3.5 text-sm text-mist placeholder:text-stone/60 outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-heading text-[10px] uppercase tracking-[0.24em] text-copper-light mb-2.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full bg-navy-deep/75 border border-mist/18 focus:border-copper px-4 py-3.5 text-sm text-mist placeholder:text-stone/60 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block font-heading text-[10px] uppercase tracking-[0.24em] text-copper-light mb-2.5"
                    >
                      Project Type
                    </label>
                    <select
                      id="contact-type"
                      name="projectType"
                      value={form.projectType}
                      onChange={handleChange}
                      className="w-full bg-navy-deep/75 border border-mist/18 focus:border-copper px-4 py-3.5 text-sm text-mist outline-none transition-colors cursor-pointer"
                    >
                      {PROJECT_TYPE_OPTIONS.map((option) => (
                        <option
                          key={option}
                          value={option}
                          className="bg-navy-deep text-mist"
                        >
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-heading text-[10px] uppercase tracking-[0.24em] text-copper-light mb-2.5"
                  >
                    Project Brief / Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your space, approximate area, preferred style, or timeline..."
                    className="w-full bg-navy-deep/75 border border-mist/18 focus:border-copper px-4 py-3.5 text-sm text-mist placeholder:text-stone/60 outline-none transition-colors resize-none"
                  />
                </div>

                {error && (
                  <p className="text-xs text-copper-light font-medium" role="alert">
                    {error}
                  </p>
                )}

                {submitted && (
                  <div
                    role="status"
                    className="flex items-start gap-3 bg-navy-deep/70 border border-copper/50 px-4 py-3.5 text-xs sm:text-sm text-mist/90"
                  >
                    <CheckCircle2 className="w-4.5 h-4.5 text-copper-light shrink-0 mt-0.5" />
                    <span>
                      Your enquiry is ready in WhatsApp. You can also reach us directly at{" "}
                      <a href={SITE.phoneHref} className="underline text-copper-light">
                        {SITE.phoneDisplay}
                      </a>
                      .
                    </span>
                  </div>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="group inline-flex items-center justify-center gap-3 bg-copper hover:bg-copper-light text-mist-light px-8 py-4 text-xs font-heading font-semibold uppercase tracking-[0.22em] transition-all duration-300 cursor-pointer"
                  >
                    <span>Send Enquiry</span>
                    <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setForm(INITIAL_FORM);
                      setError(null);
                      setSubmitted(false);
                    }}
                    className="text-[11px] font-heading uppercase tracking-[0.2em] text-stone hover:text-mist transition-colors cursor-pointer self-start sm:self-center"
                  >
                    Clear Form
                  </button>
                </div>
              </form>
            </div>
          </Reveal>
        </div>

        {/* Full-width Architectural Google Maps Embed */}
        <Reveal delay={0.22} className="mt-16 sm:mt-20">
          <div className="relative overflow-hidden border border-mist/15 bg-navy-deep">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-4 border-b border-mist/12 bg-navy">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-copper-light" />
                <span className="font-heading text-[11px] uppercase tracking-[0.22em] text-mist">
                  Super Cycle Market, Gill Road, Janta Nagar, Ludhiana
                </span>
              </div>
              <a
                href={SITE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-heading text-[10px] uppercase tracking-[0.22em] text-copper-light hover:text-mist transition-colors"
              >
                <span>Open in Google Maps</span>
                <Navigation className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="relative w-full h-[300px] sm:h-[360px] bg-navy-deep">
              <iframe
                title="Khatu Shyam Interior Studio Location on Google Maps"
                src={SITE.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 grayscale contrast-[1.08] brightness-90 hover:grayscale-0 hover:brightness-100 transition-all duration-700"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
