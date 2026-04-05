import Link from "next/link";
import { SignIn } from "@clerk/nextjs";
import { GlassCard } from "@/components/ui/glass-card";
import { clerkClientConfigured } from "@/lib/env";

export default function SignInPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-6 py-10 sm:px-10">
      <div className="grid w-full gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <GlassCard className="rounded-[34px] p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Welcome back
          </p>
          <h1 className="display-font mt-4 text-4xl font-semibold tracking-[-0.05em] text-foreground">
            Get back into the right study room.
          </h1>
          <p className="mt-5 text-sm leading-7 text-muted-strong">
            StudyBloom currently uses verified Gmail accounts for beta access.
            Sign in with the Gmail address you want tied to your study identity.
          </p>
          <div className="mt-8 space-y-3 text-sm text-muted">
            <p>1. Verify your primary email</p>
            <p>2. Confirm it uses `gmail.com`</p>
            <p>3. Enter the protected app shell</p>
          </div>
          <Link
            href="/"
            className="mt-8 inline-flex rounded-full border border-white/10 px-4 py-2 text-sm text-foreground transition-colors hover:bg-white/6"
          >
            Back to landing
          </Link>
        </GlassCard>

        <div className="flex items-center justify-center">
          {clerkClientConfigured ? (
            <SignIn />
          ) : (
            <GlassCard className="w-full max-w-md rounded-[30px] p-6">
              <p className="text-sm leading-7 text-muted-strong">
                Add your Clerk publishable and secret keys to `.env.local` to
                enable sign-in.
              </p>
            </GlassCard>
          )}
        </div>
      </div>
    </main>
  );
}
