export default function Card({ className, ...props }) {
  const cls = [
    "rounded-2xl border border-border bg-surface shadow-sm",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <div className={cls} {...props} />;
}

