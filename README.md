# HireAI Marketing Website (by Rooman Technologies)

Production-ready Next.js + TypeScript + Tailwind CSS frontend for **HireAI** (`https://hiresolution.ai/`), built using the official Rooman Brand Kit (`Rooman_Brand_Kit`).

## Technology Stack

- **Framework:** Next.js (App Router)
- **UI Library:** React + TypeScript
- **Styling:** Tailwind CSS v4 + centralised CSS custom properties (`src/styles/tokens.css`)
- **Icons:** Lucide React
- **Animations:** Framer Motion (`<MotionConfig reducedMotion="user">`)
- **Typography:** Local Mona Sans WOFF2 variable font (`public/fonts/`)

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Optional: configure environment variables
cp .env.example .env.local

# 3. Start development server
npm run dev

# 4. Run typecheck, lint and production build
npm run typecheck
npm run lint
npm run build
npm run start
```

## Project Structure

- `public/brand/` — Official Rooman logos (colour, reverse SVG, shield icon, footer watermark SVG)
- `public/fonts/` — Local Mona Sans WOFF2 variable font files
- `src/styles/tokens.css` — Centralised Rooman brand colour, radius and typography tokens
- `src/config/site.ts` — Configurable external routes, API endpoints and approval flags
- `src/data/` — Separated content modules (`landing.ts`, `features.ts`, `pricing.ts`, `integrations.ts`, `navigation.ts`, `legal.ts`)
- `src/components/layout/` — `Navbar`, `Footer`, `PageHeader`
- `src/components/sections/` — Modular landing page and sub-page sections
- `src/components/forms/` — Validated `ContactForm` and `SignInForm`
- `src/app/` — Landing page and all public routes (`/features`, `/pricing`, `/integrations`, `/about`, `/contact`, `/privacy`, `/terms`, `/security`, `/gdpr`, `/jobs`, `/mock-interview`, `/developers`, `/signin`, `not-found.tsx`, `error.tsx`)

## Backend Integration Requirements

1. **Contact / Demo / Start-for-Free Form (`NEXT_PUBLIC_CONTACT_API_URL`):**
   - Expects `POST` JSON payload: `{ fullName, workEmail, organisation, intent, teamSize, message }`.
   - Must return HTTP `2xx` on actual persistence; the frontend displays success only after an HTTP `response.ok` response.
2. **Authentication & Workspace Portal (`NEXT_PUBLIC_HIREAI_SIGNIN_URL`, `NEXT_PUBLIC_HIREAI_SIGNUP_URL`, `NEXT_PUBLIC_AUTH_API_URL`):**
   - Wire `Sign in` and `Start for free` to the live HireAI application URLs or auth endpoint.
3. **Candidate Secondary Services (`NEXT_PUBLIC_MOCK_INTERVIEW_URL`, `NEXT_PUBLIC_PROFILER_URL`):**
   - Optional links for the 60-question profiler and mock interview runner; profiler stays hidden until `NEXT_PUBLIC_PROFILER_URL` is configured.
4. **Live Careers / Open Jobs Feed:**
   - `/jobs` currently shows clearly labelled sample listings until connected to an ATS/requisitions endpoint.
5. **Developer Portal (`NEXT_PUBLIC_DEVELOPER_DOCS_URL`):**
   - Link `/developers` to your hosted OpenAPI / REST API & MCP Server portal once live.

## Items Requiring Business, Security or Legal Approval

- **Statistics & Customer Logos (`src/config/site.ts`):** `10× Faster Hiring`, `98% Scoring Accuracy`, `50+ Companies` and customer/partner logos are hidden by default (`showUnverifiedStats: false`, `showCustomerLogos: false`) until supporting evidence and logo permissions are approved.
- **Commercial Pricing (`src/data/pricing.ts`):** `isCommercialPricingApproved` is `false` so unapproved prices and interview limits are not published; plans direct visitors to Contact Sales / Starter enquiry until approved.
- **Legal Revision Dates & Registered Entity Name (`src/config/site.ts`, `src/data/legal.ts`):** Confirm `Rooman Technologies Limited` vs `Rooman Technologies Pvt Ltd` and replace `[Date of approved revision]` via `NEXT_PUBLIC_LEGAL_LAST_UPDATED`.
- **Product Screenshots (`src/components/sections/ProductDemoSection.tsx`):** Replace the clearly labelled illustrative previews with approved live product screenshots when ready.
- **Security & Responsible AI Claims:** Verify engineering alignment for TLS, AES-256, AWS hosting, customer data isolation, RBAC, human-review practices and GDPR/DPDP compliance before launch.
