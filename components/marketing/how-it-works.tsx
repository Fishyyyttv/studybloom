import { GlassPanel } from "@/components/marketing/glass-panel";
import { SectionHeading } from "@/components/marketing/section-heading";
import { journeySteps } from "@/lib/landing-content";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start"
    >
      <SectionHeading
        eyebrow="How It Works"
        title="A study system that starts with trust and ends with momentum."
        description="The product flow is designed to feel effortless: verify, match, collaborate, reflect, and come back stronger for the next session."
      />

      <div className="grid gap-4">
        {journeySteps.map((step, index) => (
          <GlassPanel key={step.title} className="rounded-[28px] p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent/14 text-sm font-semibold text-accent">
                  0{index + 1}
                </div>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
                    {step.description}
                  </p>
                </div>
              </div>
              <div className="rounded-full border border-white/8 bg-white/4 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-muted">
                {step.outcome}
              </div>
            </div>
          </GlassPanel>
        ))}
      </div>
    </section>
  );
}
