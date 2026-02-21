"use client";

import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { GENRE_LABELS } from "@/domain/constants/genres";
import type { Id } from "../../../convex/_generated/dataModel";
import { useUser } from "@clerk/nextjs";

interface ShelfRecommendationCardProps {
  rec: {
    _id: Id<"recommendations">;
    title: string;
    genre: string;
    link: string;
    blurb: string;
    authorId: string;
    authorName: string;
    isStaffPick: boolean;
  };
}

export function ShelfRecommendationCard({ rec }: ShelfRecommendationCardProps) {
  const { user } = useUser();
  const remove = useMutation(api.recommendations.remove);
  const setStaffPick = useMutation(api.recommendations.setStaffPick);
  const isOwn = user?.id === rec.authorId;
  const isAdmin = (user?.publicMetadata?.role as string) === "admin";

  async function handleDelete() {
    if (!confirm("Delete this recommendation?")) return;
    try {
      await remove({ id: rec._id });
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete");
    }
  }

  async function handleToggleStaffPick() {
    try {
      await setStaffPick({ id: rec._id, isStaffPick: !rec.isStaffPick });
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to update");
    }
  }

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
          {rec.isStaffPick && (
            <span className="ml-2 text-xs font-medium text-amber-600 dark:text-amber-400">
              Staff Pick
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {isAdmin && (
            <button
              type="button"
              onClick={handleToggleStaffPick}
              className="text-xs font-medium text-amber-600 dark:text-amber-400 hover:underline"
            >
              {rec.isStaffPick ? "Unpick" : "Staff Pick"}
            </button>
          )}
          {(isOwn || isAdmin) && (
            <button
              type="button"
              onClick={handleDelete}
              className="text-xs font-medium text-red-600 dark:text-red-400 hover:underline"
            >
              Delete
            </button>
          )}
        </div>
      </div>
      {rec.blurb && (
        <p className="mt-2 text-sm text-[var(--foreground)]/90">{rec.blurb}</p>
      )}
      <p className="mt-2 text-xs text-[var(--muted)]">Added by {rec.authorName}</p>
    </li>
  );
}
