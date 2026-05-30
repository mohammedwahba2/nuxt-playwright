# Nuxt 4 + Playwright Starter 🚀

> A **Nuxt 4** + **Playwright** starter with **Docker** and **GitHub Actions** — zero config, production ready.

![CI](https://github.com/YOUR_USERNAME/nuxt4-playwright-starter/actions/workflows/ci.yml/badge.svg)
![Nuxt](https://img.shields.io/badge/Nuxt-4.x-00DC82?logo=nuxt.js)
![Playwright](https://img.shields.io/badge/Playwright-1.44-2EAD33?logo=playwright)
![Docker](https://img.shields.io/badge/Docker-ready-2496ED?logo=docker)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript)

## Why I built this

Setting up Nuxt 4 with proper E2E testing takes time — configuring Playwright, wiring up Docker, getting CI to run tests across multiple browsers. I kept repeating the same setup on every project, so I put it all together in one starter that just works.

Clone it, run `npm install`, and you're ready to write tests.

## ✨ What's included

- ⚡ Nuxt 4 with the new `app/` directory structure
- 🎭 Playwright E2E testing across Chrome, Firefox, Safari, and Mobile
- 📦 Page Object Model pattern — tests are clean and maintainable
- 🐳 Docker + docker-compose for dev and production
- ⚙️ GitHub Actions CI — all browsers tested on every push
- 🔷 TypeScript strict mode throughout
- 🧪 API testing with Playwright request fixtures

## 🚀 Quick Start

```bash
git clone https://github.com/YOUR_USERNAME/nuxt4-playwright-starter.git
cd nuxt4-playwright-starter
npm install
npx playwright install
npm run dev
```

## 🧪 Running Tests

```bash
# Run all tests
npm test

# Open Playwright UI (recommended)
npm run test:ui

# See the browser while tests run
npm run test:headed

# View the last HTML report
npm run test:report
```

## 🐳 Docker

```bash
# Production build
docker compose up app

# Development with hot reload
docker compose up app-dev

# Run E2E tests inside Docker
docker compose up playwright
```

## 📁 Project Structure
nuxt4-playwright-starter/
├── app/
│   ├── composables/       # useApi and other composables
│   ├── layouts/           # default.vue
│   ├── pages/             # index.vue, about.vue, error.vue
│   └── app.vue
├── server/api/            # hello.get.ts
├── tests/e2e/
│   ├── fixtures/          # shared test data
│   ├── pages/             # Page Object Models
│   ├── support/           # base classes
│   ├── home.spec.ts
│   ├── about.spec.ts
│   ├── navigation.spec.ts
│   └── api.spec.ts
├── .github/workflows/     # ci.yml
├── Dockerfile
├── docker-compose.yml
├── nuxt.config.ts
└── playwright.config.ts

## 📖 Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm test` | Run all E2E tests |
| `npm run test:ui` | Playwright UI mode |
| `npm run test:headed` | Run with visible browser |
| `npm run test:report` | Open HTML report |
| `npm run typecheck` | TypeScript check |

## Why Playwright over Cypress

Faster, true multi-browser support out of the box, better TypeScript, and actively developed by Microsoft. For new projects starting in 2025+ there's no reason to reach for Cypress.
