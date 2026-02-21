"use client";

import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { GENRES, GENRE_LABELS } from "@/domain/constants/genres";
import type { Genre } from "@/domain/types/recommendation";
import { ShelfRecommendationCard } from "./ShelfRecommendationCard";

export function ShelfRecommendationsList() {
  const [genreFilter, setGenreFilter] = useState<Genre | "">("");
  const recommendations = useQuery(
    api.recommendations.listAll,
    genreFilter ? { genre: genreFilter as Genre } : {}
  );

  if (recommendations === undefined) {
    return <div className="text-[var(--muted)] text-sm">Loading…</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 flex-wrap">
        <h2 className="text-lg font-semibold text-[var(--foreground)]">
          All recommendations
        </h2>
        <select
          value={genreFilter}
          onChange={(e) => setGenreFilter((e.target.value || "") as Genre | "")}
          className="rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-sm text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          aria-label="Filter by genre"
        >
          <option value="">All genres</option>
          {GENRES.map((g) => (
            <option key={g} value={g}>
              {GENRE_LABELS[g]}
            </option>
          ))}
        </select>
      </div>

      {recommendations.length === 0 ? (
        <p className="text-[var(--muted)] text-sm">
          No recommendations yet. Add one above!
        </p>
      ) : (
        <ul className="space-y-4">
          {recommendations.map((rec) => (
            <ShelfRecommendationCard key={rec._id} rec={rec} />
          ))}
        </ul>
      )}
    </div>
  );
}
