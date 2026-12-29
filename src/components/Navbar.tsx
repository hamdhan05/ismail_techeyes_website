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
  { label: "Night Vision", href: "#tech-demo" },
  { label: "Quick Enquiry", href: "#enquiry-builder" },
  { label: "Industries", href: "#industries" },
  { label: "AMC Plans", href: "#amc" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ onOpenSurvey }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        scrolled
          ? "border-b border-slate-200/80 bg-white/95 py-3 shadow-[0_10px_30px_rgba(7,12,24,0.08)] backdrop-blur-md"
          : "border-b border-slate-200/50 bg-white/85 py-3.5 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" aria-label="TECH EYES Home">
          <TechEyesLogo variant="light" showSubtext />
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-slate-700 transition-colors hover:text-[#0077ff]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={onOpenSurvey}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-[#0077ff] hover:bg-blue-50 hover:text-[#0077ff]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#0077ff]" />
            Free Survey
          </button>

          <a
            href={COMPANY.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#070c18] via-[#0f1c38] to-[#0077ff] px-4 py-2 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(0,119,255,0.28)] transition hover:scale-[1.02]"
          >
            <Phone className="h-4 w-4 text-[#38bdf8]" />
            <span>{COMPANY.phoneDisplay}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-900 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-slate-200 bg-white px-4 pb-6 pt-3 shadow-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-blue-50 hover:text-[#0077ff]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#070c18] px-3 py-2.5 text-sm font-semibold text-white"
            >
              <Phone className="h-4 w-4 text-[#38bdf8]" />
              Call Now
            </a>
            <a
              href={buildWhatsAppUrl("Hello TECH EYES, I would like a free CCTV & security consultation.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3 py-2.5 text-sm font-semibold text-white"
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
