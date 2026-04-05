"use client";

import { useMemo, useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { matchmakerDeck } from "@/lib/content";

const paceFilters = ["All", "Structured", "Fast", "Talk-through"] as const;

export function MatchmakerView() {
  const [selectedPace, setSelectedPace] =
    useState<(typeof paceFilters)[number]>("All");

  const deck = useMemo(() => {
    if (selectedPace === "All") {
      return matchmakerDeck;
    }

    return matchmakerDeck.filter((item) => item.pace === selectedPace);
  }, [selectedPace]);

  return (
    <div className="grid gap-5">
      <GlassCard className="rounded-[34px] p-7">
        <p className="text-xs uppercase tracking-[0.28em] text-accent">
          Matchmaker
        </p>
        <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="display-font text-4xl font-semibold tracking-[-0.05em] text-foreground">
              Tune the kind of study energy you actually want.
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted-strong">
              This is where the AI layer will eventually rank group fit using
              Convex-backed student profiles and preference signals.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {paceFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedPace(filter)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  selectedPace === filter
                    ? "bg-accent text-black"
                    : "glass-chip text-muted hover:text-foreground"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </GlassCard>

      <div className="grid gap-5 xl:grid-cols-3">
        {deck.map((match) => (
          <GlassCard key={match.title} className="rounded-[30px] p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-accent">
                  {match.window}
                </p>
                <h3 className="display-font mt-4 text-2xl font-semibold tracking-tight text-foreground">
                  {match.title}
                </h3>
              </div>
              <div className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-black">
                {match.fit}% fit
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {match.courses.map((course) => (
                <span
                  key={course}
                  className="rounded-full border border-white/8 bg-white/4 px-3 py-1 text-xs text-foreground"
                >
                  {course}
                </span>
              ))}
            </div>

            <div className="mt-5 space-y-3 text-sm text-muted-strong">
              <p>Pace: {match.pace}</p>
              <p>Vibe: {match.vibe}</p>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
