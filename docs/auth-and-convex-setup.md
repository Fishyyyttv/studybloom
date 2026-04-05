# StudyBloom Auth + Convex Setup

This repository now includes the core integration points for Clerk and Convex:

- `proxy.ts` protects `/app`
- `components/providers/app-providers.tsx` wraps the app in Clerk and Convex
- `convex/auth.config.ts` configures Clerk as the Convex auth provider
- `convex/schema.ts` starts the student data model

## Required environment variables

Copy `.env.example` to `.env.local` and fill in:

- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`
- `NEXT_PUBLIC_CLERK_SIGN_IN_URL`
- `NEXT_PUBLIC_CLERK_SIGN_UP_URL`
- `NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL`
- `NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL`
- `CLERK_JWT_ISSUER_DOMAIN`
- `NEXT_PUBLIC_CONVEX_URL`
- `CONVEX_DEPLOYMENT`

## Clerk steps

1. Create a Clerk application.
2. Ensure email verification is enabled.
3. Activate the Convex integration inside Clerk.
4. Copy the Clerk frontend API / issuer domain into `CLERK_JWT_ISSUER_DOMAIN`.

## Convex steps

1. Run `npx convex dev` to create or connect a dev deployment.
2. Let Convex generate `convex/_generated/*`.
3. Confirm `NEXT_PUBLIC_CONVEX_URL` and `CONVEX_DEPLOYMENT` are written to `.env.local`.

## Access model

- Users can authenticate through Clerk.
- The protected app layout checks the authenticated user on the server.
- Access to `/app` is only granted if the user's primary verified email uses `gmail.com`.

## Next build slice

The current app shell is ready for:

- Convex queries and mutations for student profile sync
- AI matchmaker scoring
- Live room presence state
- Stripe-backed premium entitlements
