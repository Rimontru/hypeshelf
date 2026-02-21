"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { GENRES, GENRE_LABELS } from "@/domain/constants/genres";
import type { Genre } from "@/domain/types/recommendation";

const initialForm = {
  title: "",
  genre: "other" as Genre,
  link: "",
  blurb: "",
};

export function AddRecommendationForm() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState<string | null>(null);
  const addRecommendation = useMutation(api.recommendations.add);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!form.title.trim()) {
      setError("Title is required.");
      return;
    }
    if (!form.link.trim()) {
      setError("Link is required.");
      return;
    }
    try {
      await addRecommendation({
        title: form.title.trim(),
        genre: form.genre,
        link: form.link.trim(),
        blurb: form.blurb.trim(),
      });
      setForm(initialForm);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border border-[var(--border)] p-6 bg-white dark:bg-zinc-900/50">
      <h2 className="text-lg font-semibold text-[var(--foreground)]">
        Add a recommendation
      </h2>
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-[var(--foreground)] mb-1">
          Title
        </label>
        <input
          id="title"
          type="text"
          value={form.title}
          onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
          placeholder="e.g. Movie or show name"
          className="w-full rounded-md border border-[var(--border)] bg-transparent px-3 py-2 text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
        />
      </div>
      <div>
        <label htmlFor="genre" className="block text-sm font-medium text-[var(--foreground)] mb-1">
          Genre
        </label>
        <select
          id="genre"
          value={form.genre}
          onChange={(e) => setForm((f) => ({ ...f, genre: e.target.value as Genre }))}
          className="w-full rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
        >
          {GENRES.map((g) => (
            <option key={g} value={g}>
              {GENRE_LABELS[g]}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="link" className="block text-sm font-medium text-[var(--foreground)] mb-1">
          Link
        </label>
        <input
          id="link"
          type="url"
          value={form.link}
          onChange={(e) => setForm((f) => ({ ...f, link: e.target.value }))}
          placeholder="https://..."
          className="w-full rounded-md border border-[var(--border)] bg-transparent px-3 py-2 text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
        />
      </div>
      <div>
        <label htmlFor="blurb" className="block text-sm font-medium text-[var(--foreground)] mb-1">
          Short blurb
        </label>
        <textarea
          id="blurb"
          value={form.blurb}
          onChange={(e) => setForm((f) => ({ ...f, blurb: e.target.value }))}
          placeholder="Why you recommend it..."
          rows={3}
          className="w-full rounded-md border border-[var(--border)] bg-transparent px-3 py-2 text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] resize-none"
        />
      </div>
      {error && (
        <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
      <button
        type="submit"
        className="rounded-lg bg-[var(--accent)] text-white px-4 py-2 font-medium hover:opacity-90 transition"
      >
        Add recommendation
      </button>
    </form>
  );
}
