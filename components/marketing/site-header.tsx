import Link from "next/link";

const links = [
  { label: "Beats", href: "#beats" },
  { label: "Stack", href: "#stack" },
  { label: "Access", href: "/sign-in" },
];

export function SiteHeader({ signedIn }: { signedIn: boolean }) {
  return (
    <header className="sticky top-4 z-50">
      <div className="glass-card flex items-center justify-between gap-4 rounded-full px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/16 text-sm font-semibold text-accent">
            SB
          </div>
          <div>
            <p className="display-font text-sm font-semibold tracking-tight text-foreground">
              StudyBloom
            </p>
            <p className="text-xs text-muted">Study group infrastructure</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-muted lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/sign-in"
            className="glass-chip rounded-full px-4 py-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            Sign in
          </Link>
          <Link
            href={signedIn ? "/app" : "/sign-up"}
            className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-black transition-transform duration-300 hover:-translate-y-0.5"
          >
            {signedIn ? "Open app" : "Get verified"}
          </Link>
        </div>
      </div>
    </header>
  );
}
