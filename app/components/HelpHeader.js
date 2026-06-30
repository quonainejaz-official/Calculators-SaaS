"use client";

import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function HelpHeader() {
  return (
    <div className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-6">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-sm font-semibold tracking-tight">
            Calculators
          </Link>
          <span className="text-sm text-foreground/60">Help</span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="rounded-xl px-3 py-2 text-sm text-foreground/80 transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Home
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}

