import { GlassPanel } from "@/components/marketing/glass-panel";
import { SectionHeading } from "@/components/marketing/section-heading";
import { pricingTiers } from "@/lib/landing-content";

export function Pricing() {
  return (
    <section
      id="pricing"
      className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start"
    >
      <SectionHeading
        eyebrow="Pricing"
        title="Freemium by default. Pro when students want more control."
        description="The platform can launch with a generous free tier while reserving advanced AI matching, richer collaboration history, and collectible status layers for Pro subscribers."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {pricingTiers.map((tier) => (
          <GlassPanel
            key={tier.name}
            className={`rounded-[32px] p-6 sm:p-7 ${
              tier.featured ? "ring-1 ring-accent/30" : ""
            }`}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-2xl font-semibold tracking-tight text-foreground">
                  {tier.name}
                </p>
                <p className="mt-2 text-sm text-muted">{tier.description}</p>
              </div>
              {tier.featured ? (
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-black">
                  Pro
                </span>
              ) : null}
            </div>

            <div className="mt-6 flex items-end gap-2">
              <span className="text-4xl font-semibold tracking-tight text-foreground">
                {tier.price}
              </span>
              <span className="pb-1 text-sm text-muted">{tier.caption}</span>
            </div>

            <ul className="mt-6 space-y-3 text-sm text-foreground/88">
              {tier.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </GlassPanel>
        ))}
      </div>
    </section>
  );
}
