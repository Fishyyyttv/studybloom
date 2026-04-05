import { GlassCard } from "@/components/ui/glass-card";
import { communityFeed } from "@/lib/content";

export function CommunityView() {
  return (
    <div className="grid gap-5">
      <GlassCard className="rounded-[34px] p-7">
        <p className="text-xs uppercase tracking-[0.28em] text-accent">
          Community
        </p>
        <h2 className="display-font mt-4 text-4xl font-semibold tracking-[-0.05em] text-foreground">
          Signals that help students find groups worth staying in.
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-strong">
          The social layer is intentionally lightweight: discovery posts,
          comments, likes, and group-fit feedback instead of noisy timelines.
        </p>
      </GlassCard>

      <div className="grid gap-5 xl:grid-cols-[1.08fr_0.92fr]">
        <div className="grid gap-4">
          {communityFeed.map((post) => (
            <GlassCard key={post.title} className="rounded-[30px] p-6">
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-full border border-white/8 bg-white/4 px-3 py-1 text-xs uppercase tracking-[0.2em] text-muted">
                  {post.tag}
                </span>
                <span className="text-xs text-muted">{post.author}</span>
              </div>
              <h3 className="display-font mt-4 text-2xl font-semibold tracking-tight text-foreground">
                {post.title}
              </h3>
            </GlassCard>
          ))}
        </div>

        <GlassCard className="rounded-[30px] p-6">
          <p className="text-xs uppercase tracking-[0.24em] text-accent">
            Group-fit scoring
          </p>
          <div className="mt-5 space-y-4">
            <div className="rounded-[24px] border border-white/8 bg-white/4 p-4">
              <p className="text-sm font-semibold text-foreground">
                Respect for pace
              </p>
              <p className="mt-2 text-sm text-muted">
                Do members move at a compatible tempo?
              </p>
            </div>
            <div className="rounded-[24px] border border-white/8 bg-white/4 p-4">
              <p className="text-sm font-semibold text-foreground">
                Follow-through
              </p>
              <p className="mt-2 text-sm text-muted">
                Are people showing up when they say they will?
              </p>
            </div>
            <div className="rounded-[24px] border border-white/8 bg-white/4 p-4">
              <p className="text-sm font-semibold text-foreground">
                Session energy
              </p>
              <p className="mt-2 text-sm text-muted">
                Does the room leave students clearer, calmer, and more prepared?
              </p>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
