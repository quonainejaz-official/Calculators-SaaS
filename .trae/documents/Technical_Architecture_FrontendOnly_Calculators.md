## 1.Architecture design
```mermaid
graph TD
  A["User Browser"] --> B["Next.js Frontend Application (JS)"]
  B --> C["Local Calculation Engine (Pure Functions)"]
  B --> D["UI State (React State)"]
  B --> E["Browser APIs (Clipboard / Share / prefers-color-scheme)"]

  subgraph "Frontend Layer"
    B
    C
    D
    E
  end
```

## 2.Technology Description
- Frontend: Next.js (App Router) + React 18, **JavaScript only** (no `.ts` / `.tsx`)
- Styling: Tailwind CSS (dark mode via class strategy)
- Animations: Framer Motion (panel transitions, command palette)
- Forms/validation: controlled inputs + client-side validation helpers
- SEO/meta: Next.js static `metadata` + JSON-LD snippets
- Backend: None (no API routes)
- Database: None

## 3.Route definitions
| Route | Purpose |
|-------|---------|
| / | Home page containing tabbed calculators (Loan/Age/BMI), theme toggle, and command palette |
| /help | Help page with usage instructions, formulas, assumptions, and disclaimers |

## 4.Client-side Calculator Switching (No Reload)
- Implement a client component tab switcher controlling an `activeCalculator` state.
- Render the active calculator panel only; optionally animate transitions.
- Optionally lazy-load calculator panels via `next/dynamic` (client-only) to reduce initial bundle size.

## 5.Input Validation & Quick Actions
- Validate in-browser on change and/or on submit intent; show inline errors.
- Implement quick actions:
  - Copy: `navigator.clipboard.writeText(...)`
  - Share (optional): `navigator.share(...)` when available, fallback to copying generated text
  - Reset: clear form state and any related localStorage state

## 6.SEO (Google + Content SEO)
- Use static metadata (title/description/canonical/OpenGraph/Twitter) per route.
- Add JSON-LD structured data for the website and calculators.
- Provide static `robots.txt` and `sitemap.xml` for Search Console.
- Ensure semantic HTML (H1/H2/H3), accessible labels, and good Core Web Vitals.

## 7.Google AdSense (Optional, Frontend-only)
- Load AdSense script via `next/script` using a public env var (e.g., `NEXT_PUBLIC_ADSENSE_CLIENT`).
- Encapsulate ad slots in a small client component so placements are consistent and responsive.
- Keep ads disabled by default unless a publisher ID is configured.

## 8.Data model(if applicable)
Not applicable (frontend-only).
