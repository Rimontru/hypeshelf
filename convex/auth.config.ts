import type { AuthConfig } from "convex/server";

/**
 * Server-side config for validating Clerk JWTs.
 * Set CLERK_JWT_ISSUER_DOMAIN in the Convex Dashboard (Settings → Environment Variables)
 * to your Clerk JWT template Issuer URL (e.g. https://xxx.clerk.accounts.dev).
 * Create a JWT template named "convex" in Clerk Dashboard → JWT templates.
 */
export default {
  providers: [
    {
      domain: process.env.CLERK_JWT_ISSUER_DOMAIN!,
      applicationID: "convex",
    },
  ],
} satisfies AuthConfig;
