"use client";

import React, { useState, useEffect } from "react";
import { Phone, Menu, X, ShieldCheck, MessageCircle } from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "@/data/company";
import { TechEyesLogo } from "./TechEyesLogo";

interface NavbarProps {
  onOpenSurvey: () => void;
}

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Brands", href: "#brands" },
  { label: "Tech Demo", href: "#tech-demo" },
  { label: "Cost Estimator", href: "#estimator" },
  { label: "Industries", href: "#industries" },
  { label: "AMC Plans", href: "#amc" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ onOpenSurvey }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#05080f]/85 py-3 shadow-[0_10px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl"
          : "bg-gradient-to-b from-[#05080f]/90 to-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" aria-label="TECH EYES Home">
          <TechEyesLogo showSubtext />
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-[#00a3ff]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={onOpenSurvey}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#00a3ff]/40 bg-[#0b1528]/80 px-3.5 py-2 text-xs font-semibold text-[#60c5ff] transition-all hover:border-[#00a3ff] hover:bg-[#00a3ff]/15 hover:text-white"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Free Survey
          </button>

          <a
            href={COMPANY.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00a3ff] to-[#2563eb] px-4 py-2 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,163,255,0.45)] transition-all hover:scale-[1.03] hover:shadow-[0_0_32px_rgba(0,163,255,0.7)]"
          >
            <Phone className="h-4 w-4" />
            <span>{COMPANY.phoneDisplay}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-white/10 bg-[#060a14]/95 px-4 pb-6 pt-3 backdrop-blur-2xl lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/5 hover:text-[#00a3ff]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00a3ff] to-[#2563eb] px-3 py-2.5 text-sm font-semibold text-white"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
            <a
              href={buildWhatsAppUrl("Hello TECH EYES, I would like a free CCTV & security consultation.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3 py-2.5 text-sm font-semibold text-emerald-300"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
