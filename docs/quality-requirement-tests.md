# Quality Requirement Tests

This document maps KOYASH quality requirements to automated checks maintained in the repository.

## QRT-001 Recommendation Engine Unit Test

- **Linked quality requirement:** `QR-001`
- **Automated evidence:** `tests/recommendationEngine.test.ts`
- **Command:** `npm run test`
- **CI job:** `node_quality`
- **Verification:** Confirms that generated recommendation plans contain real catalogue products, required routine steps, prices, links, safety notes, and a bounded 5–7 item skincare bag.
- **Evidence type:** Automated unit / quality requirement test.

## QRT-002 Safety and Restriction Filtering Test

- **Linked quality requirement:** `QR-002`
- **Automated evidence:** `tests/recommendationEngine.test.ts`
- **Command:** `npm run test`
- **CI job:** `node_quality`
- **Verification:** Confirms that vegan / cruelty-free and fragrance restrictions change the returned recommendation set and avoid restricted products.
- **Evidence type:** Automated unit / quality requirement test.

## QRT-003 Dataset Integrity and Build Gate

- **Linked quality requirement:** `QR-003`
- **Automated evidence:** `scripts/check-product-data.mjs`, `npm run build`
- **Commands:** `npm run qa:dataset`, `npm run build`
- **CI jobs:** `node_quality`, `vite_build`
- **Verification:** Confirms that the customer product catalogue contains 69 valid products with required fields and that the Vite app builds successfully.
- **Evidence type:** Additional automated QA check plus build gate.

## Local Verification

Run all maintained quality gates locally:

```bash
npm run ci
```

Run checks separately:

```bash
npm run qa:dataset
npm run test
npm run build
```
