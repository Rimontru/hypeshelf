# Architecture

## Clean Architecture alignment

- **Domain** (`src/domain/`): Entities and value objects. No framework imports. Defines `Genre`, `UserRole`, `RecommendationInput`, and constants like `GENRES` / `GENRE_LABELS`. Used by both Convex (validators align with these types) and the UI.

- **Application / use cases**: Business rules live in **Convex** (`convex/recommendations.ts`, `convex/auth.ts`). Mutations enforce “who can add/delete/mark staff pick”. Queries expose “list latest” and “list all (optional filter)”. No UI here.

- **Infrastructure**: Convex is the backend (database + serverless functions). Clerk is the identity provider. Both are integrated via providers and env vars; the domain does not depend on them.

- **Presentation**: Next.js App Router (`src/app/`), React components (`src/components/`), and Convex hooks (`useQuery`, `useMutation`). Only this layer talks to Convex API and Clerk.

## SOLID and DRY

- **SRP**: Each component has one job (e.g. `AddRecommendationForm` only handles form state and submit; `ShelfRecommendationCard` only renders one rec and its actions). Auth helpers in `convex/auth.ts` only deal with identity and role.

- **DRY**: Genres and labels live in `src/domain/constants/genres.ts`. Role checks are in `convex/auth.ts` and reused by all mutations. Recommendation card UI is reused (public list vs shelf list) via shared structure.

- **DIP**: UI depends on Convex `api` and domain types, not on Convex or Clerk internals. Convex handlers depend on abstract “auth” behavior via `requireAuth` / `requireAdmin`, not on Clerk directly (Clerk only supplies the JWT that Convex validates).

## Security

- **Authentication**: Clerk handles sign-in/sign-out; Convex receives a JWT and validates it. Unauthenticated users cannot call mutations that require identity.

- **Authorization**: Every mutation that modifies data checks either ownership (same `authorId` as identity.subject) or admin role. Role is read from the JWT custom claim set by Clerk’s “convex” JWT template (`user.public_metadata.role`). Enforcing in Convex ensures the UI cannot bypass checks.

- **Input**: Convex validators (`v.string()`, `v.id()`, genre union) constrain arguments. Trimming and basic validation (e.g. required title/link) are applied in the mutation handler.
