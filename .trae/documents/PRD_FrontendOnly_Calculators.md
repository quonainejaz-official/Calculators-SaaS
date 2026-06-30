## 1. Product Overview
A frontend-only calculators web app that lets you compute Loan payments, Age, and BMI in one place.
It’s designed to feel “SaaS-like” (polished UI, tabs, dark mode, command palette) but runs entirely in the browser.

**Implementation constraint:** JavaScript only (no `.ts` / `.tsx`).

## 2. Core Features

### 2.1 Feature Module
Our calculators requirements consist of the following main pages:
1. **Home (Calculator Hub)**: top navigation, calculator tabs (Loan/Age/BMI), inputs, results, quick actions (reset/copy/share), theme toggle, command palette.
2. **Help**: usage guidance, formula explanations, limitations and disclaimers, deep links to sections.

### 2.2 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Home (Calculator Hub) | Header & Navigation | Show site title; switch calculators via tabs (no page reload); provide theme toggle; link to Help. |
| Home (Calculator Hub) | Command Palette | Open with Ctrl/⌘+K; search actions; jump to Loan/Age/BMI; run utilities (reset/copy); close on Esc/click-outside. |
| Home (Calculator Hub) | Loan Calculator | Enter principal, APR, term (months/years) and optional start date; validate inputs; compute monthly payment, total paid, total interest; display result summary. |
| Home (Calculator Hub) | Age Calculator | Enter date of birth and optional “as of” date; validate date ranges; compute age (years/months/days); display readable breakdown. |
| Home (Calculator Hub) | BMI Calculator | Enter height/weight with metric + imperial switch; validate inputs; compute BMI; display category label and brief interpretation text. |
| Home (Calculator Hub) | Utility Actions | Reset current calculator; copy results to clipboard; share results as generated text; show inline validation errors and empty states. |
| Home (Calculator Hub) | Accessibility & Responsive | Keep keyboard navigable tabs; show visible focus states; use ARIA labels for form fields; adapt layout from desktop to mobile. |
| Home (Calculator Hub) | SEO & Ads (Frontend-only) | Provide static meta tags; add JSON-LD; expose robots/sitemap; allow optional AdSense slots enabled only when publisher ID is configured. |
| Help | Content Sections | Explain how each calculator works; describe assumptions/limitations; include disclaimers (“informational only”). |
| Help | Navigation | Provide return to Home; support deep-links to Loan/Age/BMI help sections. |

## 3. Core Process
**Primary User Flow (All Users)**
1. You open Home and choose a calculator via tabs (or Ctrl/⌘+K).
2. You enter inputs; the UI validates and computes results.
3. You copy/share results, adjust values, or reset the current calculator.
4. You optionally switch theme and visit Help for formulas/assumptions.

```mermaid
graph TD
  A["Home (Calculator Hub)"] --> B["Loan Tab"]
  A --> C["Age Tab"]
  A --> D["BMI Tab"]
  A --> E["Help"]
  B --> A
  C --> A
  D --> A
  E --> A
```
