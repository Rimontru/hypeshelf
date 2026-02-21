import Link from "next/link";
import { SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";
import { LatestRecommendations } from "@/components/recommendations/LatestRecommendations";

export default function HomePage() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <section className="space-y-6">
        <h2 className="text-lg font-semibold text-[var(--foreground)]">
        Collect and share the stuff you&apos;re hyped about.
        </h2>
        <LatestRecommendations limit={5} />
      </section>

      <section className="mt-10 text-center">
        <SignedOut>
          <SignInButton mode="modal">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-lg bg-[var(--accent)] text-white px-5 py-2.5 font-medium hover:opacity-90 transition"
            >
              Sign in to add yours
            </button>
          </SignInButton>
        </SignedOut>
        <SignedIn>
          <Link
            href="/shelf"
            className="inline-flex items-center justify-center rounded-lg bg-[var(--accent)] text-white px-5 py-2.5 font-medium hover:opacity-90 transition"
          >
            Go to my shelf
          </Link>
        </SignedIn>
      </section>
    </main>
  );
}
