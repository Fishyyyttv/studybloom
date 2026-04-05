export const heroHighlights = [
  {
    label: "Verified",
    title: "Simple beta access",
    description:
      "Clerk and Convex can gate access behind verified Gmail accounts while the rest of the product is still taking shape.",
  },
  {
    label: "Realtime",
    title: "Native collaboration rooms",
    description:
      "Live study spaces are planned with voice, video, notes, and whiteboard tools all inside the product.",
  },
  {
    label: "Pro Ready",
    title: "Freemium with real upside",
    description:
      "Advanced matching, longer whiteboard history, and premium status layers fit naturally into a Pro tier.",
  },
] as const;

export const platformPillars = [
  {
    eyebrow: "Identity",
    title: "Verified student profiles",
    description:
      "Every member is tied to a real account, course context, and study preference profile.",
    bullets: [
      "Verified Gmail access for the beta",
      "Course tags, pace preferences, and availability windows",
    ],
  },
  {
    eyebrow: "Matching",
    title: "AI-guided group formation",
    description:
      "Match recommendations can blend class overlap, open calendar windows, and learning pace signals.",
    bullets: [
      "Groq or Hugging Face powered ranking logic",
      "Compatibility feedback loop to improve future matches",
    ],
  },
  {
    eyebrow: "Rooms",
    title: "Native study sessions",
    description:
      "Students stay inside one focused environment instead of juggling external meeting links and scattered tools.",
    bullets: [
      "LiveKit or WebRTC powered voice and video",
      "Whiteboard and collaborative notes in-room",
    ],
  },
  {
    eyebrow: "Community",
    title: "Community hub",
    description:
      "Students can post updates, discover active groups, and build trust through lightweight social proof.",
    bullets: [
      "Posts, comments, likes, and group-fit feedback",
      "Public signals without sacrificing a premium feel",
    ],
  },
  {
    eyebrow: "Momentum",
    title: "Gamified consistency",
    description:
      "Healthy streaks, attendance rewards, and recovery nudges turn studying into a rhythm instead of a panic loop.",
    bullets: [
      "Badges, attendance tracking, and focus streaks",
      "Cooldown mini-games to reduce burnout after sessions",
    ],
  },
  {
    eyebrow: "Revenue",
    title: "A clear Pro subscription path",
    description:
      "The business model is built in from day one so premium experiences feel additive, not restrictive.",
    bullets: [
      "Advanced AI matching and premium badges",
      "Unlimited whiteboard history and expanded room access",
    ],
  },
] as const;

export const journeySteps = [
  {
    title: "Verify and build the right academic profile",
    description:
      "Students sign in, confirm school enrollment, choose their courses, and describe how they prefer to learn so matching starts with real context.",
    outcome: "Trusted identity",
  },
  {
    title: "Get matched to the most compatible study circle",
    description:
      "The matchmaker compares course overlap, time availability, and learning pace to surface options that feel useful instead of random.",
    outcome: "Better fit",
  },
  {
    title: "Join a room, collaborate, and keep the streak alive",
    description:
      "Students move from discovery to action inside a single room, then the platform captures attendance, feedback, and recovery cues for the next session.",
    outcome: "Lasting momentum",
  },
] as const;

export const pricingTiers = [
  {
    name: "Free",
    description: "A polished entry point for students who want consistent study support.",
    price: "$0",
    caption: "per month",
    featured: false,
    features: [
      "Verified account and course profile",
      "Basic study group matching",
      "Access to native rooms with core collaboration tools",
      "Community posting and streak tracking",
    ],
  },
  {
    name: "StudyBloom Pro",
    description: "Deeper personalization and premium collaboration for power users.",
    price: "$12",
    caption: "per month",
    featured: true,
    features: [
      "Advanced AI matching based on pace and fit signals",
      "Unlimited whiteboard and notes history",
      "Premium badges and enhanced status layers",
      "Priority room access and expanded session controls",
    ],
  },
] as const;

export const roadmapModules = [
  {
    phase: "Now",
    title: "Brand and marketing shell",
    description:
      "Landing page, visual system, metadata, reusable glass components, and the product narrative.",
  },
  {
    phase: "Next",
    title: "Identity and enrollment gating",
    description:
      "Clerk plus Convex auth integration, Gmail beta restrictions, profile onboarding, and protected routes.",
  },
  {
    phase: "Next",
    title: "Profile and schedule graph",
    description:
      "Convex schema for students, courses, availability, preferences, and fit feedback signals.",
  },
  {
    phase: "Soon",
    title: "AI matchmaker",
    description:
      "Compatibility scoring pipeline with explainable factors, ranking outputs, and iteration hooks.",
  },
  {
    phase: "Soon",
    title: "Native rooms and whiteboard",
    description:
      "LiveKit or WebRTC sessions with collaborative notes plus Tldraw or Liveblocks whiteboarding.",
  },
  {
    phase: "Later",
    title: "Community, gamification, and billing",
    description:
      "Social layer, streaks, burnout cooldowns, Stripe subscriptions, and premium entitlements.",
  },
] as const;
