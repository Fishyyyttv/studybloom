"use client";

import { useState } from "react";
import { ArrowUpRight, Orbit, Sparkles, Waves } from "lucide-react";
import { previewModes } from "@/lib/content";

export function BloomHero() {
  const [activeMode, setActiveMode] = useState<(typeof previewModes)[number]>(
    previewModes[0],
  );
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.5 });

  const rotateY = (pointer.x - 0.5) * 14;
  const rotateX = (0.5 - pointer.y) * 12;

  return (
    <div
      className="relative"
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        setPointer({ x, y });
      }}
      onPointerLeave={() => setPointer({ x: 0.5, y: 0.5 })}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(30,215,96,0.18),transparent_48%)] blur-3xl" />

      <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-4 shadow-[0_40px_120px_-45px_rgba(0,0,0,0.95)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(255,255,255,0.09),transparent_20%),radial-gradient(circle_at_85%_20%,rgba(30,215,96,0.14),transparent_26%),linear-gradient(140deg,rgba(255,255,255,0.03),transparent_45%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.05)_38%,transparent_58%)] opacity-60" />

        <div className="relative flex flex-wrap gap-2 pb-4">
          {previewModes.map((mode) => {
            const isActive = activeMode.id === mode.id;

            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setActiveMode(mode)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-accent text-black"
                    : "glass-chip text-muted hover:text-foreground"
                }`}
              >
                {mode.title}
              </button>
            );
          })}
        </div>

        <div
          className="relative h-[34rem] rounded-[32px] border border-white/8 bg-[#050505] p-4 sm:p-5"
          style={{
            transform: `perspective(1400px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
            transformStyle: "preserve-3d",
            transition: "transform 180ms ease-out",
          }}
        >
          <div
            className="pointer-events-none absolute inset-0 rounded-[32px] opacity-70"
            style={{
              background: `radial-gradient(circle at ${pointer.x * 100}% ${pointer.y * 100}%, rgba(255,255,255,0.11), transparent 22%)`,
            }}
          />
          <div className="pointer-events-none absolute inset-0 rounded-[32px] bg-[radial-gradient(circle_at_top,rgba(30,215,96,0.16),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent_36%)]" />
          <div className="grid-fade pointer-events-none absolute inset-0 opacity-40" />

          <div className="absolute left-1/2 top-1/2 h-[19rem] w-[19rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/8" />
          <div className="absolute left-1/2 top-1/2 h-[27rem] w-[27rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/6" />
          <div className="absolute left-1/2 top-1/2 h-[9rem] w-[9rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/14 blur-3xl" />
          <div className="absolute left-[18%] top-[16%] h-20 w-20 rounded-full bg-white/8 blur-2xl" />
          <div className="absolute bottom-[12%] right-[12%] h-28 w-28 rounded-full bg-accent/14 blur-3xl" />

          {activeMode.nodes.map((node, index) => (
            <div
              key={node.label}
              className={`absolute rounded-full border px-3 py-2 text-xs font-semibold shadow-[0_18px_50px_-30px_rgba(0,0,0,0.95)] transition-transform ${
                index === 0
                  ? "animate-glow border-accent/40 bg-accent text-black"
                  : "border-white/10 bg-black/60 text-foreground backdrop-blur-xl"
              }`}
              style={{
                left: node.left,
                top: node.top,
                transform: `translateZ(${index === 0 ? 60 : 20}px)`,
              }}
            >
              {node.label}
            </div>
          ))}

          <div className="absolute left-4 top-4 w-[16rem] rounded-[24px] border border-white/10 bg-black/55 p-4 backdrop-blur-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-accent">
                  Match pulse
                </p>
                <h3 className="display-font mt-3 text-xl font-semibold tracking-tight text-foreground">
                  {activeMode.groupName}
                </h3>
              </div>
              <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-black">
                {activeMode.fit}
              </span>
            </div>

            <p className="mt-3 text-sm leading-6 text-muted-strong">
              {activeMode.summary}
            </p>

            <div className="mt-4 space-y-3">
              {activeMode.bars.map((bar) => (
                <div key={bar.label}>
                  <div className="mb-1 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-muted">
                    <span>{bar.label}</span>
                    <span className="text-foreground">{bar.value}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/8">
                    <div
                      className="h-1.5 rounded-full bg-[linear-gradient(90deg,#1ed760,#92ffc1)]"
                      style={{ width: `${bar.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute bottom-4 left-4 rounded-[24px] border border-white/10 bg-black/60 p-4 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/14 text-accent">
                <Orbit className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-muted">
                  Session geometry
                </p>
                <p className="text-sm font-semibold text-foreground">
                  {activeMode.schedule}
                </p>
              </div>
            </div>
          </div>

          <div className="absolute bottom-4 right-4 w-[14rem] rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgba(30,215,96,0.18),rgba(255,255,255,0.04))] p-4 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-black/30 text-accent">
                <Waves className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-black/60">
                  Room feel
                </p>
                <p className="text-sm font-semibold text-black">{activeMode.room}</p>
              </div>
            </div>
            <p className="mt-3 text-sm font-medium text-black/80">
              {activeMode.pace}
            </p>
          </div>

          <div className="absolute right-4 top-4 w-[13rem] rounded-[24px] border border-white/10 bg-black/55 p-4 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-accent">
              <Sparkles className="h-4 w-4" />
              <p className="text-[11px] uppercase tracking-[0.28em]">
                Pro insight
              </p>
            </div>
            <p className="display-font mt-3 text-2xl font-semibold tracking-tight text-foreground">
              Pace-aware
            </p>
            <p className="mt-2 text-sm leading-6 text-muted-strong">
              This circle moves in a way that actually feels sustainable.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-sm text-foreground">
              Explain match <ArrowUpRight className="h-4 w-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
