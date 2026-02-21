# HypeShelf

A shared recommendations hub where people sign in and share their favorite movies (and more) on one clean, public shelf.

**Tagline:** Collect and share the stuff you're hyped about.

## Tech Stack

- **Next.js** (App Router)
- **Clerk** for authentication
- **Convex** for data and backend logic
- **TypeScript**

## Architecture

The project follows **Clean Architecture** and **SOLID** principles:

- **Domain** (`src/domain/`): Types and constants (Genre, Role, Recommendation). Framework-agnostic.
- **Convex** (`convex/`): Schema, queries, and mutations with role-based access control (RBAC). Single source of truth for data and authorization.
- **Presentation** (`src/app/`, `src/components/`): Next.js pages and React components. Components are split by responsibility (SRP).

### Role-based access control

- **admin**: Can delete any recommendation and mark any as "Staff Pick".
- **user**: Can create and delete only their own recommendations.

Roles are stored in Clerk **public metadata** (`role: "admin"` or `role: "user"`). For Convex to enforce RBAC, Clerk must expose the role in the JWT used for Convex. Configure a **JWT template** named `convex` in the [Clerk Dashboard](https://dashboard.clerk.com) → JWT Templates → New template → Convex, and add this claim:

```json
{
  "role": "{{user.public_metadata.role}}"
}
```

To make a user an admin, set their **public metadata** in the Clerk Dashboard to `{ "role": "admin" }`. Omit or set `"user"` for regular users.

### Convex auth configuration

For Convex to accept Clerk JWTs (and avoid "Not authenticated" on mutations like adding a recommendation), you must:

1. **Clerk JWT template**  
   In [Clerk Dashboard → JWT Templates](https://dashboard.clerk.com/last-active?path=jwt-templates): create a template, choose **Convex**, and leave the name as **`convex`**. Copy the **Issuer URL** (e.g. `https://xxx.clerk.accounts.dev`). If you already added the template for the `role` claim above, use that same template and copy its Issuer URL.

2. **Convex environment variable**  
   In [Convex Dashboard](https://dashboard.convex.dev) → your project → **Settings** → **Environment Variables**, add:
   - **Name:** `CLERK_JWT_ISSUER_DOMAIN`
   - **Value:** the Issuer URL from step 1 (e.g. `https://top-tapir-5.clerk.accounts.dev`)

3. **Redeploy**  
   Run `npx convex dev` (or your usual deploy) so `convex/auth.config.ts` and the new env var are applied.

The app uses Convex’s `Authenticated` / `AuthLoading` / `Unauthenticated` on the shelf so the add form only runs once Convex has validated the user.

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Environment variables**

   Copy `.env.example` to `.env.local` and fill in:

   - Clerk: create an application at [clerk.com](https://clerk.com) and add `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`.
   - Convex: run `npx convex dev` once to link the project and get `NEXT_PUBLIC_CONVEX_URL`. Also set `CLERK_JWT_ISSUER_DOMAIN` in the **Convex Dashboard** (Settings → Environment Variables) to your Clerk JWT template Issuer URL—see [Convex auth configuration](#convex-auth-configuration) above.

3. **Convex codegen**

   Generate Convex types and API (required before first run):

   ```bash
   npx convex dev
   ```

   Leave this running in a terminal, or run `npx convex codegen` for a one-off generation.

4. **Run the app**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Features

- **Public page** (`/`): Tagline, read-only list of latest recommendations, "Sign in to add yours" (Clerk).
- **Authenticated shelf** (`/shelf`): Add recommendations (title, genre, link, blurb), list all, filter by genre, see who added what. Delete own recs; admins can delete any and toggle Staff Pick.

## Deployment

### Docker

The app is built as a multi-stage Docker image (Next.js standalone). Convex and Clerk run outside the container; the image only serves the Next.js frontend.

**Using Docker Compose (recommended for local run):**

Copy `.env.example` to `.env` and fill in your values. Then:

```bash
docker compose up --build
```

The app will be at [http://localhost:3000](http://localhost:3000). The compose file uses `.env` for build-args and runtime env (Convex URL, Clerk keys). Convex backend and `CLERK_JWT_ISSUER_DOMAIN` are configured in Convex Dashboard, not in the container.

**Plain Docker (build and run):**

```bash
docker build \
  --build-arg NEXT_PUBLIC_CONVEX_URL=https://your-deployment.convex.cloud \
  --build-arg NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_... \
  -t hypeshelf .

docker run -p 3000:3000 \
  -e NEXT_PUBLIC_CONVEX_URL=https://your-deployment.convex.cloud \
  -e NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_... \
  -e CLERK_SECRET_KEY=sk_live_... \
  hypeshelf
```

`CLERK_SECRET_KEY` is required for server-side Clerk (e.g. middleware).

### GitHub Actions

The workflow in `.github/workflows/ci.yml` runs on push and pull requests to `main`/`master`:

- **Lint & Build:** installs deps, runs `npm run lint` and `npm run build`. For the build to succeed in CI, set repository secrets (Settings → Secrets and variables → Actions) or the workflow uses placeholders so the build completes.
- **Deploy Convex:** on push to `main`/`master`, runs `npx convex deploy` so your Convex backend (schema, functions, auth config) is deployed to Convex cloud. Requires the **production deploy key** as a repository secret: `CONVEX_DEPLOY_KEY`. Generate it in [Convex Dashboard](https://dashboard.convex.dev) → your project → Settings → Deploy keys.
- **Docker:** on push to `main`/`master`, builds the image and pushes it to GitHub Container Registry (`ghcr.io/<owner>/<repo>`). For correct `NEXT_PUBLIC_*` in the image, set `NEXT_PUBLIC_CONVEX_URL` and `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` as repository secrets.

So a push to `main` deploys both the Convex backend and the frontend image. Pull the image with `docker pull ghcr.io/<owner>/<repo>:latest` and run with the same env vars as in the Docker section above.

## Security

- All mutation endpoints require authentication where needed; Convex handlers use `requireAuth()` / `requireAdmin()`.
- Delete and Staff Pick enforce ownership or admin role on the backend (Convex), not only in the UI.
- Clerk handles sign-in/sign-out and session; Convex validates the JWT and custom `role` claim for RBAC.

## Documentation and reasoning

- **Domain types** live in `src/domain/` so that Convex schema and UI share one definition of genres and roles (DRY).
- **Auth helpers** in `convex/auth.ts` centralize role reading and "require auth / require admin" (SRP, DRY).
- **Components** are split by screen and responsibility (e.g. `AddRecommendationForm`, `ShelfRecommendationList`, `ShelfRecommendationCard`) for clarity and testability.
