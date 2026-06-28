# Quality Requirements

This document defines maintained Assignment 4 quality requirements for KOYASH. The model follows ISO/IEC 25010 terminology and links each requirement to automated quality requirement tests.

## QR-001 Recommendation Functional Correctness

- **ISO/IEC 25010 characteristic:** Functional suitability
- **Sub-characteristic:** Functional correctness
- **Scenario:** Given a completed questionnaire, when KOYASH generates a skincare bag, then every displayed recommendation must come from the maintained product catalogue and include product name, brand, price, reason, usage guidance, and safety context.
- **Measure:** Automated tests verify that the recommendation engine returns 5–7 real catalogue products and includes required recommendation metadata.
- **Rationale:** The customer requires a real product-backed flow, not static placeholder advice.
- **Traceability:** `src/app/lib/recommendationEngine.ts`, `src/app/data/koyashProducts.ts`, `src/app/components/ResultsPage.tsx`
- **QRT:** `QRT-001`

## QR-002 Safety Filtering and User Error Protection

- **ISO/IEC 25010 characteristic:** Usability
- **Sub-characteristic:** User error protection
- **Scenario:** Given a user selects restrictions such as fragrance avoidance, allergen avoidance, acids avoidance, or vegan / cruelty-free preference, when recommendations are generated, then products violating those constraints should be excluded or clearly warned about.
- **Measure:** Automated tests verify that fragrance and vegan / cruelty-free restrictions affect returned products. The result page also displays safety notes and patch-test guidance.
- **Rationale:** KOYASH must avoid unsafe or misleading recommendations and must not present skincare advice as medical treatment.
- **Traceability:** `src/app/lib/recommendationEngine.ts`, `src/app/components/Questionnaire.tsx`, `src/app/components/ResultsPage.tsx`
- **QRT:** `QRT-002`

## QR-003 Build and Dataset Integrity

- **ISO/IEC 25010 characteristic:** Reliability
- **Sub-characteristic:** Maturity
- **Scenario:** Given the product catalogue and recommendation logic are maintained in the repository, when CI runs, then the catalogue should remain structurally valid and the app should build without errors.
- **Measure:** `npm run qa:dataset`, `npm run test`, and `npm run build` must pass in CI.
- **Rationale:** Product-backed recommendations rely on valid data and a deployable frontend bundle.
- **Traceability:** `.gitlab-ci.yml`, `scripts/check-product-data.mjs`, `package.json`
- **QRT:** `QRT-003`
