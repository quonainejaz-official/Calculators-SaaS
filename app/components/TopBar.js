"use client";

import Link from "next/link";
import Button from "./ui/Button";
import ThemeToggle from "./ThemeToggle";

const tabs = [
  { key: "loan", label: "Loan" },
  { key: "age", label: "Age" },
  { key: "bmi", label: "BMI" },
];

export default function TopBar({ activeKey, onChangeTab, onOpenPalette }) {
  return (
    <div className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-3 md:px-6">
        <Link href="/" className="text-sm font-semibold tracking-tight">
          Calculators
        </Link>

        <div
          role="tablist"
          aria-label="Calculator tabs"
          className="ml-1 flex flex-1 items-center gap-1"
        >
          {tabs.map((t, idx) => {
            const active = t.key === activeKey;
            return (
              <button
                key={t.key}
                role="tab"
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                className={[
                  "h-9 rounded-full px-3 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  active ? "bg-muted text-foreground" : "text-foreground/70 hover:bg-muted",
                ].join(" ")}
                onClick={() => onChangeTab(t.key)}
                onKeyDown={(e) => {
                  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
                  e.preventDefault();
                  const dir = e.key === "ArrowRight" ? 1 : -1;
                  const nextIdx = (idx + dir + tabs.length) % tabs.length;
                  onChangeTab(tabs[nextIdx].key);
                }}
                type="button"
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onOpenPalette}
            type="button"
          >
            Ctrl/⌘+K
          </Button>
          <Link
            href="/help"
            className="rounded-xl px-3 py-2 text-sm text-foreground/80 transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Help
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}

