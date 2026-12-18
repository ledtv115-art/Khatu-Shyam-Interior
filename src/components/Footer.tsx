import React from "react";
import { MapPin, Phone } from "lucide-react";
import { NAV_LINKS, SITE, getWhatsAppUrl } from "@/data/site";
import { KSIMonogram } from "./KSIMonogram";
import { WhatsAppIcon } from "./WhatsAppIcon";

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-navy text-mist border-t border-copper/40">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b border-mist/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <a href="#home" className="inline-flex items-center gap-4 group">
              <KSIMonogram size={52} />
              <div className="flex flex-col leading-none">
                <span className="font-heading text-[15px] font-semibold tracking-[0.22em] text-mist uppercase">
                  Khatu Shyam
                </span>
                <span className="font-heading text-[11px] tracking-[0.38em] text-copper-light uppercase mt-1.5">
                  Interior
                </span>
              </div>
            </a>

            <p className="font-serif italic text-xl text-mist/90">
              &ldquo;{SITE.tagline}&rdquo;
            </p>

            <p className="text-sm leading-relaxed text-stone max-w-xs">
              Bespoke residential, commercial, modular kitchen, and turnkey interior architecture crafted with clarity and timeless material sensibility.
            </p>

            {/* Configurable Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 flex items-center justify-center border border-mist/20 text-mist/80 hover:border-copper hover:bg-copper hover:text-mist-light transition-all duration-300"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={SITE.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 flex items-center justify-center border border-mist/20 text-mist/80 hover:border-copper hover:bg-copper hover:text-mist-light transition-all duration-300"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 flex items-center justify-center border border-mist/20 text-mist/80 hover:border-copper hover:bg-copper hover:text-mist-light transition-all duration-300"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-[11px] uppercase tracking-[0.26em] text-copper-light mb-6">
              Navigation
            </h3>
            <ul className="space-y-3.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-3 text-sm text-mist/75 hover:text-mist transition-colors"
                  >
                    <span className="h-px w-0 bg-copper transition-all duration-300 group-hover:w-5" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Address & Contact */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-heading text-[11px] uppercase tracking-[0.26em] text-copper-light">
              Studio &amp; Enquiries
            </h3>

            <div className="space-y-4 text-sm text-mist/80">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-copper-light shrink-0 mt-1" />
                <a
                  href={SITE.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-mist transition-colors leading-relaxed"
                >
                  {SITE.address.line1} {SITE.address.line2}
                  <br />
                  {SITE.address.line3}
                </a>
              </div>

              <div className="flex items-center gap-3.5">
                <Phone className="w-4 h-4 text-copper-light shrink-0" />
                <a
                  href={SITE.phoneHref}
                  className="hover:text-copper-light transition-colors font-heading tracking-[0.06em]"
                >
                  {SITE.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-copper hover:bg-copper-light text-mist-light px-6 py-3.5 text-[11px] font-heading font-medium uppercase tracking-[0.2em] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] font-heading uppercase tracking-[0.2em] text-stone">
          <p>
            &copy; {SITE.copyrightYear} {SITE.name}. All rights reserved.
          </p>
          <p className="text-stone/75">Ludhiana · Punjab · India</p>
        </div>
      </div>
    </footer>
  );
}
