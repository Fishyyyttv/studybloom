import { GlassCard } from "@/components/ui/glass-card";
import { overviewMetrics, roomCards } from "@/lib/content";

export default function AppOverviewPage() {
  return (
    <div className="grid gap-5">
      <section className="grid gap-5 lg:grid-cols-[1.12fr_0.88fr]">
        <GlassCard className="noise-overlay relative overflow-hidden rounded-[34px] p-7">
          <div className="absolute right-[-3rem] top-[-3rem] h-44 w-44 rounded-full bg-accent/14 blur-3xl" />
          <div className="relative">
            <p className="text-xs uppercase tracking-[0.28em] text-accent">
              Overview
            </p>
            <h2 className="display-font mt-4 text-4xl font-semibold tracking-[-0.05em] text-foreground">
              Your next best session is already queued.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-strong">
              The current shell is already structured for real matching,
              authenticated rooms, and live Convex-backed state once your
              backend deployment is connected.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {overviewMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-[24px] border border-white/8 bg-white/4 p-4"
                >
                  <p className="text-xs uppercase tracking-[0.24em] text-muted">
                    {metric.label}
                  </p>
                  <p className="display-font mt-3 text-2xl font-semibold text-foreground">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-xs text-muted">{metric.tone}</p>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>

        <GlassCard className="rounded-[34px] p-6">
          <p className="text-xs uppercase tracking-[0.24em] text-accent">
            Session pulse
          </p>
          <div className="mt-5 space-y-4">
            <div className="rounded-[24px] border border-white/8 bg-white/4 p-4">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-semibold text-foreground">
                  Match confidence
                </p>
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-black">
                  High
                </span>
              </div>
              <div className="mt-4 h-2 rounded-full bg-white/8">
                <div className="h-2 w-[86%] rounded-full bg-[linear-gradient(90deg,#1ed760,#8affba)]" />
              </div>
            </div>
            <div className="rounded-[24px] border border-white/8 bg-white/4 p-4">
              <p className="text-sm font-semibold text-foreground">
                Whiteboard history
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Free tier keeps recent boards. Pro can unlock unlimited archive
                snapshots and replay.
              </p>
            </div>
            <div className="rounded-[24px] border border-white/8 bg-white/4 p-4">
              <p className="text-sm font-semibold text-foreground">
                Convex status
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Client provider wiring is active. Once `npx convex dev` is
                running with your Clerk issuer configured, live queries can
                drive this dashboard.
              </p>
            </div>
          </div>
        </GlassCard>
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        {roomCards.map((room) => (
          <GlassCard key={room.title} className="rounded-[30px] p-6">
            <p className="text-xs uppercase tracking-[0.24em] text-accent">
              {room.status}
            </p>
            <h3 className="display-font mt-4 text-2xl font-semibold tracking-tight text-foreground">
              {room.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted-strong">
              {room.copy}
            </p>
          </GlassCard>
        ))}
      </section>
    </div>
  );
}
