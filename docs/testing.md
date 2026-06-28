# Testing

KOYASH uses lightweight automated checks that can run locally and in GitLab CI without adding a separate test framework dependency.

## Commands

```bash
npm run qa:dataset
npm run test
npm run build
npm run ci
```

## Dataset QA Check

- **Command:** `npm run qa:dataset`
- **Script:** `scripts/check-product-data.mjs`
- **Purpose:** Validates the imported product catalogue structure.
- **Checks:** product count, unique IDs, required fields, positive prices, normalized budget segments, issue arrays, and URL-like product links.
- **Assignment 4 role:** Additional automated QA check distinct from build, unit tests, and link checking.

## Recommendation Engine Tests

- **Command:** `npm run test`
- **Test file:** `tests/recommendationEngine.test.ts`
- **Runner:** Vite SSR build + Node execution.
- **Purpose:** Tests deterministic recommendation behavior without LLM calls.
- **Checks:** real catalogue products, routine size, required care steps, total price, consultation link, safety disclaimer, low-budget behavior, vegan / cruelty-free filtering, and fragrance avoidance.

## Build Check

- **Command:** `npm run build`
- **Purpose:** Confirms that the React/Vite app compiles into a deployable frontend bundle.

## CI

GitLab CI runs:

- `node_quality`: installs dependencies, runs dataset QA, and runs recommendation tests.
- `vite_build`: installs dependencies and builds the app.
- `lychee`: keeps the existing link-checking job.

The quality gates are maintained project assets and should continue to run for later product work.
