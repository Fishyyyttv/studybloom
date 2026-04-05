# StudyBloom Architecture Notes

This repository is being built in deliberate product slices.

## Current slice

- Next.js App Router foundation
- Tailwind-based visual system
- High-fidelity marketing experience for StudyBloom
- Clerk route protection and Gmail beta gating
- Convex client and auth scaffolding
- Protected app shell for overview, matchmaker, rooms, community, and cooldown

## Planned modules

1. Identity and access
   - Expand onboarding past the current Gmail beta gate
   - Persist richer profile data in Convex
2. Student graph and onboarding
   - Convex schema for schools, courses, availability, and study preferences
   - Pace and compatibility signal capture
3. Matchmaker
   - Ranking inputs from course overlap, schedule compatibility, learning pace, and feedback
   - Groq or Hugging Face inference for fast recommendation refinement
4. Native study rooms
   - LiveKit or WebRTC sessions
   - Shared notes
   - Whiteboard integration with Tldraw or Liveblocks
5. Community hub
   - Posts, comments, likes, and fit ratings
   - Discovery feed for active groups and upcoming sessions
6. Gamification and recovery
   - Attendance tracking
   - Streaks and badges
   - Cooldown mini-games to prevent burnout
7. Monetization
   - Stripe subscriptions
   - Pro entitlements for advanced matching and history features

## Suggested directory growth

As the product expands, prefer this structure:

```text
app/
  app/
  account-access/
  sign-in/
  sign-up/
components/
  app/
  marketing/
  providers/
  ui/
convex/
  auth.config.ts
  students.ts
  matches.ts
  rooms.ts
lib/
  auth.ts
  content.ts
  env.ts
```

## Implementation stance

- Keep server-first components by default.
- Add client components only where interactivity is necessary.
- Model premium entitlements early so the free and Pro paths stay clean.
- Treat matching and room features as separate bounded modules to avoid coupling product logic to the landing experience.
