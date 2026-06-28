import assert from "node:assert/strict";
import { buildRecommendationPlan, CONSULTATION_URL } from "../src/app/lib/recommendationEngine";
import type { QuestionnaireAnswers } from "../src/app/components/Questionnaire";

const baseAnswers: QuestionnaireAnswers = {
  skinType: "oily",
  budgetRange: "medium",
  ageRange: "25-34",
  concerns: ["acne", "oiliness"],
  morningFeel: "shiny",
  lifestyle: "mixed",
  stress: "high",
  routinePreference: "basic",
  restrictions: [],
  texturePreference: "gel",
  experienceLevel: "middle",
  valuePreference: "balance",
};

function productText(item: ReturnType<typeof buildRecommendationPlan>["products"][number]): string {
  const product = item.product;
  return [
    product.name,
    product.category,
    product.ingredientsRaw,
    product.mainActives,
    product.functionalCategory,
    product.allergens,
    product.issues.join(" "),
  ]
    .join(" ")
    .toLowerCase();
}

{
  const plan = buildRecommendationPlan(baseAnswers);

  assert.equal(CONSULTATION_URL, "https://calink.ru/dianaminn");
  assert.ok(plan.products.length >= 5, "basic routine should return at least five products");
  assert.ok(plan.products.length <= 7, "routine should not overwhelm users with more than seven products");
  assert.ok(plan.totalPrice > 0, "recommendation plan should calculate total price");
  assert.ok(plan.products.every((item) => item.product.name && item.product.brand), "all products should be real catalog items");
  assert.ok(plan.products.some((item) => item.product.link), "at least one product should expose a store link");
  assert.ok(plan.products.some((item) => item.role === "cleanser"), "plan should include cleansing step");
  assert.ok(plan.products.some((item) => item.role === "moisturizer" || item.role === "recovery"), "plan should include hydration or recovery step");
  assert.ok(plan.safetyNotes.some((note) => note.includes("дерматолога")), "plan should include medical safety disclaimer");
}

{
  const plan = buildRecommendationPlan({
    ...baseAnswers,
    budgetRange: "low",
    routinePreference: "minimal",
    valuePreference: "minimal",
  });

  assert.ok(plan.products.length <= 5, "minimal routine should keep the skincare bag compact");
  if (!plan.budgetWasRelaxed) {
    assert.ok(plan.products.every((item) => item.product.segment === "low"), "low budget should prefer low segment products");
  }
}

{
  const plan = buildRecommendationPlan({
    ...baseAnswers,
    restrictions: ["nonvegan"],
    valuePreference: "ethics",
  });

  assert.ok(plan.products.length > 0, "ethical preference should still produce recommendations");
  assert.ok(
    plan.products.every((item) => item.product.vegan === true && item.product.crueltyFree === true),
    "nonvegan restriction should keep only vegan and cruelty-free products",
  );
}

{
  const plan = buildRecommendationPlan({
    ...baseAnswers,
    skinType: "sensitive",
    morningFeel: "irritated",
    concerns: ["redness"],
    restrictions: ["fragrance"],
  });

  assert.ok(plan.excludedBySafety > 0, "fragrance restriction should exclude risky products");
  assert.ok(
    plan.products.every((item) => !/fragrance|parfum|отдуш/i.test(productText(item))),
    "fragrance restriction should avoid fragrance-heavy products",
  );
}

console.log("recommendationEngine.test.ts passed");
