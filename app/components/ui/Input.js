"use client";

import { forwardRef } from "react";

const Input = forwardRef(function Input({ className, ...props }, ref) {
  const cls = [
    "h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground shadow-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-ring",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return <input ref={ref} className={cls} {...props} />;
});

export default Input;

