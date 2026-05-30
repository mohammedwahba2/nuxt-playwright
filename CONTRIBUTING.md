# Contributing

## Setup
```bash
git clone https://github.com/YOUR_USERNAME/nuxt4-playwright-starter.git
cd nuxt4-playwright-starter
npm install
```

## Running tests
```bash
npm test
npm run test:ui
```

## Adding a new test
1. Create your spec in `tests/e2e/`
2. Add a Page Object in `tests/e2e/pages/` if needed
3. Use `data-testid` attributes in your components
4. Run `npm test` before submitting

## Pull Request
- One feature per PR
- Tests must pass on all browsers
- Follow existing code style