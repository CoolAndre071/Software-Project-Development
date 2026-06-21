# Ingredient Exclusion Plan

## Linked Issue

- GitLab issue: [#6 - Avoid allergens or unwanted ingredients](https://gitlab.pg.innopolis.university/swpkoyash/koyash/-/issues/6)
- Target MVP version: `mvp-v2`
- Owner role: Backend

## Purpose

Ingredient exclusion is outside the delivered MVP v1 scope, but it is important for the next recommendation-engine iteration. This document records how KOYASH can support allergen and unwanted-ingredient avoidance without changing the current MVP v1 flow.

## Proposed Data Model

| Entity | Fields | Purpose |
|---|---|---|
| User preference | `excludedIngredients`, `sensitivityNotes` | Stores ingredients the user wants to avoid. |
| Product | `name`, `category`, `ingredients`, `tags` | Makes product matching filterable. |
| Exclusion rule | `ingredient`, `matchType`, `severity` | Defines how ingredient conflicts are detected. |
| Recommendation result | `includedProducts`, `excludedProducts`, `exclusionReasons` | Keeps the recommendation transparent. |

## Matching Rules

| Rule | Behavior |
|---|---|
| Exact ingredient match | Exclude a product when its ingredient list contains the exact excluded ingredient. |
| Alias match | Exclude a product when an ingredient appears under a known synonym or spelling variant. |
| Sensitivity match | Warn or exclude products connected to common sensitivity triggers. |
| Unknown ingredient list | Mark the product as not verified instead of silently recommending it. |

## API-Level Direction

Future backend implementation can expose recommendation filtering as:

```text
POST /recommendations
```

Expected request inputs:

- questionnaire answers
- budget range
- excluded ingredients
- optional sensitivity notes

Expected response additions:

- filtered recommendations
- excluded product count
- human-readable exclusion reasons

## Acceptance Criteria Draft

| Acceptance criterion | Verification approach |
|---|---|
| The user can provide ingredients they want to avoid. | Add questionnaire field or profile preference in MVP v2. |
| Products with excluded ingredients are not recommended. | Unit-test exact and alias matching rules. |
| The result page explains why products were excluded. | Check recommendation response includes exclusion reasons. |
| Unknown ingredient data is handled safely. | Mark products as not verified or avoid recommending them. |

## MVP v1 Impact

- No MVP v1 UI or recommendation behavior changes are required.
- The plan keeps the current MVP v1 stable while preparing the next backend/data-layer scope.
- The work is linked to issue `#6` as planning evidence, not as full story completion.
