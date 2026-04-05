import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  students: defineTable({
    clerkUserId: v.string(),
    email: v.string(),
    emailDomain: v.string(),
    firstName: v.optional(v.string()),
    lastName: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
    learningPace: v.optional(v.string()),
    activeStreak: v.optional(v.number()),
    onboardingCompleted: v.optional(v.boolean()),
  }).index("by_clerk_user_id", ["clerkUserId"]),
});
