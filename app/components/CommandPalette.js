"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Input from "./ui/Input";

function groupBy(actions) {
  const groups = new Map();
  for (const a of actions) {
    const g = a.group || "Actions";
    if (!groups.has(g)) groups.set(g, []);
    groups.get(g).push(a);
  }
  return Array.from(groups.entries()).map(([name, items]) => ({ name, items }));
}

export default function CommandPalette({ onClose, actions }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    window.setTimeout(() => inputRef.current && inputRef.current.focus(), 0);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) => {
      const hay = `${a.label} ${a.keywords || ""}`.toLowerCase();
      return hay.includes(q);
    });
  }, [actions, query]);

  const flat = useMemo(() => filtered, [filtered]);
  const grouped = useMemo(() => groupBy(filtered), [filtered]);
  const selected = flat[activeIndex] || null;

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, Math.max(flat.length - 1, 0)));
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
        return;
      }
      if (e.key === "Enter") {
        if (!selected || selected.disabled) return;
        e.preventDefault();
        Promise.resolve(selected.perform()).finally(() => onClose());
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [flat.length, onClose, selected]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="mt-10 w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-surface shadow-xl">
        <div className="border-b border-border p-3">
          <Input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search actions…"
            aria-label="Search actions"
          />
        </div>

        <div className="max-h-[60vh] overflow-auto p-2">
          {flat.length === 0 ? (
            <div className="px-3 py-8 text-center text-sm text-foreground/70">
              No results.
            </div>
          ) : (
            grouped.map((g) => (
              <div key={g.name} className="mb-2">
                <div className="px-3 py-2 text-xs font-semibold text-foreground/60">
                  {g.name}
                </div>
                <div className="flex flex-col">
                  {g.items.map((a) => {
                    const idx = flat.findIndex((x) => x.id === a.id);
                    const active = idx === activeIndex;
                    return (
                      <button
                        key={a.id}
                        type="button"
                        disabled={Boolean(a.disabled)}
                        className={[
                          "flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
                          active ? "bg-muted" : "hover:bg-muted",
                          a.disabled ? "opacity-50" : "",
                        ].join(" ")}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => {
                          if (a.disabled) return;
                          Promise.resolve(a.perform()).finally(() => onClose());
                        }}
                      >
                        <span>{a.label}</span>
                        {a.disabled ? (
                          <span className="text-xs text-foreground/60">Unavailable</span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border px-3 py-2 text-xs text-foreground/60">
          <span>↑↓ to navigate • Enter to run</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}

