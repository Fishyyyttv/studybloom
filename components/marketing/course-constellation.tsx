"use client";

import { useState } from "react";
import { BrainCircuit, Clock3, UsersRound } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { previewModes } from "@/lib/content";

export function CourseConstellation() {
  const [activeMode, setActiveMode] = useState<(typeof previewModes)[number]>(
    previewModes[0],
  );

  return (
    <GlassCard className="noise-overlay glow-border relative overflow-hidden rounded-[38px] px-6 py-6 sm:px-7 sm:py-7">
      <div className="grid-fade pointer-events-none absolute inset-0 opacity-40" />
      <div className="absolute left-[10%] top-[16%] h-28 w-28 rounded-full bg-accent/14 blur-3xl" />
      <div className="absolute bottom-[12%] right-[8%] h-32 w-32 rounded-full bg-white/10 blur-3xl" />

      <div className="relative flex flex-col gap-6">
        <div className="flex flex-wrap gap-2">
          {previewModes.map((mode) => {
            const isActive = mode.id === activeMode.id;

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

        <div className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="relative flex min-h-[22rem] items-center justify-center overflow-hidden rounded-[30px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.01))]">
            <div className="absolute h-48 w-48 rounded-full border border-white/7" />
            <div className="absolute h-72 w-72 rounded-full border border-white/6" />
            <div className="absolute h-[21rem] w-[21rem] rounded-full border border-accent/10" />

            {activeMode.nodes.map((node, index) => (
              <div
                key={node.label}
                className={`absolute rounded-full border border-white/10 px-3 py-2 text-xs font-medium text-foreground shadow-[0_12px_40px_-22px_rgba(0,0,0,0.9)] ${
                  index === 0 ? "animate-glow bg-accent text-black" : "glass-chip"
                }`}
                style={{
                  left: node.left,
                  top: node.top,
                  animationDelay: `${index * 0.35}s`,
                }}
              >
                {node.label}
              </div>
            ))}

            <div className="absolute h-4 w-4 rounded-full bg-accent animate-glow" />
            <div className="absolute h-28 w-28 rounded-full bg-accent/14 blur-3xl" />
          </div>

          <div className="grid gap-4">
            <GlassCard className="rounded-[28px] p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-accent">
                    Match pulse
                  </p>
                  <h3 className="display-font mt-3 text-2xl font-semibold tracking-tight text-foreground">
                    {activeMode.groupName}
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    {activeMode.summary}
                  </p>
                </div>
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-black">
                  {activeMode.fit}
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {activeMode.bars.map((bar) => (
                  <div key={bar.label}>
                    <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-[0.22em] text-muted">
                      <span>{bar.label}</span>
                      <span className="text-foreground">{bar.value}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/8">
                      <div
                        className="h-2 rounded-full bg-[linear-gradient(90deg,#1ed760,#8affba)]"
                        style={{ width: `${bar.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            <div className="grid gap-4 sm:grid-cols-3">
              <GlassCard className="rounded-[24px] p-4">
                <Clock3 className="h-5 w-5 text-accent" />
                <p className="mt-4 text-sm font-semibold text-foreground">
                  {activeMode.schedule}
                </p>
              </GlassCard>
              <GlassCard className="rounded-[24px] p-4">
                <BrainCircuit className="h-5 w-5 text-accent" />
                <p className="mt-4 text-sm font-semibold text-foreground">
                  {activeMode.pace}
                </p>
              </GlassCard>
              <GlassCard className="rounded-[24px] p-4">
                <UsersRound className="h-5 w-5 text-accent" />
                <p className="mt-4 text-sm font-semibold text-foreground">
                  {activeMode.room}
                </p>
              </GlassCard>
            </div>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
