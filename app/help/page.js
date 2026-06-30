import HelpHeader from "../components/HelpHeader";
import Card from "../components/ui/Card";
import Link from "next/link";

export const metadata = {
  title: "Help — Formulas & Assumptions",
  description: "Learn how loan, age, and BMI calculations work.",
  alternates: {
    canonical: "/help",
  },
  openGraph: {
    title: "Help — Formulas & Assumptions",
    description: "Learn how loan, age, and BMI calculations work.",
    url: "/help",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Help — Formulas & Assumptions",
    description: "Learn how loan, age, and BMI calculations work.",
  },
};

export default function HelpPage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Help — Formulas & Assumptions",
    url: `${siteUrl.replace(/\/$/, "")}/help`,
    isPartOf: {
      "@type": "WebSite",
      name: "Calculators",
      url: siteUrl,
    },
  };

  const toc = [
    { id: "loan", label: "Loan" },
    { id: "age", label: "Age" },
    { id: "bmi", label: "BMI" },
    { id: "privacy", label: "Privacy" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <HelpHeader />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 md:px-6">
        <div className="mb-6">
          <h1 className="text-xl font-semibold tracking-tight">
            Help — Formulas & assumptions
          </h1>
          <p className="mt-1 text-sm text-foreground/70">
            Explanations are simplified and intended for informational use.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Card className="p-4 lg:sticky lg:top-20">
              <details className="lg:hidden" open>
                <summary className="cursor-pointer text-sm font-semibold">
                  Table of contents
                </summary>
                <nav className="mt-3 flex flex-col gap-2">
                  {toc.map((t) => (
                    <a
                      key={t.id}
                      href={`#${t.id}`}
                      className="rounded-xl px-3 py-2 text-sm text-foreground/80 transition hover:bg-muted"
                    >
                      {t.label}
                    </a>
                  ))}
                </nav>
              </details>

              <div className="hidden lg:block">
                <p className="text-sm font-semibold">On this page</p>
                <nav className="mt-3 flex flex-col gap-2">
                  {toc.map((t) => (
                    <a
                      key={t.id}
                      href={`#${t.id}`}
                      className="rounded-xl px-3 py-2 text-sm text-foreground/80 transition hover:bg-muted"
                    >
                      {t.label}
                    </a>
                  ))}
                </nav>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-8">
            <div className="grid gap-4">
              <Card id="loan" className="scroll-mt-24 p-4 lg:p-6">
                <h2 className="text-base font-semibold">Loan</h2>
                <p className="mt-2 text-sm text-foreground/80">
                  The loan calculator estimates amortized payments using a
                  fixed interest rate and a fixed term.
                </p>
                <ul className="mt-3 list-disc pl-5 text-sm text-foreground/80">
                  <li>
                    Principal: the amount you borrow.
                  </li>
                  <li>
                    APR: annual percentage rate, converted to a monthly rate.
                  </li>
                  <li>
                    Term: number of months you repay over.
                  </li>
                </ul>
                <p className="mt-3 text-sm text-foreground/80">
                  Monthly payment depends on the interest rate and the number
                  of payments. Rounding differences between tools are normal.
                </p>
                <p className="mt-4 text-xs text-foreground/70">
                  Informational only. Taxes, fees, insurance, and variable rates
                  are not included.
                </p>
              </Card>

              <Card id="age" className="scroll-mt-24 p-4 lg:p-6">
                <h2 className="text-base font-semibold">Age</h2>
                <p className="mt-2 text-sm text-foreground/80">
                  The age calculator computes a calendar-based difference
                  between your date of birth and an “as of” date.
                </p>
                <ul className="mt-3 list-disc pl-5 text-sm text-foreground/80">
                  <li>
                    Years: full years since your birth date.
                  </li>
                  <li>
                    Months: full months after subtracting years.
                  </li>
                  <li>
                    Days: remaining days after subtracting years and months.
                  </li>
                </ul>
                <p className="mt-4 text-xs text-foreground/70">
                  Informational only. “Age” can be defined differently in
                  different contexts.
                </p>
              </Card>

              <Card id="bmi" className="scroll-mt-24 p-4 lg:p-6">
                <h2 className="text-base font-semibold">BMI</h2>
                <p className="mt-2 text-sm text-foreground/80">
                  BMI (Body Mass Index) is an estimate based on height and
                  weight.
                </p>
                <ul className="mt-3 list-disc pl-5 text-sm text-foreground/80">
                  <li>
                    Metric: BMI = kg / m²
                  </li>
                  <li>
                    Imperial: BMI = 703 × lb / in²
                  </li>
                </ul>
                <p className="mt-3 text-sm text-foreground/80">
                  Categories are broad ranges and may not apply equally across
                  all individuals.
                </p>
                <p className="mt-4 text-xs text-foreground/70">
                  Informational only. BMI is a screening metric and does not
                  diagnose health.
                </p>
              </Card>

              <Card id="privacy" className="scroll-mt-24 p-4 lg:p-6">
                <h2 className="text-base font-semibold">Privacy</h2>
                <p className="mt-2 text-sm text-foreground/80">
                  Calculations run locally in your browser. There are no
                  accounts and no data uploads.
                </p>
                <p className="mt-3 text-sm text-foreground/80">
                  Optional convenience features may store your last inputs in
                  `localStorage` on your device.
                </p>
              </Card>
            </div>

            <div className="mt-6">
              <Link
                href="/"
                className="inline-flex items-center rounded-xl border border-border bg-surface px-4 py-2 text-sm font-medium transition hover:bg-muted"
              >
                Return to Home
              </Link>
            </div>
          </div>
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

