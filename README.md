# SHHAHU AI

A Next.js (App Router) website for SHHAHU AI: an AI chemistry assistant,
chemical plant directory, and laboratory calculator suite.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Pages

| Route               | Description                                              |
|---------------------|------------------------------------------------------------|
| `/`                  | Home — hero, feature grid, workflow, CTA                 |
| `/about`             | Company story, values, team, stats                       |
| `/ai-assistant`      | Chat UI for the AI Chemistry Assistant                   |
| `/chemical-plants`   | Searchable/filterable plant directory                    |
| `/lab-calculators`   | Molar mass, molarity, dilution, ideal gas, pH calculators |
| `/login`             | Demo login form                                           |
| `/register`          | Demo registration form                                    |
| `/admin`             | Admin dashboard — stats, usage chart, users, moderation   |
| `/contact`           | Contact form + contact info                               |

## Notes on what's real vs. demo

- **Calculators** (`/lab-calculators`) do real math — see `lib/chemistry.js`.
- **AI Assistant** (`/ai-assistant`) works out of the box using a small
  rule-based responder (`lib/assistant.js`) — it can balance a handful of
  common equations, compute molar mass, and estimate pH. To get full model
  answers, copy `.env.local.example` to `.env.local`, add an
  `ANTHROPIC_API_KEY`, and the API route at `app/api/chat/route.js` will use
  it automatically (falling back to the rule-based responder on any error).
- **Login / Register / Admin dashboard** are complete UIs with local React
  state — there's no real database or auth behind them yet. To make them
  production-ready, connect an auth provider (e.g. NextAuth, Clerk, Supabase
  Auth) and a database, then swap the `handleSubmit` / state logic in
  `app/login/page.jsx`, `app/register/page.jsx`, and `app/admin/page.jsx`
  for real API calls.

## Design system

- **Palette**: night-lab navy (`ink`), reagent teal accent, Bunsen-flame
  amber accent — defined in `tailwind.config.js`.
- **Type**: Space Grotesk (display), Inter (body), JetBrains Mono (data,
  formulas, code-like UI) — loaded via `next/font/google` in `app/layout.js`.
- **Signature motif**: the periodic-table-style "element tile"
  (`components/ElementTile.jsx`) used throughout for feature cards, steps,
  stats, and dashboard tiles.

## Stack

Next.js 14 (App Router), React 18, Tailwind CSS. No external UI kit.
