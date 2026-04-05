import { GlassCard } from "@/components/ui/glass-card";
import { roomCards } from "@/lib/content";

export function RoomsView() {
  return (
    <div className="grid gap-5">
      <section className="grid gap-5 lg:grid-cols-[1.04fr_0.96fr]">
        <GlassCard className="rounded-[34px] p-7">
          <p className="text-xs uppercase tracking-[0.28em] text-accent">
            Native rooms
          </p>
          <h2 className="display-font mt-4 text-4xl font-semibold tracking-[-0.05em] text-foreground">
            Video, voice, notes, and board in one cinematic room shell.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-strong">
            This page is ready for a LiveKit or WebRTC integration. The visual
            structure already supports stage layout, active participants, pinned
            notes, and session controls.
          </p>
        </GlassCard>

        <GlassCard className="rounded-[34px] p-6">
          <div className="grid gap-4">
            <div className="rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-5">
              <p className="text-sm font-semibold text-foreground">
                Live room frame
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="aspect-[4/3] rounded-[24px] bg-white/5" />
                <div className="aspect-[4/3] rounded-[24px] bg-white/5" />
                <div className="col-span-2 aspect-[16/8] rounded-[24px] bg-[linear-gradient(135deg,rgba(30,215,96,0.22),rgba(255,255,255,0.03))]" />
              </div>
            </div>
          </div>
        </GlassCard>
      </section>

      <section className="grid gap-5 xl:grid-cols-3">
        {roomCards.map((room) => (
          <GlassCard key={room.title} className="rounded-[30px] p-6">
            <p className="text-xs uppercase tracking-[0.24em] text-accent">
              {room.status}
            </p>
            <h3 className="display-font mt-4 text-2xl font-semibold text-foreground">
              {room.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted-strong">
              {room.copy}
            </p>
          </GlassCard>
        ))}
      </section>
    </div>
  );
}
