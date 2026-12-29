"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Eye, Moon, Radio, ShieldCheck, Sparkles } from "lucide-react";

type StageMode = "live" | "night" | "scan";

export function HeroCameraStage() {
  const [mode, setMode] = useState<StageMode>("live");
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({
      rx: -ny * 7,
      ry: nx * 9,
      px: nx * 12,
      py: ny * 10,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, px: 0, py: 0 });
  };

  const isNight = mode === "night";
  const isScan = mode === "scan";

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden rounded-3xl border border-slate-800 bg-[#070d19] p-4 shadow-[0_30px_80px_rgba(7,12,24,0.28)] sm:p-5"
    >
      {/* Top Telemetry Bar */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3 py-1">
          <Radio
            className={`h-3.5 w-3.5 animate-pulse ${
              isNight ? "text-emerald-400" : "text-[#00a3ff]"
            }`}
          />
          <span className="font-mono text-[11px] font-medium text-slate-200">
            {isNight
              ? "IR NIGHT VISION • ACTIVE"
              : isScan
                ? "AI MOTION SCAN • LOCKED"
                : "4K OPTICS • 3D INTERACTIVE"}
          </span>
        </div>

        <span className="rounded-full border border-[#00a3ff]/35 bg-[#00a3ff]/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#7dd3fc]">
          PTZ + BULLET RIG
        </span>
      </div>

      {/* 3D Perspective Hardware Viewport */}
      <div
        className="relative my-3 flex h-[310px] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#070d19] sm:h-[370px]"
        style={{ perspective: "1200px" }}
      >
        {/* Subtle radial glow behind hardware */}
        <div
          className={`pointer-events-none absolute h-64 w-64 rounded-full blur-[70px] transition-colors duration-500 ${
            isNight ? "bg-emerald-500/25" : "bg-[#00a3ff]/25"
          }`}
          style={{
            transform: `translate3d(${tilt.px * 1.4}px, ${tilt.py * 1.4}px, 0)`,
          }}
        />

        {/* 3D Tilting Camera Image Layer */}
        <div
          className="relative h-full w-full transition-transform duration-200 ease-out will-change-transform"
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.03)`,
          }}
        >
          <Image
            src="/images/hero-cameras.jpg"
            alt="TECH EYES Flagship PTZ Dome and Bullet Security Cameras"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={`object-contain transition-all duration-500 ${
              isNight ? "brightness-110 contrast-125 hue-rotate-[55deg]" : ""
            }`}
          />

          {/* Animated Laser Scan Sweep in Scan Mode */}
          {isScan && (
            <div className="animate-scan-sweep pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-[#00a3ff]/35 to-transparent" />
          )}
        </div>

        {/* Floating HUD Badges (layered in front with parallax) */}
        <div
          className="pointer-events-none absolute left-3 top-4 hidden rounded-2xl border border-white/15 bg-[#0a1324]/85 px-3.5 py-2.5 shadow-xl transition-transform duration-200 sm:block"
          style={{
            transform: `translate3d(${tilt.px * 0.7}px, ${tilt.py * 0.7}px, 0)`,
          }}
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#00a3ff]/20 text-[#38bdf8]">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">24/7 Live View</p>
              <p className="font-mono text-[10px] text-slate-400">Mobile &amp; NVR Sync</p>
            </div>
          </div>
        </div>

        <div
          className="pointer-events-none absolute bottom-4 right-3 hidden rounded-2xl border border-white/15 bg-[#0a1324]/85 px-3.5 py-2.5 shadow-xl transition-transform duration-200 sm:block"
          style={{
            transform: `translate3d(${-tilt.px * 0.6}px, ${-tilt.py * 0.6}px, 0)`,
          }}
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563eb]/25 text-[#60c5ff]">
              <Eye className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">4K Color Night Vision</p>
              <p className="font-mono text-[10px] text-slate-400">Smart AI Detection</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mode Switcher Bar */}
      <div className="relative z-20 mx-auto flex w-fit flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/15 bg-black/60 p-1">
        <button
          type="button"
          onClick={() => setMode("live")}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
            mode === "live"
              ? "bg-[#0077ff] text-white shadow-[0_0_16px_rgba(0,119,255,0.6)]"
              : "text-slate-300 hover:text-white"
          }`}
        >
          <Eye className="h-3.5 w-3.5" />
          3D Optics
        </button>
        <button
          type="button"
          onClick={() => setMode("night")}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
            mode === "night"
              ? "bg-emerald-500 text-white shadow-[0_0_16px_rgba(16,185,129,0.6)]"
              : "text-slate-300 hover:text-white"
          }`}
        >
          <Moon className="h-3.5 w-3.5" />
          Night IR
        </button>
        <button
          type="button"
          onClick={() => setMode("scan")}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
            mode === "scan"
              ? "bg-[#2563eb] text-white shadow-[0_0_16px_rgba(37,99,235,0.6)]"
              : "text-slate-300 hover:text-white"
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          AI Scan
        </button>
      </div>
    </div>
  );
}
