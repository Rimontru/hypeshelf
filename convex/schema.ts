import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

const genreValidator = v.union(
  v.literal("horror"),
  v.literal("action"),
  v.literal("comedy"),
  v.literal("drama"),
  v.literal("sci-fi"),
  v.literal("romance"),
  v.literal("thriller"),
  v.literal("documentary"),
  v.literal("other")
);

/**
 * Recommendations table.
 * authorId = Clerk user id (subject from JWT).
 * isStaffPick set by admins only.
 */
export default defineSchema({
  recommendations: defineTable({
    title: v.string(),
    genre: genreValidator,
    link: v.string(),
    blurb: v.string(),
    authorId: v.string(),
    authorName: v.string(),
    isStaffPick: v.boolean(),
  })
    .index("by_genre", ["genre"])
    .index("by_authorId", ["authorId"]),
});
