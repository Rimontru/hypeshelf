/**
 * Domain types for authentication and authorization.
 */

export type UserRole = "user" | "admin";

export const USER_ROLE: UserRole = "user";
export const ADMIN_ROLE: UserRole = "admin";

export const ROLES: UserRole[] = [USER_ROLE, ADMIN_ROLE];

export function isValidRole(value: unknown): value is UserRole {
  return typeof value === "string" && ROLES.includes(value as UserRole);
}
