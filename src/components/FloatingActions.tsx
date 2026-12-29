"use client";

import React from "react";
import { Phone, MessageCircle } from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "@/data/company";

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      <a
        href={buildWhatsAppUrl(
          "Hello TECH EYES Security Solutions! I would like a free CCTV & security consultation."
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group inline-flex items-center gap-2 rounded-full border border-emerald-400/50 bg-emerald-600/95 px-4 py-3 text-xs font-semibold text-white shadow-[0_8px_30px_rgba(16,185,129,0.45)] backdrop-blur-md transition-all hover:scale-105 hover:bg-emerald-500"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp Quote</span>
      </a>

      <a
        href={COMPANY.phoneHref}
        aria-label={`Call ${COMPANY.phoneDisplay}`}
        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00a3ff] to-[#2563eb] px-4 py-3 text-xs font-semibold text-white shadow-[0_8px_30px_rgba(0,163,255,0.5)] transition-all hover:scale-105"
      >
        <Phone className="h-4 w-4" />
        <span>{COMPANY.phoneDisplay}</span>
      </a>
    </div>
  );
}
