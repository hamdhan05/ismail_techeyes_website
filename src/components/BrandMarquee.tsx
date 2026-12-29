"use client";

import React, { useState } from "react";
import { BRAND_PARTNERS, BrandPartner } from "@/data/company";
import { CheckCircle2, Cpu, Network, Shield } from "lucide-react";

type BrandFilter = "All" | "Security & CCTV" | "Networking";

export function BrandMarquee() {
  const [filter, setFilter] = useState<BrandFilter>("All");
  const [hoveredBrand, setHoveredBrand] = useState<BrandPartner | null>(null);

  const filtered =
    filter === "All"
      ? BRAND_PARTNERS
      : BRAND_PARTNERS.filter((b) => b.category === filter);

  const trackItems = [...filtered, ...filtered];

  return (
    <section id="brands" className="relative border-y border-slate-200/80 bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#0077ff] uppercase">
              Authorized Hardware &amp; Networking Partners
            </p>
            <h2 className="mt-1.5 font-sans text-2xl font-extrabold text-[#070c18] sm:text-3xl">
              Trusted Global Security &amp; Network Brands
            </h2>
          </div>

          <div className="inline-flex rounded-full border border-slate-200 bg-slate-100 p-1">
            {(["All", "Security & CCTV", "Networking"] as BrandFilter[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  filter === tab
                    ? "bg-[#070c18] text-white shadow-sm"
                    : "text-slate-600 hover:text-[#070c18]"
                }`}
              >
                {tab === "All" ? "All Brands (11)" : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Right-to-left continuous marquee that pauses and pops up cards when mouse glided */}
        <div className="marquee-wrapper relative mt-8 overflow-visible rounded-3xl border border-slate-200 bg-gradient-to-b from-[#070c18] to-[#0b1324] py-7 shadow-[0_20px_50px_rgba(7,12,24,0.14)]">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 rounded-l-3xl bg-gradient-to-r from-[#070c18] to-transparent sm:w-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 rounded-r-3xl bg-gradient-to-l from-[#070c18] to-transparent sm:w-20" />

          <div className="overflow-hidden py-4">
            <div className="animate-marquee-rtl gap-4 px-4">
              {trackItems.map((brand, idx) => {
                const isSecurity = brand.category === "Security & CCTV";
                return (
                  <div
                    key={`${brand.name}-${idx}`}
                    onMouseEnter={() => setHoveredBrand(brand)}
                    onMouseLeave={() => setHoveredBrand(null)}
                    className="group relative flex min-w-[215px] cursor-pointer flex-col justify-between rounded-2xl border border-white/10 bg-[#0e182e] px-5 py-4 transition-all duration-300 ease-out hover:z-30 hover:-translate-y-3 hover:scale-110 hover:border-[#00a3ff] hover:bg-white hover:shadow-[0_18px_40px_rgba(0,163,255,0.45)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] tracking-wider text-slate-400 uppercase group-hover:text-[#0077ff]">
                        {isSecurity ? (
                          <Shield className="h-3 w-3 text-[#00a3ff] group-hover:text-[#0077ff]" />
                        ) : (
                          <Network className="h-3 w-3 text-sky-400 group-hover:text-[#0077ff]" />
                        )}
                        {brand.category}
                      </span>
                      <CheckCircle2 className="h-3.5 w-3.5 text-slate-500 transition-colors group-hover:text-[#0077ff]" />
                    </div>

                    <div className="my-3 flex items-center gap-2">
                      <span className="font-sans text-xl font-extrabold tracking-wider text-white transition-colors group-hover:text-[#070c18]">
                        {brand.name}
                      </span>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-slate-400 group-hover:border-slate-200 group-hover:text-slate-600">
                      <span className="truncate">{brand.specialty}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mx-4 mt-1 flex min-h-[36px] flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/40 px-4 py-2 text-xs">
            {hoveredBrand ? (
              <div className="flex flex-wrap items-center gap-2.5 text-slate-200">
                <Cpu className="h-4 w-4 text-[#00a3ff]" />
                <span className="font-bold text-white">{hoveredBrand.name}</span>
                <span className="rounded-full bg-[#00a3ff]/20 px-2 py-0.5 font-mono text-[10px] text-[#7dd3fc]">
                  {hoveredBrand.tier}
                </span>
                <span className="text-slate-300">— {hoveredBrand.specialty}</span>
              </div>
            ) : (
              <p className="text-slate-400">
                Glide your mouse over any brand to pop up &amp; inspect hardware details.
              </p>
            )}
            <span className="font-mono text-[10px] text-slate-400 uppercase">
              100% Genuine Brand Warranty
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
