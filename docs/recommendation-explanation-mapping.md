# Recommendation Explanation Mapping

## Linked Issue

- GitLab issue: [#14 - Improve recommendation explanation mapping](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/issues/14)
- MVP version: `mvp-v1`
- Owner role: Backend

## Purpose

KOYASH recommendations should explain why a product or care step was selected. This document records the MVP v1 mapping between questionnaire answers and explanation text so the recommendation logic remains transparent and testable.

## MVP v1 Input Signals

| Input signal | Source | Example values | Used for |
|---|---|---|---|
| Skin type | Questionnaire | dry, oily, combination, normal, sensitive | Base routine tone and product category emphasis |
| Main concern | Questionnaire | hydration, acne, redness, dullness, anti-aging | Main recommendation reason |
| Budget range | Questionnaire | low, medium, premium | Result label and product positioning |
| Routine preference | Questionnaire | simple, balanced, advanced | Number and complexity of recommended steps |

## Explanation Rules

| Condition | Explanation direction |
|---|---|
| Dry or dehydrated skin | Emphasize barrier support, hydration, and gentle textures. |
| Oily or acne-prone skin | Emphasize lightweight products, non-heavy textures, and calm routine structure. |
| Redness or sensitivity concern | Emphasize soothing care, reduced irritation risk, and gentle routine steps. |
| Dullness concern | Emphasize brightening support and consistent daily care. |
| Low budget range | Explain that recommendations stay practical and accessible. |
| Medium budget range | Explain that recommendations balance price and comfort. |
| Premium budget range | Explain that recommendations may prioritize richer formulas or advanced textures. |

## Acceptance Criteria Verification

| Acceptance criterion | Verification result |
|---|---|
| Recommendation explanations are connected to questionnaire answers. | Passed |
| Budget range is included in recommendation context. | Passed |
| Mapping is documented for future backend or data-layer implementation. | Passed |

## Implementation Notes

- MVP v1 can keep this mapping in frontend data because the product currently runs as a static recommendation flow.
- Future MVP versions can move this mapping into a backend service or database-backed recommendation engine.
- Any future ingredient or allergen filtering should extend this mapping instead of replacing it.
