"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import ToastProvider from "./ToastProvider";
import TopBar from "./TopBar";
import CommandPalette from "./CommandPalette";
import AdSenseSlot from "./AdSenseSlot";
import LoanPanel from "./calculators/LoanPanel";
import AgePanel from "./calculators/AgePanel";
import BmiPanel from "./calculators/BmiPanel";
import useLocalStorageState from "../hooks/useLocalStorageState";
import { useToast } from "./ToastProvider";

const tabOrder = ["loan", "age", "bmi"];

export default function CalculatorHub() {
  const router = useRouter();
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <ToastProvider>
      <CalculatorHubInner
        paletteOpen={paletteOpen}
        setPaletteOpen={setPaletteOpen}
        router={router}
      />
    </ToastProvider>
  );
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem("theme", next);
  } catch {
  }
  return next;
}

function CalculatorHubInner({
  paletteOpen,
  setPaletteOpen,
  router,
}) {
  const { toast } = useToast();
  const [active, setActive] = useLocalStorageState("calc.active", "loan");
  const [apis, setApis] = useState({});

  useEffect(() => {
    if (!tabOrder.includes(active)) setActive("loan");
  }, [active, setActive]);

  useEffect(() => {
    function onKeyDown(e) {
      const key = String(e.key || "");
      const isK = key.toLowerCase() === "k";
      if ((e.ctrlKey || e.metaKey) && isK) {
        e.preventDefault();
        setPaletteOpen(true);
        return;
      }
      if (key === "Escape") {
        setPaletteOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setPaletteOpen]);

  const actions = useMemo(() => {
    const changeTab = (key) => {
      setActive(key);
    };

    const api = apis && apis[active] ? apis[active] : null;

    return [
      {
        id: "nav-loan",
        group: "Navigate",
        label: "Go to Loan",
        keywords: "loan",
        perform: () => changeTab("loan"),
      },
      {
        id: "nav-age",
        group: "Navigate",
        label: "Go to Age",
        keywords: "age",
        perform: () => changeTab("age"),
      },
      {
        id: "nav-bmi",
        group: "Navigate",
        label: "Go to BMI",
        keywords: "bmi body mass index",
        perform: () => changeTab("bmi"),
      },
      {
        id: "nav-help",
        group: "Navigate",
        label: "Open Help",
        keywords: "help formulas assumptions",
        perform: () => router.push("/help"),
      },
      {
        id: "util-theme",
        group: "Utilities",
        label: "Toggle theme",
        keywords: "theme dark light",
        perform: () => {
          const next = toggleTheme();
          toast(`Theme: ${next}`);
        },
      },
      {
        id: "util-reset",
        group: "Utilities",
        label: "Reset current calculator",
        keywords: "reset clear",
        perform: () => {
          if (api && api.reset) {
            api.reset();
            toast("Reset.");
          }
        },
      },
      {
        id: "util-copy",
        group: "Utilities",
        label: "Copy results",
        keywords: "copy clipboard",
        perform: async () => {
          const text = api && api.getCopyText ? api.getCopyText() : "";
          if (!text) {
            toast("Nothing to copy.");
            return;
          }
          try {
            await navigator.clipboard.writeText(text);
            toast("Copied.");
          } catch {
            toast("Copy failed.");
          }
        },
      },
    ];
  }, [active, apis, router, setActive, toast]);

  return (
    <>
      <TopBar
        activeKey={active}
        onChangeTab={(key) => {
          const next = tabOrder.includes(key) ? key : "loan";
          setActive(next);
        }}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      {paletteOpen ? (
        <CommandPalette onClose={() => setPaletteOpen(false)} actions={actions} />
      ) : null}

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 md:px-6">
        <div className="mb-5">
          <h1 className="text-xl font-semibold tracking-tight">
            Fast calculators, in your browser
          </h1>
          <p className="mt-1 text-sm text-foreground/70">
            No accounts. No uploads. Informational only.
          </p>
        </div>

        <AdSenseSlot
          slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME}
          className="mb-5 min-h-[90px] rounded-2xl border border-dashed border-border bg-surface/50 p-3"
        />

        <div role="tabpanel" aria-label="Calculator panel">
          {active === "age" ? (
            <AgePanel onApi={(api) => setApis((s) => ({ ...s, age: api }))} />
          ) : active === "bmi" ? (
            <BmiPanel onApi={(api) => setApis((s) => ({ ...s, bmi: api }))} />
          ) : (
            <LoanPanel onApi={(api) => setApis((s) => ({ ...s, loan: api }))} />
          )}
        </div>

        <footer className="mt-8 border-t border-border pt-5 text-sm text-foreground/70">
          <p>
            Informational only. This site does not provide medical, legal, or
            financial advice.
          </p>
        </footer>
      </main>
    </>
  );
}

