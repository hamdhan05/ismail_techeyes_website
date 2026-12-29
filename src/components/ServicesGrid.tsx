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
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });
  const Icon = ICON_MAP[service.iconKey];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 10,
      mx: px * 100,
      my: py * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });
  };

  const whatsappHref = buildWhatsAppUrl(
    service.comingSoon
      ? `Hello TECH EYES, please notify me when Solar Security Solutions are available in Thanjavur.`
      : `Hello TECH EYES, I am interested in ${service.title}. Please share details and a free site survey.`
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-[border-color,box-shadow] duration-300 ${
        service.featured
          ? "border-[#00a3ff]/60 bg-gradient-to-b from-[#0d1c38]/90 to-[#070d1b]/95 shadow-[0_0_40px_rgba(0,163,255,0.18)] lg:col-span-2"
          : service.comingSoon
            ? "border-amber-400/35 bg-gradient-to-b from-[#17140d]/85 to-[#070b14]/95 lg:col-span-2"
            : "border-white/10 bg-[#080f1f]/90 hover:border-[#00a3ff]/55 hover:shadow-[0_20px_50px_rgba(0,163,255,0.15)]"
      }`}
    >
      {/* Cursor spotlight follow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(380px circle at ${tilt.mx}% ${tilt.my}%, rgba(0, 163, 255, 0.14), transparent 65%)`,
        }}
      />

      <div>
        <div className="relative flex items-start justify-between gap-4">
          {/* 3D Pedestal Icon */}
          <div
            className={`relative flex h-14 w-14 items-center justify-center rounded-2xl border shadow-inner transition-transform duration-300 group-hover:scale-110 ${
              service.comingSoon
                ? "border-amber-400/40 bg-amber-500/15 text-amber-300"
                : "border-[#00a3ff]/40 bg-gradient-to-br from-[#00a3ff]/25 to-[#2563eb]/20 text-[#38bdf8] shadow-[0_0_24px_rgba(0,163,255,0.28)]"
            }`}
          >
            <Icon className="h-7 w-7" />
          </div>

          {service.badge && (
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase ${
                service.comingSoon
                  ? "border border-amber-400/40 bg-amber-500/15 text-amber-300"
                  : "border border-[#00a3ff]/40 bg-[#00a3ff]/15 text-[#7dd3fc]"
              }`}
            >
              {service.comingSoon && <Clock className="h-3 w-3" />}
              {service.badge}
            </span>
          )}
        </div>

        <h3 className="mt-5 font-sans text-xl font-bold text-white">{service.title}</h3>
        <p className="mt-0.5 font-mono text-xs text-[#60c5ff]">{service.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">{service.description}</p>

        <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
          {service.features.map((feat) => (
            <li key={feat} className="flex items-start gap-2 text-xs text-slate-300">
              <Check
                className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                  service.comingSoon ? "text-amber-400" : "text-[#00a3ff]"
                }`}
              />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-6 flex flex-wrap items-center gap-2.5 pt-2">
        <button
          type="button"
          onClick={() => onSelectService(service.title)}
          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
            service.comingSoon
              ? "border border-amber-400/40 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25"
              : "bg-[#00a3ff]/15 text-[#7dd3fc] hover:bg-[#00a3ff] hover:text-white"
          }`}
        >
          {service.comingSoon ? "Pre-Register Interest" : "Book Free Survey"}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
        >
          WhatsApp Enquiry
        </a>
      </div>
    </motion.div>
  );
}

export function ServicesGrid({ onSelectService }: ServicesGridProps) {
  return (
    <section id="services" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#00a3ff] uppercase">
            End-to-End Security Engineering
          </p>
          <h2 className="mt-2 font-sans text-3xl font-bold text-white sm:text-4xl">
            Our Core Security &amp; Network Services
          </h2>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            From single-home CCTV setups to multi-building industrial networks, delivered with clean
            cabling and round-the-clock local support.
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
