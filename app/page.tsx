import { auth } from "@clerk/nextjs/server";
import { LandingPage } from "@/components/marketing/landing-page";
import { clerkConfigured } from "@/lib/env";

export default async function Home() {
  const userId = clerkConfigured ? (await auth()).userId : null;

  return <LandingPage signedIn={Boolean(userId)} />;
}
