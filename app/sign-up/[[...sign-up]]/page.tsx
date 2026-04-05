import Link from "next/link";
import { SignUp } from "@clerk/nextjs";
import { GlassCard } from "@/components/ui/glass-card";
import { clerkClientConfigured } from "@/lib/env";

export default function SignUpPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-6 py-10 sm:px-10">
      <div className="grid w-full gap-6 lg:grid-cols-[0.92fr_1.08fr]">
        <GlassCard className="rounded-[34px] p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Join the beta
          </p>
          <h1 className="display-font mt-4 text-4xl font-semibold tracking-[-0.05em] text-foreground">
            Build your study identity with a verified Gmail account.
          </h1>
          <p className="mt-5 text-sm leading-7 text-muted-strong">
            Access is intentionally narrow for the beta. We currently admit
            users whose primary verified email uses `gmail.com`, so the launch
            flow stays simple while we build the product.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[24px] border border-white/8 bg-white/4 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-muted">
                Matching
              </p>
              <p className="mt-3 text-sm font-semibold text-foreground">
                Pace-aware groups
              </p>
            </div>
            <div className="rounded-[24px] border border-white/8 bg-white/4 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-muted">
                Rooms
              </p>
              <p className="mt-3 text-sm font-semibold text-foreground">
                Native collaboration
              </p>
            </div>
          </div>
          <Link
            href="/sign-in"
            className="mt-8 inline-flex rounded-full border border-white/10 px-4 py-2 text-sm text-foreground transition-colors hover:bg-white/6"
          >
            Already have an account?
          </Link>
        </GlassCard>

        <div className="flex items-center justify-center">
          {clerkClientConfigured ? (
            <SignUp />
          ) : (
            <GlassCard className="w-full max-w-md rounded-[30px] p-6">
              <p className="text-sm leading-7 text-muted-strong">
                Add your Clerk publishable and secret keys to `.env.local` to
                enable sign-up.
              </p>
            </GlassCard>
          )}
        </div>
      </div>
    </main>
  );
}
