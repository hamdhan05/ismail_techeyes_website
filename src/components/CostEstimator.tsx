"use client";

import React, { useMemo, useState } from "react";
import { SlidersHorizontal, HardDrive, MessageCircle, Sparkles, Check, Phone } from "lucide-react";
import { buildWhatsAppUrl, COMPANY } from "@/data/company";

const PROPERTY_OPTIONS = [
  "Residential House / Villa",
  "Shop / Retail Store",
  "Office / Commercial",
  "Apartment Building",
  "Factory / Warehouse",
  "School / College",
];

const RESOLUTION_OPTIONS = [
  { id: "2mp", label: "2MP Full HD", bitrateFactor: 1, tag: "Standard" },
  { id: "4mp", label: "4MP QHD Smart", bitrateFactor: 1.6, tag: "Popular" },
  { id: "8mp", label: "8MP 4K ColorVu", bitrateFactor: 2.6, tag: "Ultra Crisp" },
];

const BRAND_PREFERENCES = [
  "Hikvision / Dahua",
  "CP Plus / Hi-Focus",
  "Tiandy / UNV / Prama",
  "Let TECH EYES Recommend",
];

const ADDONS = [
  "Video Door Phone",
  "Biometric Access Control",
  "Door / Shutter Sensor Alarm",
  "Enterprise Wi-Fi / PoE Networking",
];

export function CostEstimator() {
  const [property, setProperty] = useState(PROPERTY_OPTIONS[0]);
  const [cameras, setCameras] = useState(4);
  const [resolution, setResolution] = useState(RESOLUTION_OPTIONS[1]);
  const [retentionDays, setRetentionDays] = useState<7 | 15 | 30>(15);
  const [brandPref, setBrandPref] = useState(BRAND_PREFERENCES[0]);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const toggleAddon = (label: string) => {
    setSelectedAddons((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const specs = useMemo(() => {
    const channelSize = cameras <= 4 ? 4 : cameras <= 8 ? 8 : cameras <= 16 ? 16 : 32;
    const rawTb = (cameras * retentionDays * resolution.bitrateFactor) / 95;
    const recommendedTb = rawTb <= 1 ? 1 : rawTb <= 2 ? 2 : rawTb <= 4 ? 4 : rawTb <= 6 ? 6 : 8;
    return { channelSize, recommendedTb };
  }, [cameras, resolution, retentionDays]);

  const whatsappMessage = [
    `Hello TECH EYES Security Solutions! I selected my camera setup on your website:`,
    `• Property Type: ${property}`,
    `• Cameras Required: ${cameras} Cameras (${specs.channelSize}-Channel DVR/NVR)`,
    `• Video Clarity: ${resolution.label}`,
    `• Recording Backup: ${retentionDays} Days (Recommended ~${specs.recommendedTb} TB Surveillance HDD)`,
    `• Brand Preference: ${brandPref}`,
    selectedAddons.length > 0 ? `• Additional Systems: ${selectedAddons.join(", ")}` : "",
    `Please share your best quotation and arrange a free site survey.`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <section id="enquiry-builder" className="relative bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 font-mono text-xs font-semibold text-[#0077ff]">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            CUSTOM SECURITY SYSTEM BUILDER
          </div>
          <h2 className="mt-3 font-sans text-3xl font-extrabold text-[#070c18] sm:text-4xl">
            Pick Your Cameras &amp; Send Direct WhatsApp Enquiry
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Select your property, camera count, clarity, and recording days—tap{" "}
            <strong className="text-[#070c18]">Enquire on WhatsApp</strong> to drop your exact
            checklist straight into our chat.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Left: Clean White Configurator Card */}
          <div className="space-y-6 rounded-3xl border border-slate-200 bg-[#f8fbff] p-6 shadow-sm sm:p-8 lg:col-span-7">
            {/* 1. Property */}
            <div>
              <label className="font-mono text-xs font-semibold tracking-wider text-[#0077ff] uppercase">
                1. Property Type
              </label>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {PROPERTY_OPTIONS.map((prop) => (
                  <button
                    key={prop}
                    type="button"
                    onClick={() => setProperty(prop)}
                    className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition ${
                      property === prop
                        ? "border-[#0077ff] bg-[#070c18] text-white shadow-sm"
                        : "border-slate-200 bg-white text-slate-700 hover:border-[#0077ff]/60"
                    }`}
                  >
                    {prop}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Camera Count & 3. Resolution */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <div className="flex items-center justify-between">
                  <label className="font-mono text-xs font-semibold tracking-wider text-[#0077ff] uppercase">
                    2. Number of Cameras
                  </label>
                  <span className="rounded-lg bg-[#0077ff] px-2.5 py-0.5 font-mono text-sm font-bold text-white">
                    {cameras} Cams
                  </span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={32}
                  step={2}
                  value={cameras}
                  onChange={(e) => setCameras(Number(e.target.value))}
                  className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#0077ff]"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[10px] font-medium text-slate-500">
                  <span>2</span>
                  <span>8</span>
                  <span>16</span>
                  <span>24</span>
                  <span>32</span>
                </div>
              </div>

              <div>
                <label className="font-mono text-xs font-semibold tracking-wider text-[#0077ff] uppercase">
                  3. Video Resolution
                </label>
                <div className="mt-2.5 space-y-2">
                  {RESOLUTION_OPTIONS.map((res) => (
                    <button
                      key={res.id}
                      type="button"
                      onClick={() => setResolution(res)}
                      className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                        resolution.id === res.id
                          ? "border-[#0077ff] bg-[#070c18] text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:border-[#0077ff]/60"
                      }`}
                    >
                      <span>{res.label}</span>
                      <span
                        className={`font-mono text-[10px] ${
                          resolution.id === res.id ? "text-[#38bdf8]" : "text-[#0077ff]"
                        }`}
                      >
                        {res.tag}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 4. Retention & 5. Brand */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="font-mono text-xs font-semibold tracking-wider text-[#0077ff] uppercase">
                  4. Recording Retention
                </label>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {([7, 15, 30] as const).map((days) => (
                    <button
                      key={days}
                      type="button"
                      onClick={() => setRetentionDays(days)}
                      className={`rounded-xl border py-2.5 text-center text-xs font-semibold transition ${
                        retentionDays === days
                          ? "border-[#0077ff] bg-[#070c18] text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:border-[#0077ff]/60"
                      }`}
                    >
                      {days} Days
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-mono text-xs font-semibold tracking-wider text-[#0077ff] uppercase">
                  5. Brand Preference
                </label>
                <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                  {BRAND_PREFERENCES.map((brand) => (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => setBrandPref(brand)}
                      className={`rounded-xl border px-2.5 py-2 text-left text-[11px] font-semibold transition ${
                        brandPref === brand
                          ? "border-[#0077ff] bg-[#070c18] text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:border-[#0077ff]/60"
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 6. Add-ons */}
            <div>
              <label className="font-mono text-xs font-semibold tracking-wider text-[#0077ff] uppercase">
                6. Additional Security Systems (Optional)
              </label>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {ADDONS.map((addon) => {
                  const active = selectedAddons.includes(addon);
                  return (
                    <button
                      key={addon}
                      type="button"
                      onClick={() => toggleAddon(addon)}
                      className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                        active
                          ? "border-[#0077ff] bg-[#070c18] text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:border-[#0077ff]/60"
                      }`}
                    >
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          active
                            ? "border-[#00a3ff] bg-[#00a3ff] text-white"
                            : "border-slate-300 bg-white"
                        }`}
                      >
                        {active && <Check className="h-3 w-3" />}
                      </span>
                      <span>{addon}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Obsidian Black Summary Card -> Direct WhatsApp */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-800 bg-gradient-to-b from-[#070c18] via-[#0b1428] to-[#060a14] p-6 text-white shadow-[0_25px_70px_rgba(7,12,24,0.25)] sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#60c5ff] uppercase">
                  Your Selected Requirement
                </span>
                <Sparkles className="h-4 w-4 text-[#00a3ff]" />
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-black/40 p-5">
                <p className="font-mono text-[11px] text-slate-400 uppercase">Configured Setup</p>
                <p className="mt-1 font-sans text-2xl font-extrabold text-white">
                  {cameras} Cameras • {resolution.label}
                </p>
                <p className="mt-1 text-xs text-[#7dd3fc]">{property}</p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="font-mono text-[10px] text-slate-400 uppercase">Recorder Unit</p>
                  <p className="mt-1 text-base font-bold text-white">
                    {specs.channelSize}-Channel DVR/NVR
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="flex items-center gap-1 font-mono text-[10px] text-slate-400 uppercase">
                    <HardDrive className="h-3 w-3 text-[#00a3ff]" /> Storage Backup
                  </p>
                  <p className="mt-1 text-base font-bold text-white">
                    {specs.recommendedTb} TB ({retentionDays} Days)
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs text-slate-300">
                <p>
                  <strong className="text-white">Brand Choice:</strong> {brandPref}
                </p>
                {selectedAddons.length > 0 && (
                  <p className="mt-1.5">
                    <strong className="text-white">Add-ons:</strong> {selectedAddons.join(", ")}
                  </p>
                )}
              </div>

              <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#00a3ff]" />
                  Free site inspection &amp; exact custom quote on WhatsApp
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#00a3ff]" />
                  Includes mobile viewing setup &amp; All-Time support ({COMPANY.phoneDisplay})
                </li>
              </ul>
            </div>

            <div className="mt-6 space-y-2.5">
              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#00a3ff] to-[#2563eb] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(0,163,255,0.45)] transition hover:brightness-110"
              >
                <MessageCircle className="h-4 w-4" />
                Enquire on WhatsApp ({COMPANY.phoneDisplay})
              </a>
              <a
                href={COMPANY.phoneHref}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
              >
                <Phone className="h-3.5 w-3.5 text-[#00a3ff]" />
                Or Call Directly: {COMPANY.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
