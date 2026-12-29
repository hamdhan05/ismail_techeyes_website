"use client";

import React from "react";

interface TechEyesLogoProps {
  className?: string;
  showSubtext?: boolean;
}

export function TechEyesLogo({ className = "", showSubtext = false }: TechEyesLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#00a3ff]/40 bg-[#0b1324]/90 shadow-[0_0_20px_rgba(0,163,255,0.28)]">
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-7"
          aria-hidden="true"
        >
          {/* Outer protective cyber-eye contour */}
          <path
            d="M4 24C9.5 14.5 16.5 10.5 24 10.5C31.5 10.5 38.5 14.5 44 24C38.5 33.5 31.5 37.5 24 37.5C16.5 37.5 9.5 33.5 4 24Z"
            stroke="url(#eye-grad)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Optic shutter ring */}
          <circle
            cx="24"
            cy="24"
            r="8.2"
            stroke="#00a3ff"
            strokeWidth="2"
            strokeDasharray="4 2.5"
          />
          {/* Camera iris core */}
          <circle cx="24" cy="24" r="4.2" fill="#00a3ff" />
          {/* Specular lens glint */}
          <circle cx="26" cy="22" r="1.4" fill="#ffffff" />
          <defs>
            <linearGradient id="eye-grad" x1="4" y1="24" x2="44" y2="24" gradientUnits="userSpaceOnUse">
              <stop stopColor="#ffffff" />
              <stop offset="0.5" stopColor="#00a3ff" />
              <stop offset="1" stopColor="#2563eb" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-sans text-lg font-bold tracking-[0.14em] text-white sm:text-xl">
          TECH <span className="text-[#00a3ff]">EYES</span>
        </span>
        {showSubtext && (
          <span className="mt-1 font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
            Security Solutions
          </span>
        )}
      </div>
    </div>
  );
}
