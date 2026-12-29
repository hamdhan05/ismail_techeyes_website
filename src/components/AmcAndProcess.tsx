"use client";

import React from "react";
import { ClipboardCheck, Compass, Wrench, Smartphone, ShieldCheck, Check, MessageCircle } from "lucide-react";
import { AMC_PLANS, buildWhatsAppUrl } from "@/data/company";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Free Site Survey",
    desc: "We visit your property in Thanjavur or nearby areas to inspect lighting, entry gates, and Wi-Fi coverage.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Zero Blind-Spot Design",
    desc: "We recommend the ideal mix of Dome, Bullet, PTZ, Video Door Phone, or Access Control tailored to your budget.",
    icon: ClipboardCheck,
  },
  {
    step: "03",
    title: "Clean Conduit Installation",
    desc: "Neat weatherproof PVC/metal conduit cabling, surge-safe power boxes, and clean wall/rack finishing.",
    icon: Wrench,
  },
  {
    step: "04",
    title: "App Sync & All-Time Support",
    desc: "Full smartphone & TV setup plus our All-Time (24/7) local support line on 99443 70705.",
    icon: Smartphone,
  },
];

export function AmcAndProcess() {
  return (
    <section id="amc" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 4-Step Installation Process */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#00a3ff] uppercase">
            Professional Execution
          </p>
          <h2 className="mt-2 font-sans text-3xl font-bold text-white sm:text-4xl">
            From Site Survey to 24/7 Live Protection
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative rounded-3xl border border-white/10 bg-[#080f1f]/80 p-6 transition hover:border-[#00a3ff]/45"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#00a3ff]/15 text-[#00a3ff]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-2xl font-extrabold text-white/15">{item.step}</span>
                </div>
                <h3 className="mt-4 font-sans text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* AMC Packages */}
        <div className="mt-20">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#00a3ff]/30 bg-[#00a3ff]/10 px-3.5 py-1 font-mono text-xs text-[#7dd3fc]">
              <ShieldCheck className="h-3.5 w-3.5" />
              ANNUAL MAINTENANCE CONTRACTS (AMC)
            </div>
            <h2 className="mt-3 font-sans text-3xl font-bold text-white sm:text-4xl">
              Keep Every Camera Sharp Year-Round
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Already have CCTV installed? Choose a maintenance plan for uninterrupted recording,
              periodic lens &amp; HDD health checks, and rapid local repair.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {AMC_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col justify-between rounded-3xl border p-7 sm:p-8 ${
                  plan.highlighted
                    ? "border-[#00a3ff]/60 bg-gradient-to-b from-[#0d1d3a]/90 to-[#070d1b]/95 shadow-[0_0_50px_rgba(0,163,255,0.18)]"
                    : "border-white/10 bg-[#080f1f]/90"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#60c5ff] uppercase">
                      {plan.badge}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-slate-300">
                      {plan.priceHint}
                    </span>
                  </div>

                  <h3 className="mt-3 font-sans text-2xl font-bold text-white">{plan.name}</h3>
                  <p className="mt-2 text-sm text-slate-300">{plan.description}</p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00a3ff]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-xs text-slate-400">{plan.note}</p>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello TECH EYES, I would like AMC pricing for "${plan.name}".`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition ${
                      plan.highlighted
                        ? "bg-gradient-to-r from-[#00a3ff] to-[#2563eb] text-white shadow-[0_0_24px_rgba(0,163,255,0.4)] hover:brightness-110"
                        : "border border-[#00a3ff]/40 bg-[#00a3ff]/10 text-[#7dd3fc] hover:bg-[#00a3ff] hover:text-white"
                    }`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    Request AMC Quote on WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
