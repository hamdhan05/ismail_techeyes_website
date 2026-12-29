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

  // Duplicate list to create seamless infinite right-to-left loop
  const trackItems = [...filtered, ...filtered];

  return (
    <section id="brands" className="relative py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#00a3ff] uppercase">
              Authorized Hardware &amp; Networking Partners
            </p>
            <h2 className="mt-1.5 font-sans text-2xl font-bold text-white sm:text-3xl">
              Trusted Global Security &amp; Network Brands
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="inline-flex rounded-full border border-white/10 bg-[#091122] p-1">
            {(["All", "Security & CCTV", "Networking"] as BrandFilter[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  filter === tab
                    ? "bg-[#00a3ff] text-white shadow-[0_0_16px_rgba(0,163,255,0.45)]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {tab === "All" ? "All Brands (11)" : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Marquee Container: flows right-to-left, pauses on hover, pops up when mouse glided */}
        <div className="marquee-wrapper relative mt-8 overflow-visible rounded-3xl border border-white/10 bg-gradient-to-b from-[#0b1326]/80 to-[#060a14]/90 py-8 shadow-[0_15px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl">
          {/* Soft edge fade masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 rounded-l-3xl bg-gradient-to-r from-[#060b16] to-transparent sm:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 rounded-r-3xl bg-gradient-to-l from-[#060b16] to-transparent sm:w-24" />

          <div className="overflow-hidden py-4">
            <div className="animate-marquee-rtl gap-4 px-4">
              {trackItems.map((brand, idx) => {
                const isSecurity = brand.category === "Security & CCTV";
                return (
                  <div
                    key={`${brand.name}-${idx}`}
                    onMouseEnter={() => setHoveredBrand(brand)}
                    onMouseLeave={() => setHoveredBrand(null)}
                    className="group relative flex min-w-[215px] cursor-pointer flex-col justify-between rounded-2xl border border-white/10 bg-[#0c162c]/80 px-5 py-4 transition-all duration-300 ease-out hover:z-30 hover:-translate-y-3 hover:scale-110 hover:border-[#00a3ff] hover:bg-[#0f1d3a] hover:shadow-[0_16px_40px_rgba(0,163,255,0.42)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] tracking-wider text-slate-400 uppercase group-hover:text-[#7dd3fc]">
                        {isSecurity ? (
                          <Shield className="h-3 w-3 text-[#00a3ff]" />
                        ) : (
                          <Network className="h-3 w-3 text-sky-400" />
                        )}
                        {brand.category}
                      </span>
                      <CheckCircle2 className="h-3.5 w-3.5 text-slate-600 transition-colors group-hover:text-[#00a3ff]" />
                    </div>

                    <div className="my-3 flex items-center gap-2">
                      <span className="font-sans text-xl font-extrabold tracking-wider text-slate-200 transition-colors group-hover:text-white">
                        {brand.name}
                      </span>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-slate-400 group-hover:text-slate-200">
                      <span className="truncate">{brand.specialty}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Live Hover Pop-up Spotlight Bar */}
          <div className="mx-4 mt-2 flex min-h-[36px] flex-wrap items-center justify-between gap-2 rounded-xl border border-white/5 bg-black/35 px-4 py-2 text-xs">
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
                Glide your mouse over any brand to inspect hardware specialty &amp; pause stream.
              </p>
            )}
            <span className="font-mono text-[10px] text-slate-500 uppercase">
              100% Genuine Brand Warranty
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
