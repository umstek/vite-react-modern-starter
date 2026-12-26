# Vite + React + TypeScript + TailwindCSS + Biome + Bun + Vitest

This template provides a minimal setup to get React working in Vite with a few modern tools. This also uses [SWC](https://swc.rs/) for Fast Refresh.

The Biome rules included here are the directly migrated rules from prettier and eslint from the original repo, while deduplicating and keeping all the recommended biome rules.

## Getting started

Use Node.js 22.12 or later in the 22.x series, 24.x, or 26+ to run Vitest 5.
Install dependencies with `npm ci` or `bun install --frozen-lockfile`.

- `npm run dev` starts the development server.
- `npm test -- --run` runs the tests once.
- `npm run coverage` runs the tests with V8 coverage.
- `npm run build` checks types and builds the app for production.
