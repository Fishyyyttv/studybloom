import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import {
  Activity,
  Compass,
  Gamepad2,
  Home,
  MessageSquareMore,
  Radio,
} from "lucide-react";
import { appNavigation } from "@/lib/content";

const navIcons = [Home, Compass, Radio, MessageSquareMore, Gamepad2];

export function AppShell({
  children,
  user,
}: {
  children: React.ReactNode;
  user: {
    name: string;
    email: string | null;
    accessLabel: string;
  };
}) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[1600px] gap-6 px-4 py-4 sm:px-6">
      <aside className="glass-card hidden w-[18rem] shrink-0 rounded-[32px] p-5 xl:flex xl:flex-col">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/16 text-sm font-semibold text-accent">
            SB
          </div>
          <div>
            <p className="display-font text-lg font-semibold tracking-tight text-foreground">
              StudyBloom
            </p>
            <p className="text-xs text-muted">Verified study OS</p>
          </div>
        </div>

        <div className="mt-8 rounded-[26px] border border-white/8 bg-white/4 p-4">
          <p className="text-xs uppercase tracking-[0.24em] text-muted">
            Access status
          </p>
          <p className="mt-3 text-sm font-semibold text-foreground">
            {user.name}
          </p>
          <p className="mt-1 text-sm text-muted">{user.accessLabel}</p>
          <p className="mt-3 text-xs text-muted">
            {user.email ?? "Verified email pending"}
          </p>
        </div>

        <nav className="mt-8 flex flex-1 flex-col gap-2">
          {appNavigation.map((item, index) => {
            const Icon = navIcons[index];

            return (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-[22px] border border-transparent px-4 py-4 transition-all hover:border-white/8 hover:bg-white/4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/4 text-muted transition-colors group-hover:text-accent">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {item.label}
                    </p>
                    <p className="text-xs text-muted">{item.description}</p>
                  </div>
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="rounded-[26px] border border-white/8 bg-[linear-gradient(180deg,rgba(30,215,96,0.16),rgba(30,215,96,0.02))] p-4">
          <div className="flex items-center gap-3">
            <Activity className="h-5 w-5 text-accent" />
            <p className="text-sm font-semibold text-foreground">
              Pro-ready architecture
            </p>
          </div>
          <p className="mt-3 text-sm leading-6 text-muted-strong">
            Matching, whiteboard history, and premium badges can slot into the
            same shell without a redesign.
          </p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col gap-5">
        <header className="glass-card flex items-center justify-between gap-4 rounded-[28px] px-5 py-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-accent">
              Verified workspace
            </p>
            <h1 className="display-font text-xl font-semibold tracking-tight text-foreground">
              Welcome back, {user.name.split(" ")[0]}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden rounded-full border border-white/8 bg-white/4 px-4 py-2 text-sm text-muted sm:block">
              {user.accessLabel}
            </div>
            <UserButton />
          </div>
        </header>

        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
