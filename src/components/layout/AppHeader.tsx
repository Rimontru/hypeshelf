"use client";

import Link from "next/link";
import {
  SignInButton,
  SignUpButton,
  UserButton,
  SignedIn,
  SignedOut,
} from "@clerk/nextjs";

export function AppHeader() {
  return (
    <header className="border-b border-[var(--border)] bg-white/80 dark:bg-zinc-900/80 backdrop-blur sticky top-0 z-10">
      <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="font-semibold text-[var(--foreground)] hover:opacity-80"
        >
          HypeShelf
        </Link>
        <nav className="flex items-center gap-4">
          <SignedIn>
            <Link
              href="/shelf"
              className="text-sm text-[var(--muted)] hover:text-[var(--foreground)]"
            >
              My shelf
            </Link>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
          <SignedOut>
            <Link
              href="/"
              className="text-sm text-[var(--muted)] hover:text-[var(--foreground)]"
            >
              Home
            </Link>
            <SignInButton mode="modal">
              <button
                type="button"
                className="text-sm font-medium text-[var(--foreground)] hover:opacity-80"
              >
                Sign in
              </button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button
                type="button"
                className="text-sm font-medium text-[var(--foreground)] hover:opacity-80"
              >
                Sign up
              </button>
            </SignUpButton>
          </SignedOut>
        </nav>
      </div>
    </header>
  );
}
