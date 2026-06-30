# Page Design — Frontend-only Calculators (Desktop-first)

## Global Styles (All Pages)
- Layout system: Hybrid (CSS Grid for page shell + Flexbox for components)
- Breakpoints (desktop-first):
  - Desktop ≥ 1024px: centered container; optional two-column input/result layout
  - Tablet 768–1023px: single column; larger touch targets
  - Mobile < 768px: stacked sections; compact header; actions remain visible
- Design tokens (suggested):
  - Background: light `#F8FAFC`, dark `#0B1220`
  - Surface/card: light `#FFFFFF`, dark `#0F172A`
  - Text: light `#0F172A`, dark `#E5E7EB`
  - Accent: `#6366F1` (indigo), Border: light `#E5E7EB`, dark `#1F2937`
  - Radius: 12px cards, 10px inputs, pill tabs
- Typography: base 16px; heading scale 28/22/18; numeric outputs may use mono
- Buttons/links:
  - Primary: accent background, white text; hover darken; disabled 60% opacity
  - Secondary: transparent with border; hover surface tint
  - Links: accent text; underline on hover
- Dark mode: default to system; manual toggle; persist preference in `localStorage` and apply `class="dark"` on root
- Motion: 150–200ms transitions (color/shadow); modal fade + slight translate

## Shared Components
- Top Bar: left product name “Calculators”; center tabs (Loan/Age/BMI); right theme toggle + Help link
- Tabs: keyboard navigable (arrow keys), visible active indicator, clear focus ring
- Card: consistent padding (24 desktop / 16 mobile), subtle shadow, border
- Form Field: label + input + helper/error; numeric inputs with placeholders and constraints
- Result Summary: key/value rows; primary result emphasized
- Toast/Inline feedback: “Copied” confirmation and validation hints
- Command Palette (modal): Ctrl/⌘+K; search input + grouped actions; Esc/click-outside closes

---

## Page: Home (Calculator Hub)

### Meta Information
- Title: “Calculators — Loan, Age, BMI”
- Description: “Fast, private calculators in your browser: loan payments, age, and BMI.”
- Open Graph/Twitter: route-specific title/description

### Page Structure
- Centered container with header + one active calculator panel.
- Desktop layout: optionally two columns (inputs left, results right). Smaller screens stack results below inputs.

### Sections & Components
1. Header / Top Bar (shared)
2. Calculator Panel (tab content)
   - Loan
     - Inputs: principal, APR, term (years/months), optional start date
     - Results: monthly payment (primary), total payment, total interest
     - Actions: calculate (optional), reset, copy/share
     - States: inline errors for invalid ranges; empty state before first calculation
   - Age
     - Inputs: date of birth, “as of” date (defaults today)
     - Results: years (primary) + months/days breakdown
     - States: error if DOB > as-of
   - BMI
     - Inputs: unit toggle (metric/imperial), height, weight
     - Results: BMI (1 decimal) + category label + brief interpretation
     - States: prevent zero/negative values
3. Footer
   - Minimal disclaimer (“Informational only”) + Help link

---

## Page: Help

### Meta Information
- Title: “Help — Formulas & Assumptions”
- Description: “Learn how loan, age, and BMI calculations work.”

### Page Structure
- Desktop: two-column content layout (left sticky table-of-contents, right article).
- Mobile: TOC collapses into an accordion at the top.

### Sections & Components
1. Header / Top Bar (shared)
2. TOC (deep links): Loan / Age / BMI / Privacy
3. Content sections
   - Loan: explain principal/APR/term, amortization outputs, rounding notes
   - Age: explain as-of date and calendar-based breakdown
   - BMI: explain formula and unit conversion at a high level; limitations note
   - Privacy: state calculations run locally; no accounts; no upload
4. Footer: return-to-Home link
