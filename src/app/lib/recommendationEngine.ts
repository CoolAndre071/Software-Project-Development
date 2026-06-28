import { koyashProducts, type BudgetSegment, type KoyashProduct } from "../data/koyashProducts";
import type { QuestionnaireAnswers } from "../components/Questionnaire";
import { buildPersonalizedExplanationPlaceholder } from "./personalizedExplanation";

export const CONSULTATION_URL = "https://calink.ru/dianaminn";

export type RecommendationRole =
  | "cleanser"
  | "toner"
  | "moisturizer"
  | "spf"
  | "treatment"
  | "recovery";

export interface RecommendedProduct {
  product: KoyashProduct;
  role: RecommendationRole;
  roleTitle: string;
  reason: string;
  explanationSource: "rule-based-placeholder" | "llm";
  llmPromptPlaceholder: string;
  usage: string;
  labels: string[];
  warnings: string[];
}

export interface RecommendationPlan {
  products: RecommendedProduct[];
  totalPrice: number;
  budgetSegment: BudgetSegment | "any";
  budgetWasRelaxed: boolean;
  excludedBySafety: number;
  safetyNotes: string[];
}

const ROLE_TITLE: Record<RecommendationRole, string> = {
  cleanser: "Очищение",
  toner: "Тоник / эссенция",
  moisturizer: "Увлажнение",
  spf: "Защита SPF",
  treatment: "Активный уход",
  recovery: "Восстановление",
};

const ROLE_USAGE: Record<RecommendationRole, string> = {
  cleanser: "Утром и вечером, первым шагом.",
  toner: "После очищения, если коже комфортно.",
  moisturizer: "Утром и вечером после водных средств.",
  spf: "Каждое утро последним шагом ухода.",
  treatment: "Вечером, постепенно и не каждый день.",
  recovery: "Вечером или в дни, когда кожа просит паузу.",
};

const ROLE_PRIORITY: RecommendationRole[] = [
  "cleanser",
  "moisturizer",
  "spf",
  "toner",
  "treatment",
  "recovery",
];

function asArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter(Boolean).map(String) : [];
}

function textOf(product: KoyashProduct): string {
  return [
    product.name,
    product.brand,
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

function hasAny(text: string, words: string[]): boolean {
  return words.some((word) => text.includes(word));
}

function normalizeBudget(value: string): BudgetSegment | "any" {
  if (value === "low") return "low";
  if (value === "medium") return "medium";
  if (value === "high" || value === "premium") return "high";
  return "any";
}

function allowedSegments(segment: BudgetSegment | "any"): BudgetSegment[] {
  if (segment === "low") return ["low"];
  if (segment === "medium") return ["low", "medium"];
  return ["low", "medium", "high"];
}

function isAcidHeavy(product: KoyashProduct): boolean {
  const text = textOf(product);
  return hasAny(text, [
    "aha",
    "bha",
    "pha",
    "salicylic",
    "салиц",
    "glycolic",
    "гликол",
    "lactic acid",
    "молочн",
    "mandelic",
    "миндальн",
    "ретинол",
    "retinol",
    "пилинг",
  ]);
}

function hasFragranceRisk(product: KoyashProduct): boolean {
  const text = textOf(product);
  return hasAny(text, [
    "fragrance",
    "parfum",
    "limonene",
    "linalool",
    "citronellol",
    "geraniol",
    "отдуш",
    "эфирн",
    "bergamot",
    "citrus",
    "lemon",
  ]);
}

function hasAllergenRisk(product: KoyashProduct): boolean {
  const text = textOf(product);
  return hasAny(text, [
    "раздраж",
    "аллер",
    "sodium laureth sulfate",
    "methylisothiazolinone",
    "methylchloroisothiazolinone",
    "benzyl alcohol",
    "alcohol denat",
    "фототокс",
    "critical",
    "🚨",
    "❌",
  ]);
}

function passesRestrictions(product: KoyashProduct, answers: QuestionnaireAnswers): boolean {
  const restrictions = asArray(answers.restrictions);
  if (restrictions.includes("nonvegan") && (product.vegan !== true || product.crueltyFree !== true)) {
    return false;
  }
  if (restrictions.includes("fragrance") && hasFragranceRisk(product)) {
    return false;
  }
  if (restrictions.includes("acids") && isAcidHeavy(product)) {
    return false;
  }
  if (restrictions.includes("allergens") && hasAllergenRisk(product)) {
    return false;
  }
  return true;
}

function roleFor(product: KoyashProduct): RecommendationRole {
  const text = textOf(product);
  if (hasAny(text, ["spf", "sunscreen", "солнцезащ", "санскрин"])) return "spf";
  if (hasAny(text, ["очищ", "умыван", "пенка", "мицелляр", "cleanser", "cleansing"])) return "cleanser";
  if (hasAny(text, ["тоник", "эссенц", "toner", "lotion"])) return "toner";
  if (hasAny(text, ["крем", "cream", "увлаж", "гидратац", "барьер", "ceramide", "церамид"])) {
    return hasAny(text, ["восстанов", "успока", "barrier", "cica", "centella", "пантенол"])
      ? "recovery"
      : "moisturizer";
  }
  return "treatment";
}

function concernScore(product: KoyashProduct, answers: QuestionnaireAnswers): number {
  const text = textOf(product);
  let score = 0;
  const concerns = new Set(answers.concerns);

  if (answers.skinType === "sensitive" || answers.morningFeel === "irritated" || concerns.has("redness")) {
    if (hasAny(text, ["sensitive", "sensibio", "успока", "аллантоин", "пантенол", "centella", "алоэ", "микробиом"])) score += 8;
    if (hasAllergenRisk(product) || isAcidHeavy(product)) score -= 7;
  }

  if (answers.skinType === "oily" || concerns.has("oiliness")) {
    if (hasAny(text, ["себо", "жирн", "niacinamide", "ниацинамид", "цинк", "zinc", "bha", "salicylic"])) score += 7;
  }

  if (answers.skinType === "dry" || concerns.has("dryness")) {
    if (hasAny(text, ["увлаж", "гидратац", "церамид", "ceramide", "гиалур", "hyalur", "urea", "мочев", "сквалан"])) score += 8;
    if (isAcidHeavy(product)) score -= 4;
  }

  if (concerns.has("acne")) {
    if (hasAny(text, ["акне", "bha", "salicylic", "салиц", "azeloglicine", "азела", "цинк", "tea tree"])) score += 8;
  }

  if (concerns.has("dullness") || concerns.has("pigmentation")) {
    if (hasAny(text, ["витамин c", "vitamin c", "ascorbyl", "ниацинамид", "niacinamide", "освет", "пигмент", "azeloglicine"])) score += 6;
  }

  if (answers.texturePreference === "gel" && hasAny(text, ["гель", "gel", "флюид"])) score += 3;
  if (answers.texturePreference === "cream" && hasAny(text, ["крем", "cream"])) score += 3;
  if (answers.texturePreference === "serum" && hasAny(text, ["сыворот", "serum"])) score += 3;
  if (answers.texturePreference === "nosticky" && hasAny(text, ["липк", "тяжел", "плотн"])) score -= 3;

  if (answers.experienceLevel === "beginner" && isAcidHeavy(product)) score -= 5;
  if (answers.experienceLevel === "advanced" && isAcidHeavy(product)) score += 2;
  if (answers.valuePreference === "ethics" && product.vegan === true && product.crueltyFree === true) score += 5;
  if (answers.valuePreference === "luxury" && product.segment === "high") score += 4;
  if (answers.valuePreference === "minimal" && roleFor(product) === "treatment") score -= 2;
  if (answers.ageRange === "45+" && hasAny(text, ["морщ", "anti", "ретинол", "retinol", "пептид", "collagen", "коллаген"])) score += 5;

  if (product.segment === "low" && answers.budgetRange === "low") score += 3;
  if (product.segment === "medium" && answers.budgetRange === "medium") score += 2;
  if (product.link) score += 1;

  return score;
}

function reasonFor(product: KoyashProduct, answers: QuestionnaireAnswers, role: RecommendationRole): string {
  const skinReason =
    answers.skinType === "sensitive"
      ? "вы отметили чувствительность, поэтому я выбираю более бережный вариант"
      : answers.skinType === "oily"
      ? "коже нужен контроль себума без пересушивания"
      : answers.skinType === "dry"
      ? "коже важны увлажнение и поддержка барьера"
      : "он закрывает базовый шаг ухода без лишней суеты";

  if (role === "spf") {
    return "SPF нужен каждый день: он защищает кожу и особенно важен, если в уходе есть кислоты или активы.";
  }

  const active = product.mainActives || product.functionalCategory;
  const shortActive = active.length > 150 ? `${active.slice(0, 147)}…` : active;
  return `${skinReason}. В составе/логике средства: ${shortActive || product.functionalCategory}.`;
}

function warningsFor(product: KoyashProduct, answers: QuestionnaireAnswers): string[] {
  const warnings = product.issues.filter((issue) => /⚠️|🚨|❌|риск|раздраж|не для/i.test(issue)).slice(0, 2);
  if (isAcidHeavy(product)) {
    warnings.push("Вводите кислоты постепенно и не смешивайте несколько пилингов в один вечер.");
  }
  if (answers.skinType === "sensitive" || asArray(answers.restrictions).includes("allergens")) {
    warnings.push("Перед первым применением сделайте patch-test на небольшом участке кожи.");
  }
  return Array.from(new Set(warnings)).slice(0, 3);
}

function labelsFor(product: KoyashProduct, role: RecommendationRole): string[] {
  const labels = [ROLE_TITLE[role], product.segment === "low" ? "бюджетный" : product.segment === "medium" ? "средний бюджет" : "высокий бюджет"];
  if (product.vegan === true) labels.push("vegan");
  if (product.crueltyFree === true) labels.push("cruelty-free");
  if (product.pH) labels.push(`pH: ${product.pH}`);
  return labels;
}

function pickBest(
  candidates: KoyashProduct[],
  selected: Set<string>,
  answers: QuestionnaireAnswers,
  role: RecommendationRole,
): KoyashProduct | undefined {
  return candidates
    .filter((product) => !selected.has(product.id) && roleFor(product) === role)
    .sort((a, b) => concernScore(b, answers) - concernScore(a, answers) || a.priceRub - b.priceRub)[0];
}

export function buildRecommendationPlan(answers: QuestionnaireAnswers): RecommendationPlan {
  const budgetSegment = normalizeBudget(answers.budgetRange);
  const maxProducts = answers.routinePreference === "minimal" || answers.valuePreference === "minimal"
    ? 5
    : answers.routinePreference === "full"
    ? 7
    : 6;
  const safetyFiltered = koyashProducts.filter((product) => passesRestrictions(product, answers));
  const excludedBySafety = koyashProducts.length - safetyFiltered.length;
  const budgetFiltered = safetyFiltered.filter((product) => allowedSegments(budgetSegment).includes(product.segment));
  const budgetWasRelaxed = budgetFiltered.length < 5 && budgetSegment !== "any";
  const candidates = budgetWasRelaxed ? safetyFiltered : budgetFiltered;

  const selectedIds = new Set<string>();
  const selected: RecommendedProduct[] = [];

  for (const role of ROLE_PRIORITY) {
    const product = pickBest(candidates, selectedIds, answers, role);
    if (!product) continue;

    selectedIds.add(product.id);
    const fallbackReason = reasonFor(product, answers, role);
    const explanation = buildPersonalizedExplanationPlaceholder({
      answers,
      product,
      roleTitle: ROLE_TITLE[role],
      fallbackReason,
    });
    selected.push({
      product,
      role,
      roleTitle: ROLE_TITLE[role],
      reason: explanation.text,
      explanationSource: explanation.source,
      llmPromptPlaceholder: explanation.promptPreview,
      usage: ROLE_USAGE[role],
      labels: labelsFor(product, role),
      warnings: warningsFor(product, answers),
    });

    if (selected.length >= Math.min(maxProducts, 6)) break;
  }

  const fallback = candidates
    .filter((product) => !selectedIds.has(product.id))
    .sort((a, b) => concernScore(b, answers) - concernScore(a, answers) || a.priceRub - b.priceRub);

  for (const product of fallback) {
    if (selected.length >= maxProducts) break;
    const role = roleFor(product);
    selectedIds.add(product.id);
    const fallbackReason = reasonFor(product, answers, role);
    const explanation = buildPersonalizedExplanationPlaceholder({
      answers,
      product,
      roleTitle: ROLE_TITLE[role],
      fallbackReason,
    });
    selected.push({
      product,
      role,
      roleTitle: ROLE_TITLE[role],
      reason: explanation.text,
      explanationSource: explanation.source,
      llmPromptPlaceholder: explanation.promptPreview,
      usage: ROLE_USAGE[role],
      labels: labelsFor(product, role),
      warnings: warningsFor(product, answers),
    });
  }

  const safetyNotes = [
    "Рекомендации носят информационный характер и не заменяют консультацию дерматолога.",
    "Перед новым средством сделайте patch-test, особенно если кожа чувствительная или есть аллергии.",
  ];
  if (budgetWasRelaxed) {
    safetyNotes.push("По выбранному бюджету подходящих средств было мало, поэтому KOYASH расширил бюджетный фильтр до минимально доступных безопасных вариантов.");
  }
  if (excludedBySafety > 0) {
    safetyNotes.push(`Исключено товаров по ограничениям: ${excludedBySafety}.`);
  }

  return {
    products: selected,
    totalPrice: selected.reduce((sum, item) => sum + item.product.priceRub, 0),
    budgetSegment,
    budgetWasRelaxed,
    excludedBySafety,
    safetyNotes,
  };
}
