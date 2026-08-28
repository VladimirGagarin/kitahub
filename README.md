# Kitahub

An interactive algorithm library and marketplace for modern developers. Explore classic computer-science algorithms with animated visualizations, plus AI-generated innovations — and purchase production-ready implementations tailored to your needs.

## Features

- **22 algorithms** across 7 categories (19 known + 3 AI-generated)
- **Interactive visualizations** and step-by-step walkthroughs
- **Knowledge puzzles** with real-world, math, science & logic scenarios
- **5 languages** per algorithm: Pseudocode, JavaScript, Python, C++, Java
- **Market page** with buy/confirm flow and price tags
- **Authentication** via Auth.js v5 (Google / Apple / Microsoft + Dev Login)
- **Persistence** via Prisma 7 + SQLite

## Tech Stack

- Next.js 16 (App Router, Turbopack) · React 19
- Tailwind CSS v4 · Framer Motion · Zustand
- Auth.js v5 (`next-auth@beta`) · Prisma 7 · better-sqlite3

## Getting Started

```bash
npm install
# create your .env.local (see Env Variables below)
npx prisma generate
npx prisma db push
npm run dev
```

## Env Variables

Create `.env.local` at the project root with:

```
DATABASE_URL="file:./dev.db"
AUTH_SECRET="<generate one, e.g. npx auth secret>"
AUTH_URL="http://localhost:3000"

# OAuth providers (optional for dev — Dev Login works without them)
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
AUTH_APPLE_ID=
AUTH_APPLE_SECRET=
AUTH_MICROSOFT_ENTRA_ID_ID=
AUTH_MICROSOFT_ENTRA_ID_SECRET=
AUTH_MICROSOFT_ENTRA_ID_ISSUER=
```

## Saving to GitHub

To back up the project source to GitHub (this app is full-stack and cannot be
deployed to GitHub Pages), run:

```bash
npm run backup
```

This stages all changes, commits with a timestamp, and pushes to the `origin`
remote.
