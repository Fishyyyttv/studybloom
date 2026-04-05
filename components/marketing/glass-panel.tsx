import type { ReactNode } from "react";

type GlassPanelProps = {
  children: ReactNode;
  className?: string;
};

export function GlassPanel({ children, className }: GlassPanelProps) {
  const classes = ["glass-panel", className].filter(Boolean).join(" ");

  return <div className={classes}>{children}</div>;
}
