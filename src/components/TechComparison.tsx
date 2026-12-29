"use client";

import React, { useState } from "react";
import { Eye, Moon, Smartphone, ShieldAlert, CheckCircle2, SlidersHorizontal } from "lucide-react";

const CAMERA_TYPES = [
  {
    id: "dome",
    name: "Indoor Dome Camera",
    bestFor: "Homes, Shops, Offices & Lobbies",
    range: "20m – 30m Night Vision",
    angle: "Wide 105° – 115° Lens",
    protection: "Tamper-resistant ceiling housing, built-in mic option",
    specs: ["Sleek low-profile aesthetic", "2MP / 4MP / 4K options", "Smart human detection"],
  },
  {
    id: "bullet",
    name: "Outdoor Bullet Camera",
    bestFor: "Main Gates, Streets, Warehouses & Perimeters",
    range: "30m – 80m Long-Range IR / Color",
    angle: "Focused Long-Distance Optics",
    protection: "IP67 Waterproof & Dustproof Metal Body",
    specs: ["License plate & gate clarity", "Sun & rain visor shield", "Color night vision option"],
  },
  {
    id: "ptz",
    name: "360° Smart PTZ Camera",
    bestFor: "Factories, Large Compounds, Schools & Apartments",
    range: "100m – 150m + Optical Zoom",
    angle: "360° Pan + 90° Tilt Auto-Track",
    protection: "IP67 Heavy-Duty Motorized Gimbal",
    specs: ["20x–32x Optical Zoom", "Auto-tracks moving vehicles/people", "Preset patrol tours"],
  },
];

export function TechComparison() {
  const [sliderPos, setSliderPos] = useState(54);
  const [selectedType, setSelectedType] = useState(CAMERA_TYPES[0]);

  return (
    <section id="tech-demo" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left: Interactive Color Night Vision vs Standard IR Slider */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#00a3ff] uppercase">
              Interactive Vision Simulator
            </p>
            <h2 className="mt-2 font-sans text-3xl font-bold text-white sm:text-4xl">
              See the 4K Color Night Vision Difference
            </h2>
            <p className="mt-3 text-sm text-slate-300 sm:text-base">
              Drag the slider below to compare older black-and-white infrared footage against modern{" "}
              <strong className="text-white">Full-Color AI Night Vision</strong> (available across
              Hikvision ColorVu, Dahua Full-Color &amp; Tiandy Starlight).
            </p>

            {/* Interactive Comparison Frame */}
            <div className="relative mt-6 h-[290px] w-full select-none overflow-hidden rounded-3xl border border-[#00a3ff]/35 bg-[#04070e] shadow-[0_20px_60px_rgba(0,163,255,0.16)] sm:h-[330px]">
              {/* Layer A (Base): 4K Full Color Night Vision */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#07152b] via-[#0e2a4f] to-[#0a1930] p-6">
                {/* Simulated illuminated building & gate scene in vivid night color */}
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#00a3ff]/30 bg-gradient-to-t from-[#081529] via-[#0d2747]/70 to-[#06101f] p-5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00a3ff]/20 px-3 py-1 font-mono text-[11px] font-semibold text-[#7dd3fc]">
                      <Eye className="h-3.5 w-3.5" /> 4K AI COLOR NIGHT VISION
                    </span>
                    <span className="font-mono text-[11px] text-emerald-400">● REC • 02:14 AM</span>
                  </div>

                  {/* Stylized vector storefront/compound scene in vivid color */}
                  <div className="relative my-auto flex items-end justify-around gap-4 py-4">
                    <div className="h-24 w-28 rounded-xl border border-amber-400/50 bg-gradient-to-b from-amber-500/30 to-amber-900/40 p-2">
                      <div className="h-3 w-14 rounded bg-amber-300/70" />
                      <div className="mt-2 text-[10px] font-semibold text-amber-200">GATE / SHOP</div>
                      <div className="mt-3 h-8 w-full rounded bg-sky-400/30" />
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="h-12 w-20 rounded-lg border border-sky-400/60 bg-gradient-to-r from-blue-600/60 to-cyan-400/50 shadow-[0_0_24px_rgba(56,189,248,0.45)]" />
                      <span className="mt-1.5 rounded bg-white/90 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-900">
                        TN-49-AX-7075
                      </span>
                    </div>
                    <div className="hidden h-20 w-20 rounded-full border border-emerald-400/40 bg-emerald-500/20 sm:flex sm:items-center sm:justify-center">
                      <span className="font-mono text-[10px] text-emerald-200">CLEAR ID</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between font-mono text-[11px] text-slate-300">
                    <span>True Color Clothing &amp; Plate Recognition</span>
                    <span className="text-[#00a3ff]">F1.0 Super Aperture</span>
                  </div>
                </div>
              </div>

              {/* Layer B (Clipped Left): Standard B&W IR */}
              <div
                className="absolute inset-0 overflow-hidden bg-[#0a0a0c] p-6 grayscale contrast-125"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <div className="flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-gradient-to-t from-zinc-950 via-zinc-900/80 to-black p-5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] font-semibold text-zinc-300">
                      <Moon className="h-3.5 w-3.5" /> STANDARD B&amp;W IR
                    </span>
                    <span className="font-mono text-[11px] text-zinc-400">02:14 AM</span>
                  </div>

                  <div className="relative my-auto flex items-end justify-around gap-4 py-4 opacity-55 blur-[0.8px]">
                    <div className="h-24 w-28 rounded-xl border border-zinc-600 bg-zinc-800 p-2">
                      <div className="h-3 w-14 rounded bg-zinc-500" />
                      <div className="mt-2 text-[10px] text-zinc-400">LOW DETAIL</div>
                      <div className="mt-3 h-8 w-full rounded bg-zinc-700" />
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="h-12 w-20 rounded-lg border border-zinc-500 bg-zinc-700" />
                      <span className="mt-1.5 rounded bg-zinc-300/70 px-2 py-0.5 font-mono text-[10px] font-bold text-zinc-900 blur-[1.5px]">
                        TN-49-XXXX
                      </span>
                    </div>
                    <div className="hidden h-20 w-20 rounded-full border border-zinc-600 bg-zinc-800 sm:flex sm:items-center sm:justify-center">
                      <span className="font-mono text-[10px] text-zinc-500">BLURRED</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400">
                    <span>No Color Detail • IR Glare</span>
                    <span>Standard IR</span>
                  </div>
                </div>
              </div>

              {/* Divider Handle */}
              <div
                className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-[#00a3ff] shadow-[0_0_20px_#00a3ff]"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#00a3ff] text-white shadow-[0_0_24px_#00a3ff]">
                  <SlidersHorizontal className="h-4 w-4" />
                </div>
              </div>

              {/* Invisible Accessible Range Control */}
              <input
                type="range"
                min={8}
                max={92}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Compare Standard IR and 4K Color Night Vision"
                className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
          </div>

          {/* Right: Hardware Architecture & Mobile Live View */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-white/10 bg-[#080f1f]/90 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold tracking-widest text-[#00a3ff] uppercase">
                  Hardware Guide &amp; Remote App
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
                  <Smartphone className="h-3.5 w-3.5" />
                  Android &amp; iOS Ready
                </span>
              </div>

              {/* Camera Type Tabs */}
              <div className="mt-5 grid grid-cols-3 gap-2">
                {CAMERA_TYPES.map((cam) => (
                  <button
                    key={cam.id}
                    type="button"
                    onClick={() => setSelectedType(cam)}
                    className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition ${
                      selectedType.id === cam.id
                        ? "border-[#00a3ff] bg-[#00a3ff]/15 text-white shadow-[0_0_20px_rgba(0,163,255,0.2)]"
                        : "border-white/10 bg-white/[0.03] text-slate-400 hover:text-white"
                    }`}
                  >
                    {cam.name.replace(" Camera", "")}
                  </button>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-black/35 p-5">
                <h3 className="font-sans text-xl font-bold text-white">{selectedType.name}</h3>
                <p className="mt-1 text-xs text-[#60c5ff]">Best For: {selectedType.bestFor}</p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                    <p className="font-mono text-[10px] text-slate-400 uppercase">Night Range</p>
                    <p className="mt-1 text-sm font-semibold text-white">{selectedType.range}</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                    <p className="font-mono text-[10px] text-slate-400 uppercase">Coverage Angle</p>
                    <p className="mt-1 text-sm font-semibold text-white">{selectedType.angle}</p>
                  </div>
                </div>

                <p className="mt-4 text-xs text-slate-300">
                  <strong className="text-white">Build:</strong> {selectedType.protection}
                </p>

                <ul className="mt-4 space-y-2">
                  {selectedType.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#00a3ff]" />
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Mobile Live App Highlight */}
              <div className="mt-5 flex items-start gap-3.5 rounded-2xl border border-[#00a3ff]/25 bg-[#00a3ff]/[0.07] p-4">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#00a3ff]" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    Instant Smartphone Alerts &amp; Playback
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Every installation includes full mobile app setup—view live multi-camera grids,
                    rewind recorded events, and receive instant motion notifications from anywhere
                    in the world.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
