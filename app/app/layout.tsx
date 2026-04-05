import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { AppShell } from "@/components/app/app-shell";
import { GlassCard } from "@/components/ui/glass-card";
import { getAccessLabel, getPrimaryEmail, isVerifiedGmailUser } from "@/lib/auth";
import { clerkConfigured } from "@/lib/env";

export default async function ProtectedAppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  if (!clerkConfigured) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-5xl items-center px-6 py-10 sm:px-10">
        <GlassCard className="w-full rounded-[36px] p-8 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Auth setup required
          </p>
          <h1 className="display-font mt-4 text-4xl font-semibold tracking-[-0.05em] text-foreground">
            Add Clerk keys to unlock the protected app shell.
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-strong">
            The route protection, Gmail verification gate, and provider wiring
            are already in the repo. The only missing piece is your real Clerk
            environment.
          </p>
        </GlassCard>
      </main>
    );
  }

  const session = await auth();

  if (!session.userId) {
    return session.redirectToSignIn();
  }

  const user = await currentUser();

  if (!isVerifiedGmailUser(user)) {
    redirect("/account-access");
  }

  return (
    <AppShell
      user={{
        name: user?.fullName || user?.firstName || "Student",
        email: getPrimaryEmail(user),
        accessLabel: getAccessLabel(getPrimaryEmail(user)),
      }}
    >
      {children}
    </AppShell>
  );
}
