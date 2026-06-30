"use client";

export default function Button({
  as,
  className,
  variant,
  size,
  disabled,
  ...props
}) {
  const Comp = as || "button";

  const v = variant || "primary";
  const s = size || "md";

  const base =
    "inline-flex items-center justify-center rounded-xl font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-60 disabled:pointer-events-none";
  const variants = {
    primary: "bg-accent text-accent-foreground hover:brightness-95",
    secondary: "bg-surface text-foreground border border-border hover:bg-muted",
    ghost: "bg-transparent text-foreground hover:bg-muted",
  };
  const sizes = {
    sm: "h-9 px-3 text-sm",
    md: "h-10 px-4 text-sm",
    lg: "h-11 px-5 text-sm",
  };

  const cls = [base, variants[v] || variants.primary, sizes[s] || sizes.md, className]
    .filter(Boolean)
    .join(" ");

  return <Comp className={cls} disabled={disabled} {...props} />;
}

