# nuxt-playwright

Nuxt 4 + Playwright starter. I got tired of setting up the same testing boilerplate on every project — Playwright config, Docker, GitHub Actions CI across multiple browsers. So I built this once and made it reusable.

Clone it, run `npm install`, and you're ready to write tests.

## What's included

- Nuxt 4 with the new `app/` directory structure
- Playwright E2E testing across Chrome, Firefox, Safari, and Mobile
- Page Object Model pattern — tests stay clean as the project grows
- Docker + docker-compose for dev and production
- GitHub Actions CI — all browsers tested on every push
- TypeScript strict mode throughout
- API testing with Playwright request fixtures

## Quick Start

```bash
git clone https://github.com/mohammedwahba2/nuxt-playwright.git
cd nuxt-playwright
npm install
npx playwright install
npm run dev
```

## Running Tests

```bash
# Run all tests
npm test

# Open Playwright UI
npm run test:ui

# See the browser while tests run
npm run test:headed

# View the last HTML report
npm run test:report
```

## Docker

```bash
# Production
docker compose up app

# Development with hot reload
docker compose up app-dev

# Run tests inside Docker
docker compose up playwright
```

## Project Structure

```
nuxt-playwright/
├── app/
│   ├── composables/
│   ├── layouts/
│   ├── pages/
│   └── app.vue
├── server/api/
├── tests/e2e/
│   ├── fixtures/
│   ├── pages/          # Page Object Models
│   ├── support/
│   ├── home.spec.ts
│   ├── about.spec.ts
│   ├── navigation.spec.ts
│   └── api.spec.ts
├── .github/workflows/
├── Dockerfile
├── docker-compose.yml
├── nuxt.config.ts
└── playwright.config.ts
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm test` | Run all E2E tests |
| `npm run test:ui` | Playwright UI mode |
| `npm run test:headed` | Run with visible browser |
| `npm run test:report` | Open HTML report |
| `npm run typecheck` | TypeScript check |

## Why Playwright

Faster than Cypress, true multi-browser support out of the box, better TypeScript, and actively maintained by Microsoft. For any new project in 2025+ I wouldn't reach for Cypress.