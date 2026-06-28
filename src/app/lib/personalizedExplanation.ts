import type { QuestionnaireAnswers } from "../components/Questionnaire";
import type { KoyashProduct } from "../data/koyashProducts";

export const LLM_EXPLANATION_PROVIDER_PLACEHOLDER = "TODO_CONNECT_LLM_PROVIDER";
export const LLM_EXPLANATION_ENDPOINT_PLACEHOLDER = "TODO_INSERT_LLM_ENDPOINT_OR_SERVER_ACTION";
export const LLM_EXPLANATION_PROMPT_PLACEHOLDER = "TODO_PASTE_APPROVED_KOYASH_EXPLANATION_PROMPT";
export const LLM_EXPLANATION_API_KEY_ENV_PLACEHOLDER = "TODO_USE_SERVER_SIDE_SECRET_ENV_ONLY";

export interface PersonalizedExplanationInput {
  answers: QuestionnaireAnswers;
  product: KoyashProduct;
  roleTitle: string;
  fallbackReason: string;
}

export interface PersonalizedExplanation {
  text: string;
  source: "rule-based-placeholder" | "llm";
  promptPreview: string;
}

function stringifyList(values: string[] | undefined): string {
  return values && values.length > 0 ? values.join(", ") : "не указано";
}

export function buildLlmExplanationPrompt(input: PersonalizedExplanationInput): string {
  return [
    LLM_EXPLANATION_PROMPT_PLACEHOLDER,
    "",
    "Задача: сгенерируй короткий текст для графы «Почему подойдёт именно вам».",
    "Тон: заботливая бабушка, спокойно, без медицинских обещаний, без давления на покупку.",
    "Ограничение: 1-2 предложения, максимум 260 символов.",
    "",
    "Ответы пользователя:",
    `- Story mode: ${input.answers.storyMode ?? "grandma"}`,
    `- Summary: ${input.answers.conversationSummary ?? "нет summary"}`,
    `- Skin type: ${input.answers.skinType}`,
    `- Concerns: ${stringifyList(input.answers.concerns)}`,
    `- Budget: ${input.answers.budgetRange}`,
    `- Age range: ${input.answers.ageRange}`,
    `- Routine preference: ${input.answers.routinePreference}`,
    `- Restrictions: ${stringifyList(input.answers.restrictions)}`,
    `- Texture preference: ${input.answers.texturePreference}`,
    `- Experience level: ${input.answers.experienceLevel}`,
    `- Value preference: ${input.answers.valuePreference}`,
    "",
    "Товар:",
    `- Role: ${input.roleTitle}`,
    `- Name: ${input.product.name}`,
    `- Brand: ${input.product.brand}`,
    `- Category: ${input.product.category}`,
    `- Price RUB: ${input.product.priceRub}`,
    `- Segment: ${input.product.segment}`,
    `- Functional category: ${input.product.functionalCategory}`,
    `- Main actives: ${input.product.mainActives}`,
    `- Dataset issues/warnings: ${stringifyList(input.product.issues)}`,
    "",
    `Fallback reason: ${input.fallbackReason}`,
  ].join("\n");
}

export function buildPersonalizedExplanationPlaceholder(
  input: PersonalizedExplanationInput,
): PersonalizedExplanation {
  const promptPreview = buildLlmExplanationPrompt(input);
  const grandmaLead =
    input.answers.storyMode === "grandma"
      ? "Бабушка выбрала бы его не за красивую баночку, а потому что "
      : "";

  return {
    text: `${grandmaLead}${input.fallbackReason}`,
    source: "rule-based-placeholder",
    promptPreview,
  };
}

export async function requestLlmPersonalizedExplanation(
  input: PersonalizedExplanationInput,
): Promise<PersonalizedExplanation> {
  return {
    text: input.fallbackReason,
    source: "llm",
    promptPreview: buildLlmExplanationPrompt(input),
  };
}
