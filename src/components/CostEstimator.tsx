"use client";

import React, { useMemo, useState } from "react";
import { Calculator, HardDrive, MessageCircle, Sparkles, Check } from "lucide-react";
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
  { id: "2mp", label: "2MP Full HD", perCam: 2450, bitrateFactor: 1 },
  { id: "4mp", label: "4MP QHD Smart", perCam: 3650, bitrateFactor: 1.6 },
  { id: "8mp", label: "8MP 4K ColorVu", perCam: 5800, bitrateFactor: 2.6 },
];

const BRAND_TIERS = [
  { id: "value", label: "CP Plus / Hi-Focus", multiplier: 1.0 },
  { id: "pro", label: "Hikvision / Dahua", multiplier: 1.16 },
  { id: "enterprise", label: "Tiandy / UNV Pro", multiplier: 1.28 },
];

const ADDONS = [
  { id: "vdp", label: "Video Door Phone", price: 6500 },
  { id: "biometric", label: "Biometric Access Control", price: 5500 },
  { id: "alarm", label: "Door / Shutter Sensor Alarm", price: 3200 },
  { id: "wifi", label: "Enterprise Wi-Fi / PoE Setup", price: 4500 },
];

export function CostEstimator() {
  const [property, setProperty] = useState(PROPERTY_OPTIONS[0]);
  const [cameras, setCameras] = useState(4);
  const [resolution, setResolution] = useState(RESOLUTION_OPTIONS[1]);
  const [retentionDays, setRetentionDays] = useState<7 | 15 | 30>(15);
  const [brandTier, setBrandTier] = useState(BRAND_TIERS[1]);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const channelSize = cameras <= 4 ? 4 : cameras <= 8 ? 8 : cameras <= 16 ? 16 : 32;
    const recorderBase = channelSize === 4 ? 4800 : channelSize === 8 ? 7200 : channelSize === 16 ? 11500 : 19500;

    // Storage calculation heuristic (TB needed for H.265+)
    const rawTb = (cameras * retentionDays * resolution.bitrateFactor) / 95;
    const recommendedTb = rawTb <= 1 ? 1 : rawTb <= 2 ? 2 : rawTb <= 4 ? 4 : rawTb <= 6 ? 6 : 8;
    const hddPrice = recommendedTb === 1 ? 3900 : recommendedTb === 2 ? 5600 : recommendedTb === 4 ? 8900 : recommendedTb === 6 ? 12800 : 16500;

    const cablingAndInstall = cameras * 950 + 2200;
    const cameraCost = cameras * resolution.perCam * brandTier.multiplier;
    const addonsCost = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
      (sum, a) => sum + a.price,
      0
    );

    const total = Math.round(cameraCost + recorderBase + hddPrice + cablingAndInstall + addonsCost);
    const low = Math.round((total * 0.92) / 500) * 500;
    const high = Math.round((total * 1.12) / 500) * 500;

    return { channelSize, recommendedTb, low, high };
  }, [cameras, resolution, retentionDays, brandTier, selectedAddons]);

  const addonLabels = ADDONS.filter((a) => selectedAddons.includes(a.id)).map((a) => a.label);

  const whatsappMessage = [
    `Hello TECH EYES! I used your website Cost Estimator:`,
    `• Property: ${property}`,
    `• Cameras: ${cameras} × ${resolution.label} (${estimate.channelSize}-Ch System)`,
    `• Brand Preference: ${brandTier.label}`,
    `• Retention: ${retentionDays} Days (~${estimate.recommendedTb} TB HDD)`,
    addonLabels.length > 0 ? `• Add-ons: ${addonLabels.join(", ")}` : "",
    `• Website Estimate Range: ₹${estimate.low.toLocaleString("en-IN")} – ₹${estimate.high.toLocaleString("en-IN")}`,
    `Please share an exact itemized quotation & schedule a free site survey.`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <section id="estimator" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00a3ff]/30 bg-[#00a3ff]/10 px-3.5 py-1 font-mono text-xs text-[#7dd3fc]">
            <Calculator className="h-3.5 w-3.5" />
            INSTANT SYSTEM &amp; STORAGE CALCULATOR
          </div>
          <h2 className="mt-3 font-sans text-3xl font-bold text-white sm:text-4xl">
            Estimate Your Security Setup in 30 Seconds
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            Customize camera count, clarity, retention days, and brand tier to get an instant
            recommended hard-disk size &amp; budget range.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Configurator Left */}
          <div className="space-y-6 rounded-3xl border border-white/10 bg-[#080f1f]/90 p-6 sm:p-8 lg:col-span-7">
            {/* Step 1: Property */}
            <div>
              <label className="font-mono text-xs font-semibold tracking-wider text-[#60c5ff] uppercase">
                1. Property Type
              </label>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {PROPERTY_OPTIONS.map((prop) => (
                  <button
                    key={prop}
                    type="button"
                    onClick={() => setProperty(prop)}
                    className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${
                      property === prop
                        ? "border-[#00a3ff] bg-[#00a3ff]/15 text-white"
                        : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25"
                    }`}
                  >
                    {prop}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Camera Count & Clarity */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <div className="flex items-center justify-between">
                  <label className="font-mono text-xs font-semibold tracking-wider text-[#60c5ff] uppercase">
                    2. Number of Cameras
                  </label>
                  <span className="rounded-lg bg-[#00a3ff]/20 px-2.5 py-0.5 font-mono text-sm font-bold text-white">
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
                  className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-[#00a3ff]"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[10px] text-slate-500">
                  <span>2</span>
                  <span>8</span>
                  <span>16</span>
                  <span>24</span>
                  <span>32</span>
                </div>
              </div>

              <div>
                <label className="font-mono text-xs font-semibold tracking-wider text-[#60c5ff] uppercase">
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
                          ? "border-[#00a3ff] bg-[#00a3ff]/15 text-white"
                          : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25"
                      }`}
                    >
                      <span>{res.label}</span>
                      <span className="font-mono text-[10px] text-[#60c5ff]">
                        {res.id === "8mp" ? "Ultra Crisp" : res.id === "4mp" ? "Recommended" : "Standard"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 3: Retention & Brand Tier */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="font-mono text-xs font-semibold tracking-wider text-[#60c5ff] uppercase">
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
                          ? "border-[#00a3ff] bg-[#00a3ff]/15 text-white"
                          : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25"
                      }`}
                    >
                      {days} Days
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-mono text-xs font-semibold tracking-wider text-[#60c5ff] uppercase">
                  5. Hardware Brand Tier
                </label>
                <div className="mt-2.5 space-y-1.5">
                  {BRAND_TIERS.map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setBrandTier(tier)}
                      className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-xs font-medium transition ${
                        brandTier.id === tier.id
                          ? "border-[#00a3ff] bg-[#00a3ff]/15 text-white"
                          : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25"
                      }`}
                    >
                      <span>{tier.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 4: Add-ons */}
            <div>
              <label className="font-mono text-xs font-semibold tracking-wider text-[#60c5ff] uppercase">
                6. Optional Security Add-Ons
              </label>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {ADDONS.map((addon) => {
                  const active = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-medium transition ${
                        active
                          ? "border-[#00a3ff] bg-[#00a3ff]/15 text-white"
                          : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded border ${
                            active
                              ? "border-[#00a3ff] bg-[#00a3ff] text-white"
                              : "border-slate-600"
                          }`}
                        >
                          {active && <Check className="h-3 w-3" />}
                        </span>
                        {addon.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Summary Output Right */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#00a3ff]/45 bg-gradient-to-b from-[#0b1933]/95 to-[#060b16]/95 p-6 shadow-[0_20px_70px_rgba(0,163,255,0.2)] sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#7dd3fc] uppercase">
                  Recommended Blueprint
                </span>
                <Sparkles className="h-4 w-4 text-[#00a3ff]" />
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-black/40 p-5">
                <p className="text-xs text-slate-400">Estimated Turnkey Budget (Hardware + Install)</p>
                <p className="mt-1 font-sans text-3xl font-extrabold text-white sm:text-4xl">
                  ₹{estimate.low.toLocaleString("en-IN")}{" "}
                  <span className="text-lg font-medium text-slate-400">
                    – ₹{estimate.high.toLocaleString("en-IN")}
                  </span>
                </p>
                <p className="mt-2 font-mono text-[11px] text-emerald-400">
                  *Indicative guide — final quote confirmed after free Thanjavur site survey
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="font-mono text-[10px] text-slate-400 uppercase">Recorder Unit</p>
                  <p className="mt-1 text-base font-bold text-white">
                    {estimate.channelSize}-Channel DVR/NVR
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="flex items-center gap-1 font-mono text-[10px] text-slate-400 uppercase">
                    <HardDrive className="h-3 w-3 text-[#00a3ff]" /> Surveillance HDD
                  </p>
                  <p className="mt-1 text-base font-bold text-white">
                    {estimate.recommendedTb} TB ({retentionDays}d Loop)
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#00a3ff]" />
                  Includes clean PVC conduit cabling, power supply &amp; BNC/RJ45 termination
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#00a3ff]" />
                  Includes mobile app live-view setup on all family/staff phones
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#00a3ff]" />
                  Backed by TECH EYES All-Time support ({COMPANY.phoneDisplay})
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
                Send Exact Quote to WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
