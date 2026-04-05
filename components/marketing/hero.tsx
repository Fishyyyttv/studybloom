import { GlassPanel } from "@/components/marketing/glass-panel";
import { heroHighlights } from "@/lib/landing-content";

export function Hero() {
  return (
    <section className="grid gap-10 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
      <div className="max-w-3xl">
        <div className="glass-chip inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-foreground/88">
          <span className="h-2 w-2 rounded-full bg-accent" />
          Verified Gmail beta access
        </div>

        <h1 className="mt-6 text-5xl font-semibold tracking-[-0.04em] text-foreground sm:text-6xl lg:text-7xl">
          Study better with people who match your pace.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
          StudyBloom helps students discover compatible study circles, jump into
          native collaboration rooms, and keep their momentum through healthy,
          gamified routines.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#platform"
            className="flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-black transition-transform duration-300 hover:-translate-y-0.5"
          >
            Explore the platform
          </a>
          <a
            href="#how-it-works"
            className="glass-chip flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-foreground"
          >
            See the flow
          </a>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          {heroHighlights.map((highlight) => (
            <GlassPanel key={highlight.title} className="rounded-[24px] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
                {highlight.label}
              </p>
              <h2 className="mt-3 text-lg font-semibold tracking-tight text-foreground">
                {highlight.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                {highlight.description}
              </p>
            </GlassPanel>
          ))}
        </div>
      </div>

      <div className="relative">
        <div className="absolute inset-6 rounded-[38px] bg-accent/12 blur-3xl" />
        <GlassPanel className="relative overflow-hidden rounded-[36px] p-6 sm:p-7">
          <div className="subtle-grid pointer-events-none absolute inset-0 opacity-45" />

          <div className="relative space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Match preview
                </p>
                <p className="text-sm text-muted">
                  Course overlap, schedule fit, and learning pace in one glance.
                </p>
              </div>
              <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-accent">
                AI assisted
              </span>
            </div>

            <div className="grid gap-4">
              <GlassPanel className="rounded-[28px] p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Bio 212 evening circle
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      Tue and Thu, 7:30 PM to 9:00 PM
                    </p>
                  </div>
                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-black">
                    Strong fit
                  </span>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/8 bg-white/4 p-3">
                    <p className="text-xs uppercase tracking-[0.24em] text-muted">
                      Pace
                    </p>
                    <p className="mt-2 text-sm font-medium text-foreground">
                      Structured + steady
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/8 bg-white/4 p-3">
                    <p className="text-xs uppercase tracking-[0.24em] text-muted">
                      Group vibe
                    </p>
                    <p className="mt-2 text-sm font-medium text-foreground">
                      Quiet focus
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/8 bg-white/4 p-3">
                    <p className="text-xs uppercase tracking-[0.24em] text-muted">
                      Note style
                    </p>
                    <p className="mt-2 text-sm font-medium text-foreground">
                      Shared summaries
                    </p>
                  </div>
                </div>
              </GlassPanel>

              <div className="grid gap-4 sm:grid-cols-2">
                <GlassPanel className="rounded-[28px] p-5">
                  <p className="text-sm font-semibold text-foreground">
                    Native study room
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    Video, voice, whiteboard, and collaborative notes stay in a
                    single focused room.
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                    <span className="text-sm text-foreground">4 seats active</span>
                  </div>
                </GlassPanel>

                <GlassPanel className="rounded-[28px] p-5">
                  <p className="text-sm font-semibold text-foreground">
                    Momentum loop
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    Attendance streaks, recovery nudges, and cooldown mini-games
                    keep sessions sustainable.
                  </p>
                  <div className="mt-4 inline-flex rounded-full bg-white/4 px-3 py-1.5 text-sm text-accent">
                    14 day focus streak
                  </div>
                </GlassPanel>
              </div>
            </div>
          </div>
        </GlassPanel>
      </div>
    </section>
  );
}
