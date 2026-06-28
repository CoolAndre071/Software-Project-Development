# LLM Explanation Integration Placeholder

KOYASH currently filters and ranks products deterministically. The future LLM integration should generate only the user-facing text in the product-card field:

- `Почему подойдёт именно вам`

The LLM must not replace product filtering, safety filtering, budget filtering, or product selection unless a later PBI explicitly changes the recommendation architecture.

## Current Placeholder

The placeholder module is:

- `src/app/lib/personalizedExplanation.ts`

It currently:

- builds an LLM-ready prompt from questionnaire answers and selected product data;
- keeps the fallback rule-based explanation available internally;
- displays `тут будет текст от LLM` in the product-card explanation field until the approved LLM integration is connected;
- exposes placeholder constants for the future endpoint, provider, prompt, and secret handling;
- avoids committing API keys or private prompts.

## Where to Insert Future LLM Details

Use these placeholders in `src/app/lib/personalizedExplanation.ts`:

| Placeholder | What to add later |
|---|---|
| `LLM_EXPLANATION_PROVIDER_PLACEHOLDER` | Approved LLM provider or internal service name |
| `LLM_EXPLANATION_ENDPOINT_PLACEHOLDER` | Backend/server action endpoint, not a raw browser-side secret call |
| `LLM_EXPLANATION_PROMPT_PLACEHOLDER` | Approved prompt for generating personalized explanation text |
| `LLM_EXPLANATION_API_KEY_ENV_PLACEHOLDER` | Server-side secret environment variable name |

## Prompt Contract

The future LLM response should:

- use a caring grandmother-like tone;
- reference the user's questionnaire answers;
- reference product role, category, actives, and safety context;
- avoid medical diagnosis and treatment claims;
- avoid pressure to buy;
- return 1-2 short sentences suitable for a product card;
- stay within approximately 260 characters.

## Safety Rule

If the LLM request fails, times out, or returns unsafe text, KOYASH should keep the existing rule-based fallback explanation.
