import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles, Waves, Waypoints } from "lucide-react";
import { BloomHero } from "@/components/marketing/bloom-hero";
import { Footer } from "@/components/marketing/footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { GlassCard } from "@/components/ui/glass-card";
import { landingBeats, landingMetrics, landingStack } from "@/lib/content";

export function LandingPage({ signedIn }: { signedIn: boolean }) {
  return (
    <div className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-[-20rem] -z-10 h-[52rem] bg-[radial-gradient(circle_at_top,rgba(30,215,96,0.22),transparent_58%)] blur-3xl" />
      <div className="pointer-events-none absolute left-[-12rem] top-[32rem] -z-10 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.12),transparent_62%)] blur-3xl" />
      <div className="pointer-events-none absolute right-[-12rem] top-[8rem] -z-10 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(30,215,96,0.16),transparent_58%)] blur-3xl" />

      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 pb-14 pt-5 sm:px-10 lg:px-12">
        <SiteHeader signedIn={signedIn} />

        <main className="flex flex-1 flex-col gap-24 pb-14 pt-10">
          <section className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="relative max-w-3xl">
              <div className="glass-chip inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-foreground/90">
                <Sparkles className="h-4 w-4 text-accent" />
                Gmail beta access. Native rooms. Matching that actually explains itself.
              </div>

              <div className="pointer-events-none absolute -left-6 top-16 hidden text-[11rem] font-semibold uppercase tracking-[-0.1em] text-white/[0.03] lg:block">
                Bloom
              </div>

              <h1 className="display-font relative mt-8 text-5xl font-semibold leading-[0.96] tracking-[-0.08em] text-foreground sm:text-6xl lg:text-[5.5rem]">
                Stop throwing students into random group chats and calling it a
                platform.
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-strong sm:text-xl">
                StudyBloom is a premium study layer for focused learners:
                verified access, better-fit circles, live collaboration rooms,
                and recovery loops that make consistency feel sustainable.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={signedIn ? "/app" : "/sign-up"}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-black transition-transform duration-300 hover:-translate-y-0.5"
                >
                  {signedIn ? "Open the app" : "Get verified"}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <a
                  href="#beats"
                  className="glass-chip inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-foreground"
                >
                  See the product rhythm
                </a>
              </div>
            </div>

            <BloomHero />
          </section>

          <section className="glass-card rounded-[30px] px-5 py-5 sm:px-6">
            <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                  Why it lands harder
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-strong">
                  The platform is framed as an actual system for student
                  momentum, not a generic social app with academic labels pasted
                  on top.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {landingMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-[24px] border border-white/8 bg-white/4 px-4 py-4"
                  >
                    <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
                      {metric.label}
                    </p>
                    <p className="display-font mt-3 text-3xl font-semibold tracking-tight text-foreground">
                      {metric.value}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {metric.copy}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="beats" className="grid gap-5">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
                Three Beats
              </p>
              <h2 className="display-font mt-4 text-4xl font-semibold tracking-[-0.06em] text-foreground sm:text-5xl">
                The whole landing page should feel like the product already has a pulse.
              </h2>
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
              {landingBeats.map((beat, index) => {
                const icons = [ShieldCheck, Waypoints, Waves];
                const Icon = icons[index];

                return (
                  <GlassCard
                    key={beat.index}
                    className={`rounded-[34px] p-7 ${
                      index === 1 ? "lg:translate-y-10" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-6">
                      <div className="display-font text-6xl font-semibold tracking-[-0.08em] text-white/12">
                        {beat.index}
                      </div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/14 text-accent">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    <h3 className="display-font mt-8 text-3xl font-semibold tracking-[-0.05em] text-foreground">
                      {beat.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-muted-strong">
                      {beat.copy}
                    </p>
                    <p className="mt-6 text-sm font-semibold text-accent">
                      {beat.detail}
                    </p>
                  </GlassCard>
                );
              })}
            </div>
          </section>

          <section
            id="stack"
            className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start"
          >
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
                Product Stack
              </p>
              <h2 className="display-font mt-4 text-4xl font-semibold tracking-[-0.06em] text-foreground sm:text-5xl">
                This is a sharper foundation for what comes next.
              </h2>
              <p className="mt-5 text-base leading-8 text-muted-strong sm:text-lg">
                Clerk and Convex are already wired into the architecture, so the
                next step is turning the strongest parts of the product into live
                flows instead of static previews.
              </p>
            </div>

            <div className="grid gap-4">
              {landingStack.map((item, index) => (
                <GlassCard
                  key={item.title}
                  className={`rounded-[30px] p-6 sm:p-7 ${
                    index % 2 === 1 ? "lg:ml-10" : ""
                  }`}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
                        {item.label}
                      </p>
                      <h3 className="display-font mt-3 text-2xl font-semibold tracking-[-0.04em] text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-strong">
                        {item.copy}
                      </p>
                    </div>
                    <div className="rounded-full border border-white/8 bg-white/4 px-4 py-2 text-xs uppercase tracking-[0.22em] text-muted">
                      Layer {index + 1}
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </section>

          <section id="cta" className="relative">
            <GlassCard className="relative overflow-hidden rounded-[40px] px-7 py-9 sm:px-10 sm:py-11">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(30,215,96,0.16),transparent_24%),linear-gradient(120deg,rgba(255,255,255,0.03),transparent_38%)]" />
              <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
                <div className="max-w-3xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
                    Ready To Ship Further
                  </p>
                  <h2 className="display-font mt-4 text-4xl font-semibold tracking-[-0.06em] text-foreground sm:text-5xl">
                    The landing page now feels more intentional. The next slice is making onboarding and matching real.
                  </h2>
                  <p className="mt-5 text-sm leading-7 text-muted-strong">
                    The app shell, auth routes, and Convex scaffolding are
                    already in place behind this. We can now put our energy into
                    product behavior instead of presentation debt.
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <Link
                    href={signedIn ? "/app" : "/sign-up"}
                    className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-black"
                  >
                    {signedIn ? "Enter StudyBloom" : "Start with verification"}
                  </Link>
                  <Link
                    href="/sign-in"
                    className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-foreground"
                  >
                    Existing account sign-in
                  </Link>
                </div>
              </div>
            </GlassCard>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}
