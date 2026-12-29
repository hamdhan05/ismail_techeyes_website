"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Phone, SlidersHorizontal } from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "@/data/company";
import { HeroCameraStage } from "./HeroCameraStage";

interface HeroSectionProps {
  onOpenSurvey: () => void;
}

export function HeroSection({ onOpenSurvey }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="bg-light-grid relative overflow-hidden bg-gradient-to-b from-white via-[#f4f8ff] to-[#eaf2ff] pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36"
    >
      {/* Soft clean blue ambient accent */}
      <div className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-[#00a3ff]/10 blur-[110px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Crisp White-on-Black High Contrast Typography */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="relative z-10 lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#0077ff]/25 bg-white px-3.5 py-1.5 shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-radar-ping absolute inline-flex h-full w-full rounded-full bg-[#0077ff]" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#0077ff]" />
            </span>
            <span className="font-mono text-[11px] font-semibold tracking-widest text-[#0055cc] uppercase">
              All-Time Support • Thanjavur &amp; Surroundings
            </span>
          </div>

          <h1 className="mt-6 font-sans text-4xl font-extrabold tracking-tight text-[#070c18] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
            OUR SECURITY{" "}
            <span className="bg-gradient-to-r from-[#0077ff] to-[#00a3ff] bg-clip-text text-transparent">
              EYES
            </span>{" "}
            ALWAYS WATCHING.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Complete <strong className="font-semibold text-[#070c18]">CCTV Surveillance</strong>,{" "}
            <strong className="font-semibold text-[#070c18]">Video Door Phones</strong>,{" "}
            <strong className="font-semibold text-[#070c18]">Access Control</strong>,{" "}
            <strong className="font-semibold text-[#070c18]">Door Sensor Alarms</strong> &amp;{" "}
            <strong className="font-semibold text-[#070c18]">Networking Solutions</strong> built for
            homes, shops, apartments, and factories across Thanjavur.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenSurvey}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#070c18] via-[#0f1d38] to-[#0077ff] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(0,119,255,0.28)] transition hover:scale-[1.02] sm:text-base"
            >
              <span>Book Free Site Survey</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <a
              href="#enquiry-builder"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#070c18] shadow-sm transition hover:border-[#0077ff] hover:text-[#0077ff] sm:text-base"
            >
              <SlidersHorizontal className="h-4 w-4 text-[#0077ff]" />
              <span>Select Cameras &amp; Enquire</span>
            </a>
          </div>

          {/* Crisp Black/Blue/White Trust Metrics */}
          <div className="mt-10 grid grid-cols-3 gap-3 border-t border-slate-200 pt-6 sm:gap-5">
            <div>
              <p className="font-mono text-lg font-extrabold text-[#070c18] sm:text-2xl">24/7</p>
              <p className="mt-0.5 text-xs text-slate-600">All-Time Support</p>
            </div>
            <div>
              <p className="font-mono text-lg font-extrabold text-[#0077ff] sm:text-2xl">11+ Brands</p>
              <p className="mt-0.5 text-xs text-slate-600">CCTV &amp; Network Gear</p>
            </div>
            <div>
              <p className="font-mono text-lg font-extrabold text-[#070c18] sm:text-2xl">
                <a href={COMPANY.phoneHref} className="hover:text-[#0077ff]">
                  99443 70705
                </a>
              </p>
              <p className="mt-0.5 text-xs text-slate-600">Call &amp; WhatsApp</p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Photorealistic 3D Hardware Stage */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="relative lg:col-span-6"
        >
          <HeroCameraStage />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 text-xs text-slate-600">
            <span>
              Proprietor: <strong className="text-[#070c18]">{COMPANY.owner}</strong>
            </span>
            <div className="flex items-center gap-3">
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center gap-1 font-mono font-semibold text-[#0077ff] hover:underline"
              >
                <Phone className="h-3 w-3" /> {COMPANY.phoneDisplay}
              </a>
              <a
                href={buildWhatsAppUrl("Hello TECH EYES, I want a free security quote.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline"
              >
                <MessageCircle className="h-3 w-3" /> WhatsApp
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
