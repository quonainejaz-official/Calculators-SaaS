import CalculatorHub from "./components/CalculatorHub";

export const metadata = {
  title: "Loan, Age, BMI",
  description: "Fast, private calculators in your browser: loan payments, age, and BMI.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Calculators — Loan, Age, BMI",
    description: "Fast, private calculators in your browser: loan payments, age, and BMI.",
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Calculators — Loan, Age, BMI",
    description: "Fast, private calculators in your browser: loan payments, age, and BMI.",
  },
};

export default function Home() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const normalized = siteUrl.replace(/\/$/, "");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "Calculators",
        url: normalized,
        description:
          "Fast, private calculators in your browser: loan payments, age, and BMI.",
      },
      {
        "@type": "SoftwareApplication",
        name: "Loan Calculator",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Any",
        url: `${normalized}/`,
      },
      {
        "@type": "SoftwareApplication",
        name: "Age Calculator",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Any",
        url: `${normalized}/`,
      },
      {
        "@type": "SoftwareApplication",
        name: "BMI Calculator",
        applicationCategory: "HealthApplication",
        operatingSystem: "Any",
        url: `${normalized}/`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CalculatorHub />
    </>
  );
}
