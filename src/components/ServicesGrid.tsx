"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Camera,
  Video,
  Fingerprint,
  BellRing,
  Router,
  Wrench,
  Sun,
  Check,
  ArrowUpRight,
  Clock,
} from "lucide-react";
import { SERVICES, ServiceItem, buildWhatsAppUrl } from "@/data/company";

interface ServicesGridProps {
  onSelectService: (serviceTitle: string) => void;
}

const ICON_MAP = {
  cctv: Camera,
  doorphone: Video,
  access: Fingerprint,
  alarm: BellRing,
  network: Router,
  maintenance: Wrench,
  solar: Sun,
};

function TiltServiceCard({
  service,
  index,
  onSelectService,
}: {
  service: ServiceItem;
  index: number;
  onSelectService: (title: string) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const Icon = ICON_MAP[service.iconKey];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 7,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const whatsappHref = buildWhatsAppUrl(
    service.comingSoon
      ? `Hello TECH EYES, please notify me when Solar Security Solutions are available in Thanjavur.`
      : `Hello TECH EYES, I am interested in ${service.title}. Please share details and a free site survey.`
  );

  const isFeatured = Boolean(service.featured);
  const isComingSoon = Boolean(service.comingSoon);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-[border-color,box-shadow] duration-200 will-change-transform ${
        isFeatured
          ? "border-[#0077ff]/60 bg-gradient-to-br from-[#070c18] via-[#0b152a] to-[#0f2144] text-white shadow-[0_20px_50px_rgba(0,119,255,0.22)] lg:col-span-2"
          : isComingSoon
            ? "border-amber-300 bg-gradient-to-br from-amber-50/90 to-white text-[#070c18] shadow-sm lg:col-span-2"
            : "border-slate-200 bg-white text-[#070c18] shadow-[0_8px_28px_rgba(7,12,24,0.05)] hover:border-[#0077ff] hover:shadow-[0_18px_40px_rgba(0,119,255,0.14)]"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <div
            className={`flex h-13 w-13 items-center justify-center rounded-2xl border transition-transform duration-200 group-hover:scale-105 ${
              isFeatured
                ? "border-[#00a3ff]/50 bg-[#00a3ff]/20 text-[#38bdf8]"
                : isComingSoon
                  ? "border-amber-300 bg-amber-100 text-amber-700"
                  : "border-blue-100 bg-blue-50 text-[#0077ff]"
            }`}
          >
            <Icon className="h-6 w-6" />
          </div>

          {service.badge && (
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase ${
                isFeatured
                  ? "border border-[#00a3ff]/40 bg-[#00a3ff]/20 text-[#7dd3fc]"
                  : isComingSoon
                    ? "border border-amber-300 bg-amber-100 text-amber-800"
                    : "border border-blue-200 bg-blue-50 text-[#0066dd]"
              }`}
            >
              {isComingSoon && <Clock className="h-3 w-3" />}
              {service.badge}
            </span>
          )}
        </div>

        <h3
          className={`mt-5 font-sans text-xl font-bold ${
            isFeatured ? "text-white" : "text-[#070c18]"
          }`}
        >
          {service.title}
        </h3>
        <p
          className={`mt-0.5 font-mono text-xs font-semibold ${
            isFeatured ? "text-[#60c5ff]" : isComingSoon ? "text-amber-700" : "text-[#0077ff]"
          }`}
        >
          {service.subtitle}
        </p>
        <p
          className={`mt-3 text-sm leading-relaxed ${
            isFeatured ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {service.description}
        </p>

        <ul
          className={`mt-4 space-y-2 border-t pt-4 ${
            isFeatured ? "border-white/10" : "border-slate-100"
          }`}
        >
          {service.features.map((feat) => (
            <li
              key={feat}
              className={`flex items-start gap-2 text-xs ${
                isFeatured ? "text-slate-200" : "text-slate-700"
              }`}
            >
              <Check
                className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                  isComingSoon ? "text-amber-600" : "text-[#0077ff]"
                }`}
              />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-2">
        <button
          type="button"
          onClick={() => onSelectService(service.title)}
          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
            isFeatured
              ? "bg-[#0077ff] text-white hover:bg-[#00a3ff]"
              : isComingSoon
                ? "bg-amber-600 text-white hover:bg-amber-700"
                : "bg-[#070c18] text-white hover:bg-[#0077ff]"
          }`}
        >
          {isComingSoon ? "Pre-Register Interest" : "Book Free Survey"}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
            isFeatured
              ? "border-white/20 bg-white/5 text-slate-200 hover:bg-white/15"
              : "border-slate-200 bg-slate-50 text-slate-700 hover:border-[#0077ff] hover:text-[#0077ff]"
          }`}
        >
          WhatsApp Enquiry
        </a>
      </div>
    </motion.div>
  );
}

export function ServicesGrid({ onSelectService }: ServicesGridProps) {
  return (
    <section id="services" className="bg-light-grid relative bg-[#f4f8ff] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#0077ff] uppercase">
            End-to-End Security Engineering
          </p>
          <h2 className="mt-2 font-sans text-3xl font-extrabold text-[#070c18] sm:text-4xl">
            Our Core Security &amp; Network Services
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            From single-home CCTV setups to multi-building industrial networks, delivered with clean
            conduit cabling and round-the-clock local support.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => (
            <TiltServiceCard
              key={service.id}
              service={service}
              index={index}
              onSelectService={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
