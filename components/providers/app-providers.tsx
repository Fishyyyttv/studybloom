"use client";

import type { ReactNode } from "react";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/ui/themes";
import { ConvexClientProvider } from "@/components/providers/convex-client-provider";
import { clerkClientConfigured } from "@/lib/env";

export function AppProviders({ children }: { children: ReactNode }) {
  if (!clerkClientConfigured) {
    return <>{children}</>;
  }

  return (
    <ClerkProvider
      afterSignOutUrl="/"
      appearance={{
        theme: dark,
        variables: {
          colorPrimary: "#1ed760",
          colorBackground: "#080808",
          colorForeground: "#f5f7f6",
          colorMutedForeground: "#93a199",
          colorInput: "#101010",
          colorInputForeground: "#f5f7f6",
          borderRadius: "1.15rem",
        },
        elements: {
          card: "glass-card border-white/10 shadow-none",
          formButtonPrimary:
            "bg-[#1ed760] text-black hover:bg-[#2cff7e] shadow-none",
          footerActionLink: "text-[#1ed760] hover:text-[#2cff7e]",
        },
      }}
    >
      <ConvexClientProvider>{children}</ConvexClientProvider>
    </ClerkProvider>
  );
}
