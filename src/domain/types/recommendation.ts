/**
 * Domain types for recommendations.
 * Framework-agnostic; used by Convex schema and UI.
 */

export type Genre =
  | "horror"
  | "action"
  | "comedy"
  | "drama"
  | "sci-fi"
  | "romance"
  | "thriller"
  | "documentary"
  | "other";

export interface RecommendationInput {
  title: string;
  genre: Genre;
  link: string;
  blurb: string;
}

export interface RecommendationRecord extends RecommendationInput {
  authorId: string;
  authorName: string;
  isStaffPick: boolean;
  createdAt: number;
}
