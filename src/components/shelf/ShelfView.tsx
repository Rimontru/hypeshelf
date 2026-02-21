"use client";

import { Authenticated, AuthLoading, Unauthenticated } from "convex/react";
import { AddRecommendationForm } from "./AddRecommendationForm";
import { ShelfRecommendationsList } from "./ShelfRecommendationsList";

export function ShelfView() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-[var(--foreground)]">
          My shelf
        </h1>
        <p className="mt-1 text-[var(--muted)]">
          Add recommendations and see what everyone shared.
        </p>
      </header>

      <AuthLoading>
        <p className="text-sm text-[var(--muted)]">Loading…</p>
      </AuthLoading>
      <Unauthenticated>
        <p className="text-sm text-[var(--muted)]">Sign in to add recommendations.</p>
      </Unauthenticated>
      <Authenticated>
        <AddRecommendationForm />
      </Authenticated>

      <ShelfRecommendationsList />
    </div>
  );
}
