import {
  BarChart3,
  Gamepad2,
  Layers3,
  ShieldCheck,
  Video,
  WandSparkles,
} from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

const features = [
  {
    icon: ShieldCheck,
    title: "Verified access graph",
    copy: "Clerk-gated entry with verified Gmail access keeps the beta simple while the product matures.",
    size: "lg:col-span-2",
  },
  {
    icon: WandSparkles,
    title: "AI matchmaker",
    copy: "Groups rank by overlap, schedule fit, and how fast people actually like to move through work.",
  },
  {
    icon: Video,
    title: "Native rooms",
    copy: "No more leaving the product for meetings. Rooms are where the actual collaboration lives.",
  },
  {
    icon: Layers3,
    title: "Board + notes",
    copy: "Whiteboarding and collaborative notes sit beside voice and video instead of scattered across tabs.",
  },
  {
    icon: BarChart3,
    title: "Fit feedback loop",
    copy: "After each session, the platform refines who should be paired next and which circles are thriving.",
    size: "lg:col-span-2",
  },
  {
    icon: Gamepad2,
    title: "Cooldown layer",
    copy: "Built-in decompression keeps streaks healthy instead of turning productivity into burnout theater.",
  },
];

export function ValueGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {features.map((feature) => {
        const Icon = feature.icon;

        return (
          <GlassCard
            key={feature.title}
            className={`rounded-[30px] p-6 ${feature.size ?? ""}`}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/14 text-accent">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="display-font mt-5 text-2xl font-semibold tracking-tight text-foreground">
              {feature.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted-strong">
              {feature.copy}
            </p>
          </GlassCard>
        );
      })}
    </div>
  );
}
