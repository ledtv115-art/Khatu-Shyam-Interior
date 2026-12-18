"use client";

import React from "react";
import { getWhatsAppUrl } from "@/data/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-6 right-5 sm:bottom-8 sm:right-8 z-50 group flex items-center gap-3">
      {/* Tooltip */}
      <span
        className="pointer-events-none hidden sm:inline-flex items-center px-3.5 py-2 bg-navy-deep/95 text-mist text-[11px] font-heading uppercase tracking-[0.18em] border border-copper/40 shadow-xl opacity-0 translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
      >
        Chat With Us
      </span>

      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat With Us on WhatsApp"
        className="relative flex h-14 w-14 sm:h-[60px] sm:w-[60px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(37,211,102,0.42)] transition-transform duration-300 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
      >
        {/* Smooth pulse ring */}
        <span
          className="animate-whatsapp-pulse absolute inset-0 rounded-full bg-[#25D366]"
          aria-hidden="true"
        />
        <WhatsAppIcon className="relative z-10 w-7 h-7 sm:w-8 sm:h-8 text-white" />
      </a>
    </div>
  );
}
