# Build “HypeShelf” – a shared recommendations hub for friends

- A simple app where people log in and share their favorite movies in one clean, public shelf.

## Tech Stack
- Next.js (App Router)
- Clerk for authentication
- Convex for data + backend logic
- TypeScript

## Requirements

### Public page

- The fictional company name is HypeShelf.
- Short tagline, e.g. “Collect and share the stuff you’re hyped about.”
- Show:
  - A small, read-only list of latest public recommendations (pulled from Convex).
  - A “Sign in to add yours” button wired to Clerk.

### Authenticated experience

- Only signed-in users can:
  - Add a recommendation with:
    * title
    * genre (horror, action, comedy, etc.)
    * link
    * short blurb
  - See who added what.
- Show:
  - List of all recs.
  - Filter by type.
  - Nice, minimal layout.

### Roles & rules

- Have two roles:
  - admin:
    * Can delete any recommendation and mark one as “Staff Pick”.
  - user:
    * Can create and delete only their own recs.
- Implement the above role-based access control with best practices.

### We evaluate:

- Code structure and clarity
- Security-minded thinking
- UX and practicality
- Documentation and reasoning