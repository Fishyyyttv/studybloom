import Link from "next/link";
import { currentUser } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { GlassCard } from "@/components/ui/glass-card";
import { getPrimaryEmail, isVerifiedGmailUser } from "@/lib/auth";
import { clerkConfigured } from "@/lib/env";

export default async function AccountAccessPage() {
  const user = clerkConfigured ? await currentUser() : null;

  if (isVerifiedGmailUser(user)) {
    redirect("/app");
  }

  const email = getPrimaryEmail(user);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl items-center px-6 py-10 sm:px-10">
      <GlassCard className="w-full rounded-[36px] p-8 sm:p-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
              Access required
            </p>
            <h1 className="display-font mt-4 text-4xl font-semibold tracking-[-0.05em] text-foreground">
              This beta currently opens with a verified Gmail account.
            </h1>
            <p className="mt-5 text-sm leading-7 text-muted-strong">
              {email
                ? `Your current primary email is ${email}.`
                : "We could not find a verified primary email on this account."}{" "}
              To enter the app, make sure your primary verified email is a
              `gmail.com` address in Clerk.
            </p>
          </div>
          {clerkConfigured && user ? <UserButton /> : null}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-[24px] border border-white/8 bg-white/4 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-muted">
              Requirement 1
            </p>
            <p className="mt-3 text-sm font-semibold text-foreground">
              Primary email must be verified
            </p>
          </div>
          <div className="rounded-[24px] border border-white/8 bg-white/4 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-muted">
              Requirement 2
            </p>
            <p className="mt-3 text-sm font-semibold text-foreground">
              Domain must be `gmail.com`
            </p>
          </div>
          <div className="rounded-[24px] border border-white/8 bg-white/4 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-muted">
              Requirement 3
            </p>
            <p className="mt-3 text-sm font-semibold text-foreground">
              Convex session wiring must be active
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/sign-in"
            className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-black"
          >
            Switch account
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-foreground"
          >
            Back to landing
          </Link>
        </div>
      </GlassCard>
    </main>
  );
}
