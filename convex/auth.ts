import type { QueryCtx, MutationCtx } from "./_generated/server";
import type { UserIdentity } from "convex/server";

const ADMIN_ROLE = "admin";
const USER_ROLE = "user";

type Identity = UserIdentity | null;

/**
 * Returns the user's role from JWT custom claims.
 * Clerk JWT template "convex" must include: "role": "{{user.public_metadata.role}}"
 * Defaults to "user" when not set.
 */
export function getRoleFromIdentity(identity: Identity): string {
  if (!identity) return USER_ROLE;
  const auth = identity as UserIdentity & { role?: string };
  const role = auth.role ?? auth["role"];
  return role === ADMIN_ROLE ? ADMIN_ROLE : USER_ROLE;
}

/**
 * Ensures the caller is authenticated. Throws if not.
 */
export async function requireAuth(ctx: QueryCtx | MutationCtx): Promise<UserIdentity> {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) {
    throw new Error("Not authenticated");
  }
  return identity;
}

/**
 * Returns true if the current user has admin role.
 */
export async function isAdmin(ctx: QueryCtx | MutationCtx): Promise<boolean> {
  const identity = await ctx.auth.getUserIdentity();
  return getRoleFromIdentity(identity) === ADMIN_ROLE;
}

/**
 * Ensures the caller is admin. Throws if not.
 */
export async function requireAdmin(ctx: QueryCtx | MutationCtx): Promise<UserIdentity> {
  const identity = await requireAuth(ctx);
  if (getRoleFromIdentity(identity) !== ADMIN_ROLE) {
    throw new Error("Forbidden: admin only");
  }
  return identity;
}
