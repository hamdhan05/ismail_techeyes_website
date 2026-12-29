"use client";

import React, { useState } from "react";
import {
  Home,
  Building2,
  Store,
  Factory,
  Building,
  Briefcase,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { TARGET_CUSTOMERS } from "@/data/company";

const SECTOR_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  residential: Home,
  commercial: Building2,
  shops: Store,
  factories: Factory,
  apartments: Building,
  offices: Briefcase,
  education: GraduationCap,
};

interface IndustriesSectionProps {
  onBookSector: (sectorName: string) => void;
}

export function IndustriesSection({ onBookSector }: IndustriesSectionProps) {
  const [activeId, setActiveId] = useState(TARGET_CUSTOMERS[0].id);
  const activeSector = TARGET_CUSTOMERS.find((s) => s.id === activeId) ?? TARGET_CUSTOMERS[0];
  const ActiveIcon = SECTOR_ICONS[activeSector.id] ?? Home;

  return (
    <section id="industries" className="bg-light-grid relative bg-[#f4f8ff] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#0077ff] uppercase">
              Tailored Sector Blueprints
            </p>
            <h2 className="mt-2 font-sans text-3xl font-extrabold text-[#070c18] sm:text-4xl">
              Who We Protect Across Thanjavur
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600">
            Select your property category to view our recommended camera layout, access control,
            and network architecture.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Left Sector Selector */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {TARGET_CUSTOMERS.map((sector) => {
              const Icon = SECTOR_ICONS[sector.id] ?? Home;
              const isActive = sector.id === activeSector.id;
              return (
                <button
                  key={sector.id}
                  type="button"
                  onClick={() => setActiveId(sector.id)}
                  className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-all ${
                    isActive
                      ? "border-[#0077ff] bg-[#070c18] text-white shadow-[0_12px_28px_rgba(7,12,24,0.18)]"
                      : "border-slate-200 bg-white text-slate-700 hover:border-[#0077ff]/60 hover:text-[#070c18]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                        isActive ? "bg-[#0077ff] text-white" : "bg-blue-50 text-[#0077ff]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-semibold">{sector.name}</span>
                  </span>
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? "text-[#7dd3fc]" : "text-slate-500"
                    }`}
                  >
                    {sector.typicalCameras}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Detailed Blueprint */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-800 bg-gradient-to-br from-[#070c18] via-[#0b152a] to-[#05080f] p-7 text-white shadow-[0_24px_65px_rgba(7,12,24,0.22)] sm:p-9 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00a3ff]/40 bg-[#00a3ff]/15 text-[#38bdf8]">
                  <ActiveIcon className="h-7 w-7" />
                </div>
                <span className="rounded-full border border-[#00a3ff]/35 bg-[#00a3ff]/15 px-3.5 py-1 font-mono text-xs font-semibold text-[#7dd3fc]">
                  Typical Scale: {activeSector.typicalCameras}
                </span>
              </div>

              <p className="mt-6 font-mono text-xs text-[#60c5ff] uppercase">
                {activeSector.name}
              </p>
              <h3 className="mt-1.5 font-sans text-2xl font-bold text-white sm:text-3xl">
                {activeSector.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {activeSector.summary}
              </p>

              <div className="mt-6 rounded-2xl border border-white/10 bg-black/35 p-5">
                <p className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Recommended Security Package
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {activeSector.recommendedSetup.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.04] p-3"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00a3ff]" />
                      <span className="text-xs font-medium text-slate-200">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <p className="text-xs text-slate-400">
                Free site inspection &amp; blind-spot mapping included across Thanjavur district.
              </p>
              <button
                type="button"
                onClick={() => onBookSector(`CCTV Setup for ${activeSector.name}`)}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00a3ff] to-[#2563eb] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_0_24px_rgba(0,163,255,0.4)] transition hover:brightness-110 sm:text-sm"
              >
                Plan My {activeSector.name.split(" ")[0]} Security
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
