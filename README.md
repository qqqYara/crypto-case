# Crypto Case

A crypto market dashboard built with Angular 20, NgRx, Tailwind CSS, and the CoinGecko Pro REST API.

## Stack

- **Angular 20+** with standalone components and Angular CLI
- **TypeScript** (strict mode)
- **Tailwind CSS v4**
- **NgRx + RxJS** for global state and side effects
- **ApexCharts** (`ng-apexcharts`) for price charts
- **Jest** for unit tests
- **Playwright** for end-to-end tests
- **CoinGecko Pro API** for market data

## Prerequisites

- Node.js `^20.19.0`, `^22.12.0`, or `^24.0.0`
- npm 8+

If you use nvm:

```bash
nvm use 20
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Configure your CoinGecko API key:

```bash
cp src/environments/secrets.example.ts src/environments/secrets.ts
```

Edit `src/environments/secrets.ts` and set your Pro API key.

3. Start the dev server:

```bash
npm start
```

Open [http://localhost:4200](http://localhost:4200).

## Scripts

| Command | Description |
| --- | --- |
| `npm start` | Run the dev server |
| `npm run build` | Production build |
| `npm test` | Run Jest unit tests |
| `npm run test:watch` | Jest in watch mode |
| `npm run test:coverage` | Jest with coverage |
| `npm run e2e` | Run Playwright E2E tests |
| `npm run e2e:ui` | Playwright UI mode |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/app/
├── core/           # API services, interceptors, models
├── features/       # Feature modules/components (dashboard)
├── layout/         # App shell and layout
└── store/          # NgRx store (actions, effects, reducers, selectors)
```

## API Configuration

Market data is fetched from the [CoinGecko Pro API](https://docs.coingecko.com/). The API key is injected via an HTTP interceptor (`x-cg-pro-api-key` header) and loaded from the gitignored `secrets.ts` file.

## Testing

Unit tests:

```bash
npm test
```

End-to-end tests (install browsers once):

```bash
npx playwright install
npm run e2e
```

## Environment Files

| File | Purpose |
| --- | --- |
| `environment.ts` | Development defaults |
| `environment.prod.ts` | Production overrides |
| `secrets.ts` | Local API key (gitignored) |
| `secrets.example.ts` | Template for secrets |
