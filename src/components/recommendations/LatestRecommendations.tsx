"use client";

import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { GENRE_LABELS } from "@/domain/constants/genres";
import type { Id } from "../../../convex/_generated/dataModel";

interface LatestRecommendationsProps {
  limit?: number;
}

export function LatestRecommendations({ limit = 10 }: LatestRecommendationsProps) {
  const recommendations = useQuery(api.recommendations.listLatest, { limit });

  if (recommendations === undefined) {
    return (
      <div className="text-[var(--muted)] text-sm">Loading…</div>
    );
  }

  if (recommendations.length === 0) {
    return (
      <p className="text-[var(--muted)] text-sm">
        No recommendations yet. Be the first to add one!
      </p>
    );
  }

  return (
    <ul className="space-y-4">
      {recommendations.map((rec) => (
        <RecommendationCard key={rec._id} rec={rec} showAuthor showStaffPick />
      ))}
    </ul>
  );
}

function RecommendationCard({
  rec,
  showAuthor,
  showStaffPick,
}: {
  rec: {
    _id: Id<"recommendations">;
    title: string;
    genre: string;
    link: string;
    blurb: string;
    authorName: string;
    isStaffPick: boolean;
  };
  showAuthor?: boolean;
  showStaffPick?: boolean;
}) {
  return (
    <li className="rounded-lg border border-[var(--border)] p-4 bg-white dark:bg-zinc-900/50">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <a
            href={rec.link}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[var(--accent)] hover:underline break-all"
          >
            {rec.title}
          </a>
          <span className="ml-2 text-xs text-[var(--muted)]">
            {GENRE_LABELS[rec.genre as keyof typeof GENRE_LABELS] ?? rec.genre}
          </span>
          {showStaffPick && rec.isStaffPick && (
            <span className="ml-2 text-xs font-medium text-amber-600 dark:text-amber-400">
              Staff Pick
            </span>
          )}
        </div>
      </div>
      {rec.blurb && (
        <p className="mt-2 text-sm text-[var(--foreground)]/90">{rec.blurb}</p>
      )}
      {showAuthor && (
        <p className="mt-2 text-xs text-[var(--muted)]">Added by {rec.authorName}</p>
      )}
    </li>
  );
}

export { RecommendationCard };
