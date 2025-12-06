# CatalogAI

AI-powered SaaS for building store-ready WooCommerce and Shopify catalogs with validated templates, Anthropic Claude content generation, and a modern dashboard for managing jobs, credentials, and exports.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-38bdf8)
![NextAuth](https://img.shields.io/badge/Auth-NextAuth_v5-8b5cf6)
![License](https://img.shields.io/badge/license-MIT-green)

---

## Why CatalogAI

- **Official templates** – WooCommerce (49 columns) and Shopify (43 columns) XLSX templates that mirror the real CSV schemas, include instructions, color-coded required columns, and realistic product examples.
- **Full validation pipeline** – Formik + Yup and a TypeScript validator (`app/services/productValidator.service.ts`) enforce 30+ rules (GTIN, unit pricing, stock logic, sale windows) before data ever reaches the backend.
- **AI everywhere** – Uses Anthropic `claude-sonnet-4-20250514` for descriptions, SEO metadata, categorization, and feature bullets. Payload optimization and SEO injection at sync time are underway to reduce token usage 80%+.
- **Authenticated dashboard** – NextAuth v5 with Google OAuth and credentials login protects the dashboard (`/dashboard`) where users launch jobs, review progress, and trigger exports.
- **Backend integration** – The frontend delegations in `app/services/catalogApi.service.ts` talk to the Node/Express backend (`catalogAI-backend`) that runs Bull queues, Redis, MongoDB models, and product workers.
- **Roadmap in repo** – `DASHBOARD_PROGRESS.md`, `PROJECTPLAN.md`, and `SESSION_SUMMARY.md` track weekly execution, backend refactors, and WooCommerce API sync milestones.

---

## Architecture Overview

```
┌─────────────────────┐
│ Frontend (Next.js)  │
│  • App Router       │
│  • NextAuth v5      │
│  • Tailwind UI      │
│  • Formik + Yup     │
│  • XLSX/CSV tools   │
└──────────┬──────────┘
           │
           │ HTTPS (JWT)
           ▼
┌─────────────────────┐
│ Backend (Node.js)   │  catalogAI-backend
│  • Express REST API │  (Bull + Redis + Mongo)
│  • Validation       │
│  • Catalog Worker   │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ External Services   │
│  • Anthropic Claude │
│  • WooCommerce API  │ (sync planned)
└─────────────────────┘
```

- **Frontend** – Next.js 14 App Router, Tailwind, Lucide, Recharts, and protected routes for `/dashboard`, `/pricing`, `/how-it-works`, `/login`, and `/register`.
- **Backend** – Runs alongside this repo at `../catalogAI-backend`, exposing `/api/catalogs/*`, `/api/auth/*`, and worker endpoints used by `catalogApiService`.
- **Background processing** – Catalog jobs are validated, enqueued, and processed before storing WooCommerceProduct/ShopifyProduct documents referenced by Catalog documents (ObjectId arrays). Worker refactor + payload slimming is in progress (see roadmap).

---

## Key Features

### Template Engine (`app/api/templates/[platform]/route.ts`)
- Generates styled XLSX workbooks with:
  - Instruction sheet: description, valid values, sample, required flag.
  - Products sheet: clean headers (no `*` or `(AI)` markers) ready for import.
  - Eight WooCommerce examples (simple, variations, digital, low stock).
  - Nine Shopify examples (variants, unit pricing, gift cards, digital).
- Uses `xlsx-js-style` for formatting, color accents, and better readability.

### Validation Layer (`app/services/productValidator.service.ts`)
- Validates required fields, SKU uniqueness, pricing heuristics, GTIN formats.
- Platform-specific rules (WooCommerce variable parents skip price, Shopify unit pricing requires 4 columns together, etc.).
- Emits blocking errors plus non-blocking warnings so users can proceed with awareness.
- Shared schema between frontend and backend for defense-in-depth.

### Dashboard & Wizard (`app/dashboard`, `app/components/dashboard`)
- Auth-gated dashboard with metrics grid, recent catalog list, timeline, CTA cards.
- Wizard flow: choose platform → upload template → run validation → handoff to backend job queue → poll job status.
- Pricing, how-it-works, login, and register screens share the same design system.

### AI & Export Utilities (`lib/ai-service.ts`, `lib/csv-generator.ts`, `lib/pdf-generator.ts`)
- Anthropic Claude prompts for descriptions, features, and categorization.
- CSV generator outputs WooCommerce, Shopify, BigCommerce, Magento, and generic CSVs until the new backend sync completely supersedes CSV export.
- PDF generator (jsPDF) builds presentable catalogs for sharing outside e-commerce platforms.

### Authentication & Session Management (`auth.ts`, `middleware.ts`)
- NextAuth v5 with Google OAuth and credentials login that syncs users/tokens with the backend (`/api/auth/login`, `/api/auth/sync-oauth`).
- Middleware guards `/dashboard` routes and redirects authenticated users away from anonymous pages.

---

## Project Structure

```
.
├── app/
│   ├── api/
│   │   ├── process-catalog/route.ts      # Legacy CSV+AI endpoint (local mode)
│   │   ├── templates/[platform]/route.ts # XLSX template generator
│   │   └── dashboard/*                   # Reserved for dashboard data endpoints
│   ├── components/                       # Dashboard, auth, forms, charts
│   ├── config/                           # Platforms, validation, UI constants
│   ├── dashboard/                        # Auth-only dashboard page
│   ├── docs/                             # Marketing pages (how it works, pricing)
│   ├── hooks/, helpers/, services/       # Catalog API clients, validators
│   ├── login/, register/, page.tsx       # Public marketing + auth
│   └── globals.css, layout.tsx
├── lib/                                  # AI, CSV, PDF utilities
├── types/                                # Shared interfaces
├── DASHBOARD_PROGRESS.md                 # Weekly delivery log
├── PROJECTPLAN.md                        # Milestones & estimates
├── SESSION_SUMMARY.md                    # Pairing recaps / retro notes
├── auth.ts / auth.config.ts              # NextAuth config
├── middleware.ts                         # Route protection
├── tailwind.config.ts / tsconfig.json
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- An Anthropic API key
- Running instance of [`catalogAI-backend`](../catalogAI-backend) with MongoDB, Redis, and Bull queue configured (see backend README for setup)
- Google OAuth credentials (optional but recommended) and a NextAuth secret

### Installation

```bash
# 1. Clone
git clone https://github.com/AlquimiaStudio/CatalogAI.git
cd CatalogAI-main

# 2. Install dependencies
npm install

# 3. Create .env.local
cat <<'EOF' > .env.local
ANTHROPIC_API_KEY=your_anthropic_key
NEXT_PUBLIC_BACKEND_URL=http://localhost:8080
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=replace_me
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
EOF

# 4. Run dev server
npm run dev
```

The backend should run separately:

```bash
cd ../catalogAI-backend
npm install
npm run dev
```

---

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `ANTHROPIC_API_KEY` | Anthropic Claude access token used by `AIService` | Yes |
| `NEXT_PUBLIC_BACKEND_URL` | Base URL for catalog/auth API calls | Yes (unless using local-only mock endpoints) |
| `NEXTAUTH_SECRET` | Secret for NextAuth JWT encryption | Yes |
| `NEXTAUTH_URL` | Public URL of the Next.js app | Yes |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | OAuth credentials for Google login | Optional but recommended |
| `FACEBOOK_CLIENT_ID` / `FACEBOOK_CLIENT_SECRET` | OAuth credentials (provider currently disabled) | Optional |
| `NEXT_PUBLIC_APP_URL` | Marketing URL used in copy and links | Optional |

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Next.js in development mode |
| `npm run build` | Production build |
| `npm start` | Run production build locally |
| `npm run lint` | Run Next.js ESLint rules |

---

## API Surface

### Frontend Routes

- `GET /api/templates/[platform]` – Returns workbook buffers for `woocommerce` or `shopify`.
- `POST /api/process-catalog` – Legacy route that parses CSV uploads and calls Anthropic directly (handy for local testing without the backend). Production workflow should send data to `catalogApiService` which hits the backend.
- `GET /dashboard` – Guarded via `auth` middleware; renders metrics, jobs, and timeline components with mocked data until backend wiring is complete.

### Backend Integration (`catalogApiService`)

- `POST /api/catalogs/generate/woocommerce`
- `POST /api/catalogs/generate/shopify`
- `GET /api/catalogs/jobs/:id/status`
- `GET /api/catalogs/:id`
- `DELETE /api/catalogs/:id`

All requests propagate the JWT stored by NextAuth via the `x-token` header to keep backend sessions in sync.

---

## Current Status & Roadmap

| Area | Status | Notes |
|------|--------|-------|
| WooCommerce & Shopify templates | ✅ Done | 49/43 columns, instruction tabs, realistic examples |
| Frontend validations | ✅ Done | 30+ rules, warnings vs blocking errors |
| Backend validations & models | ✅ Done | WooCommerceProduct & ShopifyProduct schemas mirror templates |
| Worker refactor (ObjectId products + payload slimming) | 🚧 In progress | Move away from `Schema.Types.Mixed`, trim AI payloads, merge responses |
| SEO injection without polluting templates | 📋 Planned | Generate SEO fields internally and push via WooCommerce REST meta_data |
| WooCommerce REST sync | 📋 Planned | Manual push with plugin detection, progress UI, retry logic |
| CRUD on catalog products | 📋 Planned | Update/delete endpoints plus UI |
| Automated testing | 📋 Planned | Unit tests for validators, worker integration tests |

See `DASHBOARD_PROGRESS.md` for the exact date-by-date breakdown (latest: 26 Nov 2024).

---

## Documentation & References

- `DASHBOARD_PROGRESS.md` – Snapshot of completed phases, in-progress backend refactors, and upcoming tasks.
- `PROJECTPLAN.md` – Contracts, estimations, and milestone planning for Q1–Q4 2025.
- `SESSION_SUMMARY.md` – Notes from work sessions, blockers, and decisions.
- WooCommerce CSV schema reference – https://github.com/woocommerce/woocommerce/wiki/Product-CSV-Import-Schema
- Shopify CSV reference – https://help.shopify.com/en/manual/products/import-export/using-csv

---

## Known Issues

- Dashboard metrics, catalogs, and activity timeline still use mock data until backend endpoints are wired.
- Worker is still persisting `products` as `Schema.Types.Mixed`; ObjectId references exist in the schema but the queue needs to adopt them.
- No WooCommerce REST sync yet; all exports rely on CSV downloads until the integration ships.
- Tests are minimal; run manual validation after changes.

---

## Contributing

1. Fork the repository.
2. Create a branch (`git checkout -b feature/awesome`).
3. Install deps & run `npm run lint`.
4. Open a PR with screenshots or Loom when changing UI flows.

---

## License

MIT © Alquimia Studio
