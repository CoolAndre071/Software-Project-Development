# KOYASH Recommendation Engine

## Source Data

The current rule-based recommendation flow is derived from `ASSETS/Koyash.xlsx`.

The imported product catalogue is stored in:

- `src/app/data/koyashProducts.ts`

The recommendation logic is stored in:

- `src/app/lib/recommendationEngine.ts`

The source Excel file itself remains a local customer-provided asset and should not be committed unless the team explicitly decides to publish it.

## MVP Rule

The MVP recommendation flow does not use an LLM for product selection. It uses deterministic filtering and scoring over the product catalogue.

The result-card explanation layer now has an LLM-ready placeholder for the field `Почему подойдёт именно вам`. Until the approved LLM provider and prompt are connected, the UI displays `тут будет текст от LLM` and keeps deterministic fallback explanation data available internally.

- LLM placeholder guide: [llm-explanation-integration.md](llm-explanation-integration.md)

## Inputs Used

The questionnaire currently passes:

- skin type;
- main concerns;
- budget segment;
- restrictions such as allergens, fragrance, acids, vegan / cruelty-free;
- texture preference;
- routine preference.

## Filtering

The engine filters products by:

- budget segment;
- vegan and cruelty-free preferences;
- fragrance avoidance;
- acid avoidance;
- allergen / irritation risk avoidance.

If the selected budget leaves too few suitable products, the engine relaxes the budget filter and reports this on the result page.

## Scoring

Products are scored against user needs:

- sensitive skin prefers soothing and barrier-supporting products;
- oily skin prefers sebum-control and light products;
- dry skin prefers hydration and barrier support;
- acne-related concerns prefer BHA, zinc, azelaic-related, or anti-inflammatory products;
- pigmentation or dullness prefers brightening and antioxidant products;
- texture preference affects ranking.

## Output

The result page presents a skincare bag of real products with:

- product name and brand;
- category;
- price;
- product link when available;
- personalized explanation of why it fits the current user;
- usage guidance;
- active components from the dataset;
- labels;
- warnings and patch-test guidance.

## Safety Notes

KOYASH does not make medical claims and does not replace a dermatologist. The result page includes safety notes and a consultation link.
