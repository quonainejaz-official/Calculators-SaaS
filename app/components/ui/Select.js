"use client";

export default function Select({ className, ...props }) {
  const cls = [
    "h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground shadow-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-ring",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return <select className={cls} {...props} />;
}

