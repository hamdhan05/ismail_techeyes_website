"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Clock,
  UserCheck,
  MessageCircle,
  ChevronDown,
  Send,
  Shield,
} from "lucide-react";
import { COMPANY, FAQS, buildWhatsAppUrl } from "@/data/company";
import { TechEyesLogo } from "./TechEyesLogo";

export function CoverageAndContact() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [quickName, setQuickName] = useState("");
  const [quickPhone, setQuickPhone] = useState("");
  const [quickMsg, setQuickMsg] = useState("");

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      `Hello TECH EYES Security Solutions!`,
      `• Name: ${quickName || "Customer"}`,
      `• Phone: ${quickPhone || "Not provided"}`,
      `• Inquiry: ${quickMsg || "Need CCTV / Security consultation in Thanjavur."}`,
    ].join("\n");
    window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* Light White Contrast Contact & Coverage Hub */}
      <section id="contact" className="relative bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left: Coverage Area + Map */}
            <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-[#f4f8ff] p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1 font-mono text-xs font-semibold text-[#0077ff]">
                  <MapPin className="h-3.5 w-3.5" />
                  SERVING THANJAVUR &amp; SURROUNDINGS
                </div>
                <h2 className="mt-3 font-sans text-3xl font-extrabold text-[#070c18]">
                  Local Technicians. Fast Dispatch.
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Headquartered in <strong className="text-[#070c18]">Thiruvaiyaru</strong>, our
                  installation and emergency support teams cover all surrounding towns across
                  Thanjavur district.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {COMPANY.coverageAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <iframe
                  title="TECH EYES Security Solutions Location — Thiruvaiyaru, Thanjavur"
                  src="https://www.google.com/maps?q=Thiruvaiyaru,+Thanjavur,+Tamil+Nadu+613201&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-64 w-full border-0"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white px-4 py-3 text-xs">
                  <span className="font-medium text-slate-700">{COMPANY.address.short}</span>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      COMPANY.address.mapQuery
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#0077ff] hover:underline"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Obsidian Business Card & Quick WhatsApp Form */}
            <div className="flex flex-col justify-between rounded-3xl border border-slate-800 bg-[#070c18] p-6 text-white shadow-[0_24px_65px_rgba(7,12,24,0.22)] sm:p-8 lg:col-span-5">
              <div>
                <h3 className="font-sans text-2xl font-bold text-white">{COMPANY.fullName}</h3>
                <p className="mt-1 font-mono text-xs text-[#60c5ff]">{COMPANY.tagline}</p>

                <div className="mt-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <UserCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#00a3ff]" />
                    <div>
                      <p className="text-xs font-medium text-slate-400">Proprietor</p>
                      <p className="text-sm font-semibold text-white">{COMPANY.owner}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#00a3ff]" />
                    <div>
                      <p className="text-xs font-medium text-slate-400">
                        Direct Call &amp; WhatsApp
                      </p>
                      <a
                        href={COMPANY.phoneHref}
                        className="font-mono text-lg font-bold text-white hover:text-[#00a3ff]"
                      >
                        {COMPANY.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#00a3ff]" />
                    <div>
                      <p className="text-xs font-medium text-slate-400">Office Address</p>
                      <p className="text-sm text-slate-200">
                        {COMPANY.address.line1}
                        <br />
                        {COMPANY.address.line2}
                        <br />
                        {COMPANY.address.cityPin}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    <div>
                      <p className="text-xs font-medium text-slate-400">Working Hours</p>
                      <p className="text-sm font-semibold text-emerald-300">
                        {COMPANY.workingHours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <form
                onSubmit={handleQuickSubmit}
                className="mt-7 space-y-3 rounded-2xl border border-white/10 bg-black/40 p-4"
              >
                <p className="font-mono text-xs font-semibold text-[#7dd3fc] uppercase">
                  Quick Callback / WhatsApp Message
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <input
                    required
                    type="text"
                    value={quickName}
                    onChange={(e) => setQuickName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#00a3ff] focus:outline-none"
                  />
                  <input
                    required
                    type="tel"
                    value={quickPhone}
                    onChange={(e) => setQuickPhone(e.target.value)}
                    placeholder="Phone Number"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#00a3ff] focus:outline-none"
                  />
                </div>
                <input
                  type="text"
                  value={quickMsg}
                  onChange={(e) => setQuickMsg(e.target.value)}
                  placeholder="Requirement (e.g. 4 CCTV cameras for home in Thiruvaiyaru)"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#00a3ff] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00a3ff] to-[#2563eb] px-4 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
                >
                  <Send className="h-3.5 w-3.5" />
                  Send via WhatsApp
                </button>
              </form>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="mx-auto mt-20 max-w-4xl">
            <div className="text-center">
              <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#0077ff] uppercase">
                Common Questions
              </p>
              <h2 className="mt-2 font-sans text-2xl font-extrabold text-[#070c18] sm:text-3xl">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="mt-8 space-y-3">
              {FAQS.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <div
                    key={faq.q}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-[#f8fbff]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#070c18] hover:text-[#0077ff]"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#0077ff] transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-200 bg-white px-5 py-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Dark Obsidian Footer */}
      <footer className="border-t border-slate-800 bg-[#05080f] py-12 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <TechEyesLogo variant="dark" showSubtext />
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                {COMPANY.tagline} Trusted CCTV surveillance, video door phones, access control,
                alarms, and enterprise networking across Thanjavur district.
              </p>
            </div>

            <div className="text-xs text-slate-400">
              <p className="font-mono font-semibold text-white uppercase">Office &amp; Service</p>
              <p className="mt-2 leading-relaxed">
                {COMPANY.address.line1} {COMPANY.address.line2} {COMPANY.address.cityPin}
              </p>
              <p className="mt-2 text-emerald-400">Working Hours: {COMPANY.workingHours}</p>
            </div>

            <div className="flex flex-col items-start gap-3 md:items-end">
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#00a3ff]/40 bg-[#00a3ff]/15 px-4 py-2 text-sm font-bold text-white"
              >
                <Phone className="h-4 w-4 text-[#00a3ff]" />
                {COMPANY.phoneDisplay}
              </a>
              <a
                href={buildWhatsAppUrl("Hello TECH EYES, I need security system assistance.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-emerald-400 hover:underline"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500">
            <p className="flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-[#00a3ff]" />© {new Date().getFullYear()}{" "}
              {COMPANY.fullName}. Proprietor: {COMPANY.owner}.
            </p>
            <p>Serving {COMPANY.coverage}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
