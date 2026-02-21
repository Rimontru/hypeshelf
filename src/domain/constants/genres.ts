import type { Genre } from "@/domain/types/recommendation";

/**
 * Allowed genres for recommendations (single source of truth).
 */
export const GENRES: readonly Genre[] = [
  "horror",
  "action",
  "comedy",
  "drama",
  "sci-fi",
  "romance",
  "thriller",
  "documentary",
  "other",
] as const;

export const GENRE_LABELS: Record<Genre, string> = {
  horror: "Horror",
  action: "Action",
  comedy: "Comedy",
  drama: "Drama",
  "sci-fi": "Sci-Fi",
  romance: "Romance",
  thriller: "Thriller",
  documentary: "Documentary",
  other: "Other",
};
