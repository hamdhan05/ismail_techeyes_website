"use client";

import React, { useState } from "react";
import { X, MessageCircle, Phone, MapPin, ShieldCheck } from "lucide-react";
import { COMPANY, SERVICES, TARGET_CUSTOMERS, buildWhatsAppUrl } from "@/data/company";

interface SiteSurveyModalProps {
  open: boolean;
  onClose: () => void;
  defaultService?: string;
}

export function SiteSurveyModal({
  open,
  onClose,
  defaultService = "CCTV Camera Installation",
}: SiteSurveyModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("Thiruvaiyaru / Thanjavur");
  const matchedSector = TARGET_CUSTOMERS.find((c) =>
    defaultService.includes(c.name)
  );
  const [propertyType, setPropertyType] = useState(
    matchedSector ? matchedSector.name : TARGET_CUSTOMERS[0].name
  );
  const [service, setService] = useState(
    matchedSector ? SERVICES[0].title : defaultService
  );
  const [notes, setNotes] = useState("");

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      `Hello TECH EYES Security Solutions!`,
      `I would like to book a Free Site Survey.`,
      `• Name: ${name || "Customer"}`,
      `• Phone: ${phone || "Not specified"}`,
      `• Location: ${location}`,
      `• Property Type: ${propertyType}`,
      `• Service Needed: ${service}`,
      notes ? `• Notes: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="survey-modal-title"
    >
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-[#00a3ff]/35 bg-[#080e1c] p-6 shadow-[0_25px_80px_rgba(0,163,255,0.28)] sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/5 p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#00a3ff]/30 bg-[#00a3ff]/10 px-3 py-1 text-xs font-semibold text-[#60c5ff]">
          <ShieldCheck className="h-3.5 w-3.5" />
          100% Free Site Inspection
        </div>

        <h3 id="survey-modal-title" className="mt-3 font-sans text-2xl font-bold text-white">
          Book Your Free Security Survey
        </h3>
        <p className="mt-1 text-sm text-slate-400">
          Serving Thanjavur &amp; surrounding areas. Sends directly to WhatsApp ({COMPANY.phoneDisplay}).
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Your Name *</label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Karthik R."
                className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00a3ff] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Mobile Number *</label>
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 98765 43210"
                className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00a3ff] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Area / Town in Thanjavur District
            </label>
            <div className="relative">
              <MapPin className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-white/5 py-2.5 pl-9 pr-3.5 text-sm text-white focus:border-[#00a3ff] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Property Type</label>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#0b1326] px-3 py-2.5 text-sm text-white focus:border-[#00a3ff] focus:outline-none"
              >
                {TARGET_CUSTOMERS.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Primary Service</label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#0b1326] px-3 py-2.5 text-sm text-white focus:border-[#00a3ff] focus:outline-none"
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Additional Details (Optional)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Need 4 outdoor cameras + 1 video door phone..."
              className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#00a3ff] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
            <button
              type="submit"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00a3ff] to-[#2563eb] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,163,255,0.4)] transition hover:brightness-110"
            >
              <MessageCircle className="h-4 w-4" />
              Send Request on WhatsApp
            </button>
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <Phone className="h-4 w-4 text-[#00a3ff]" />
              Call Now
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
