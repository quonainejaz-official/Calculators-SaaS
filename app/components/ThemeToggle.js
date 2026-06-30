"use client";

import { useMemo, useState } from "react";
import Button from "./ui/Button";

function getTheme() {
  if (typeof document === "undefined") return "light";
  const t = document.documentElement.getAttribute("data-theme");
  return t === "dark" ? "dark" : "light";
}

export default function ThemeToggle({ className }) {
  const [theme, setTheme] = useState(() => getTheme());

  const label = useMemo(() => (theme === "dark" ? "Dark" : "Light"), [theme]);

  return (
    <Button
      variant="secondary"
      size="sm"
      className={className}
      onClick={() => {
        const next = getTheme() === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem("theme", next);
        } catch {
        }
        setTheme(next);
      }}
      aria-label="Toggle theme"
      type="button"
    >
      Theme: {label}
    </Button>
  );
}

