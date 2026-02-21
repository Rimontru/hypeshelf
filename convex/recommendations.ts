import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { requireAuth, requireAdmin, isAdmin } from "./auth";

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
 * List latest recommendations (public).
 * Used on the public landing page.
 */
export const listLatest = query({
  args: {
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const limit = args.limit ?? 10;
    return await ctx.db
      .query("recommendations")
      .order("desc")
      .take(limit);
  },
});

/**
 * List all recommendations, optionally filtered by genre.
 * For authenticated dashboard.
 */
export const listAll = query({
  args: {
    genre: v.optional(genreValidator),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const limit = args.limit ?? 100;
    if (args.genre) {
      return await ctx.db
        .query("recommendations")
        .withIndex("by_genre", (q) => q.eq("genre", args.genre!))
        .order("desc")
        .take(limit);
    }
    return await ctx.db
      .query("recommendations")
      .order("desc")
      .take(limit);
  },
});

/**
 * Add a recommendation. Authenticated users only.
 */
export const add = mutation({
  args: {
    title: v.string(),
    genre: genreValidator,
    link: v.string(),
    blurb: v.string(),
  },
  handler: async (ctx, args) => {
    const identity = await requireAuth(ctx);
    const authorName =
      identity.name ?? identity.givenName ?? identity.nickname ?? "Anonymous";
    await ctx.db.insert("recommendations", {
      title: args.title.trim(),
      genre: args.genre,
      link: args.link.trim(),
      blurb: args.blurb.trim(),
      authorId: identity.subject,
      authorName,
      isStaffPick: false,
    });
  },
});

/**
 * Delete a recommendation.
 * - Admin: can delete any.
 * - User: can delete only their own.
 */
export const remove = mutation({
  args: {
    id: v.id("recommendations"),
  },
  handler: async (ctx, args) => {
    const identity = await requireAuth(ctx);
    const doc = await ctx.db.get(args.id);
    if (!doc) {
      throw new Error("Recommendation not found");
    }
    const admin = await isAdmin(ctx);
    if (admin) {
      await ctx.db.delete(args.id);
      return;
    }
    if (doc.authorId !== identity.subject) {
      throw new Error("Forbidden: you can only delete your own recommendations");
    }
    await ctx.db.delete(args.id);
  },
});

/**
 * Toggle Staff Pick. Admin only.
 */
export const setStaffPick = mutation({
  args: {
    id: v.id("recommendations"),
    isStaffPick: v.boolean(),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    const doc = await ctx.db.get(args.id);
    if (!doc) {
      throw new Error("Recommendation not found");
    }
    await ctx.db.patch(args.id, { isStaffPick: args.isStaffPick });
  },
});
