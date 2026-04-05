"use client";

import { useEffect, useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { cooldownModes } from "@/lib/content";

export function CooldownView() {
  const [seconds, setSeconds] = useState(12);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSeconds((current) => (current === 12 ? 1 : current + 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const progress = (seconds / 12) * 100;

  return (
    <div className="grid gap-5">
      <section className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <GlassCard className="rounded-[34px] p-7">
          <p className="text-xs uppercase tracking-[0.28em] text-accent">
            Cooldown
          </p>
          <h2 className="display-font mt-4 text-4xl font-semibold tracking-[-0.05em] text-foreground">
            Recovery is part of the product, not an afterthought.
          </h2>
          <p className="mt-4 text-sm leading-7 text-muted-strong">
            Healthy repetition beats intense chaos. This space is meant for
            coming down cleanly after a heavy session, so students can return
            tomorrow without friction.
          </p>
        </GlassCard>

        <GlassCard className="rounded-[34px] p-7">
          <p className="text-sm font-semibold text-foreground">
            Breathing reset timer
          </p>
          <div className="mt-6 flex items-center justify-center">
            <div
              className="flex h-48 w-48 items-center justify-center rounded-full border border-accent/20 bg-accent/10 text-center"
              style={{
                transform: `scale(${0.82 + progress / 260})`,
                transition: "transform 900ms ease",
              }}
            >
              <div>
                <p className="display-font text-5xl font-semibold text-foreground">
                  {seconds}
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.26em] text-accent">
                  Breathe
                </p>
              </div>
            </div>
          </div>
        </GlassCard>
      </section>

      <section className="grid gap-5 xl:grid-cols-3">
        {cooldownModes.map((mode) => (
          <GlassCard key={mode.title} className="rounded-[30px] p-6">
            <h3 className="display-font text-2xl font-semibold text-foreground">
              {mode.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted-strong">
              {mode.copy}
            </p>
          </GlassCard>
        ))}
      </section>
    </div>
  );
}
