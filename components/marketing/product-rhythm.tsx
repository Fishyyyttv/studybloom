import { GlassCard } from "@/components/ui/glass-card";
import { rhythmSteps } from "@/lib/content";

export function ProductRhythm() {
  return (
    <section
      id="flow"
      className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start"
    >
      <div className="max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
          Product Rhythm
        </p>
        <h2 className="display-font mt-4 text-4xl font-semibold tracking-[-0.05em] text-foreground sm:text-5xl">
          The loop is built around better study energy, not just feature count.
        </h2>
        <p className="mt-5 text-base leading-8 text-muted sm:text-lg">
          Verification sets trust. Matching creates relevance. Rooms create real
          action. Cooldown keeps the whole system sustainable.
        </p>
      </div>

      <div className="grid gap-4">
        {rhythmSteps.map((step, index) => (
          <GlassCard key={step.title} className="rounded-[30px] p-6 sm:p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent/14 text-sm font-semibold text-accent">
                  0{index + 1}
                </div>
                <div>
                  <h3 className="display-font text-2xl font-semibold tracking-tight text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted-strong">
                    {step.copy}
                  </p>
                </div>
              </div>
              <div className="rounded-full border border-white/8 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-muted">
                {step.tag}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
