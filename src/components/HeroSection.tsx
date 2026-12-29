"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  Moon,
  Orbit,
  Phone,
  Radio,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { Camera3DCanvas, CameraRigMode } from "./Camera3DCanvas";

interface HeroSectionProps {
  onOpenSurvey: () => void;
}

export function HeroSection({ onOpenSurvey }: HeroSectionProps) {
  const [rigMode, setRigMode] = useState<CameraRigMode>("track");
  const [liteMode, setLiteMode] = useState(false);

  return (
    <section
      id="top"
      className="bg-cyber-grid relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36"
    >
      {/* Ambient radial lighting */}
      <div className="pointer-events-none absolute -left-36 top-12 h-[420px] w-[420px] rounded-full bg-[#00a3ff]/15 blur-[130px]" />
      <div className="pointer-events-none absolute -right-24 top-20 h-[480px] w-[480px] rounded-full bg-[#2563eb]/20 blur-[140px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Column: Brand Value Prop & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="relative z-10 lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00a3ff]/35 bg-[#091326]/90 px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-radar-ping absolute inline-flex h-full w-full rounded-full bg-[#00a3ff]" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#00a3ff]" />
            </span>
            <span className="font-mono text-[11px] font-medium tracking-widest text-[#7dd3fc] uppercase">
              All-Time Support • Thanjavur &amp; Surroundings
            </span>
          </div>

          <h1 className="mt-6 font-sans text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.55rem] lg:leading-[1.06]">
            OUR SECURITY{" "}
            <span className="bg-gradient-to-r from-[#00a3ff] via-[#60c5ff] to-white bg-clip-text text-transparent">
              EYES
            </span>{" "}
            ALWAYS WATCHING.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Complete <strong className="font-semibold text-white">CCTV Surveillance</strong>,{" "}
            <strong className="font-semibold text-white">Video Door Phones</strong>,{" "}
            <strong className="font-semibold text-white">Access Control</strong>,{" "}
            <strong className="font-semibold text-white">Door Sensor Alarms</strong> &amp;{" "}
            <strong className="font-semibold text-white">Enterprise Networking</strong> engineered for
            homes, shops, apartments, and factories across Thanjavur.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenSurvey}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#00a3ff] to-[#2563eb] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(0,163,255,0.45)] transition-all hover:scale-[1.03] hover:shadow-[0_0_44px_rgba(0,163,255,0.75)] sm:text-base"
            >
              <span>Book Free Site Survey</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <a
              href="#estimator"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-[#00a3ff]/60 hover:bg-[#00a3ff]/10 sm:text-base"
            >
              <Sparkles className="h-4 w-4 text-[#00a3ff]" />
              <span>Instant Cost Estimator</span>
            </a>
          </div>

          {/* Quick Trust Metrics */}
          <div className="mt-10 grid grid-cols-3 gap-3 border-t border-white/10 pt-6 sm:gap-5">
            <div>
              <p className="font-mono text-lg font-bold text-white sm:text-2xl">24/7</p>
              <p className="mt-0.5 text-xs text-slate-400">All-Time Support &amp; Service</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#00a3ff] sm:text-2xl">11+ Brands</p>
              <p className="mt-0.5 text-xs text-slate-400">Genuine Security &amp; Network Gear</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-white sm:text-2xl">
                <a href={COMPANY.phoneHref} className="hover:text-[#00a3ff]">
                  99443 70705
                </a>
              </p>
              <p className="mt-0.5 text-xs text-slate-400">Direct Call &amp; WhatsApp</p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Interactive 3D CCTV Camera Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12 }}
          className="relative lg:col-span-6"
        >
          <div className="relative overflow-hidden rounded-3xl border border-[#00a3ff]/25 bg-gradient-to-b from-[#0b1325]/80 via-[#060b16]/90 to-[#05080f]/95 p-3 shadow-[0_25px_90px_rgba(0,163,255,0.16)] backdrop-blur-xl">
            {/* Subtle blueprint corner brackets */}
            <div className="pointer-events-none absolute left-4 top-4 h-4 w-4 border-l-2 border-t-2 border-[#00a3ff]/60" />
            <div className="pointer-events-none absolute right-4 top-4 h-4 w-4 border-r-2 border-t-2 border-[#00a3ff]/60" />
            <div className="pointer-events-none absolute bottom-4 left-4 h-4 w-4 border-b-2 border-l-2 border-[#00a3ff]/60" />
            <div className="pointer-events-none absolute bottom-4 right-4 h-4 w-4 border-b-2 border-r-2 border-[#00a3ff]/60" />

            {/* Top HUD Bar */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-3 pt-2">
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-3 py-1 backdrop-blur-md">
                <Radio className="h-3.5 w-3.5 animate-pulse text-[#00a3ff]" />
                <span className="font-mono text-[11px] text-slate-200">
                  {rigMode === "track"
                    ? "MOVE CURSOR — 3D OPTICS TRACKING"
                    : rigMode === "night"
                      ? "IR NIGHT VISION SIMULATION"
                      : "DRAG TO ROTATE 360°"}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLiteMode((p) => !p)}
                className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-slate-300 transition hover:border-[#00a3ff]/50 hover:text-white"
              >
                {liteMode ? "Switch to 3D WebGL" : "2.5D Eco Mode"}
              </button>
            </div>

            {/* 3D Canvas */}
            <Camera3DCanvas mode={rigMode} useLiteMode={liteMode} />

            {/* Floating Glass HUD Cards */}
            <div className="pointer-events-none absolute right-6 top-20 hidden rounded-2xl border border-white/15 bg-[#0a1324]/75 px-3.5 py-2.5 shadow-xl backdrop-blur-md sm:block">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#00a3ff]/20 text-[#00a3ff]">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">24/7 Live Feed</p>
                  <p className="font-mono text-[10px] text-slate-400">Mobile &amp; NVR Sync</p>
                </div>
              </div>
            </div>

            <div className="pointer-events-none absolute bottom-20 left-6 hidden rounded-2xl border border-white/15 bg-[#0a1324]/75 px-3.5 py-2.5 shadow-xl backdrop-blur-md sm:block">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563eb]/25 text-[#60c5ff]">
                  <Eye className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">4K AI Night Vision</p>
                  <p className="font-mono text-[10px] text-slate-400">Smart Motion Alerts</p>
                </div>
              </div>
            </div>

            {/* Interactive 3D Mode Switcher */}
            <div className="relative z-10 mx-auto mb-2 flex w-fit flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/10 bg-black/60 p-1.5 backdrop-blur-xl">
              <button
                type="button"
                onClick={() => setRigMode("track")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  rigMode === "track"
                    ? "bg-[#00a3ff] text-white shadow-[0_0_16px_rgba(0,163,255,0.6)]"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                Auto Track
              </button>
              <button
                type="button"
                onClick={() => setRigMode("night")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  rigMode === "night"
                    ? "bg-emerald-500 text-white shadow-[0_0_16px_rgba(16,185,129,0.6)]"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <Moon className="h-3.5 w-3.5" />
                Night IR
              </button>
              <button
                type="button"
                onClick={() => setRigMode("orbit")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  rigMode === "orbit"
                    ? "bg-[#2563eb] text-white shadow-[0_0_16px_rgba(37,99,235,0.6)]"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <Orbit className="h-3.5 w-3.5" />
                360° Orbit
              </button>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between px-2 text-xs text-slate-400">
            <span>Owner: {COMPANY.owner}</span>
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-1.5 font-mono text-[#60c5ff] hover:underline"
            >
              <Phone className="h-3 w-3" /> {COMPANY.phoneDisplay}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
