import { motion } from "motion/react";
import { BotanicalOrnament } from "./BotanicalOrnament";
import { KoyashLogo } from "./KoyashLogo";
import type { QuestionnaireAnswers } from "./Questionnaire";
import {
  CONSULTATION_URL,
  buildRecommendationPlan,
  type RecommendedProduct,
  type RecommendationRole,
} from "../lib/recommendationEngine";

interface ResultsPageProps {
  answers: QuestionnaireAnswers;
  onRestart: () => void;
}

const S = {
  serif: "'Cormorant Garamond', serif" as const,
  sans: "'Inter', sans-serif" as const,
  fg: "var(--foreground)" as const,
  muted: "var(--muted-foreground)" as const,
  primary: "var(--primary)" as const,
  primaryFg: "var(--primary-foreground)" as const,
  card: "var(--card)" as const,
  border: "var(--border)" as const,
};

const skinTypeLabels: Record<string, string> = {
  normal: "нормальная кожа",
  dry: "сухая кожа",
  oily: "жирная кожа",
  combination: "комбинированная кожа",
  sensitive: "чувствительная кожа",
};

const concernLabels: Record<string, string> = {
  dryness: "сухость",
  oiliness: "жирность",
  wrinkles: "морщины",
  pigmentation: "пигментация",
  acne: "акне",
  redness: "покраснение",
  pores: "поры",
  dullness: "тусклость",
  balance: "поддержание баланса",
};

const budgetLabels: Record<string, string> = {
  low: "бюджетный сегмент",
  medium: "средний сегмент",
  high: "высокий сегмент",
  premium: "высокий сегмент",
  any: "без жёсткого бюджета",
  unsure: "бюджет подобран мягко",
};

const restrictionLabels: Record<string, string> = {
  allergens: "аллергены / раздражители",
  acids: "без сильных кислот",
  fragrance: "без отдушек",
  nonvegan: "vegan / cruelty-free",
  unsure: "бережный режим",
  none: "без ограничений",
};

const rolePalette: Record<RecommendationRole, { color: string; bg: string }> = {
  cleanser: { color: "#1E3D4E", bg: "rgba(168,196,212,0.24)" },
  toner: { color: "#6B3A2A", bg: "rgba(216,189,194,0.32)" },
  moisturizer: { color: "#1A3309", bg: "rgba(143,168,130,0.22)" },
  spf: { color: "#805A00", bg: "rgba(242,203,108,0.28)" },
  treatment: { color: "#612A3B", bg: "rgba(216,189,194,0.28)" },
  recovery: { color: "#2D5016", bg: "rgba(45,80,22,0.12)" },
};

const LLM_REASON_PLACEHOLDER_TEXT = "тут будет текст от LLM";

function formatRub(value: number): string {
  return `${new Intl.NumberFormat("ru-RU").format(value)} ₽`;
}

function normalizeLink(link: string): string {
  if (!link) return "";
  if (link.startsWith("http://") || link.startsWith("https://")) return link;
  return `https://${link}`;
}

function shortText(value: string, maxLength = 180): string {
  if (!value) return "";
  return value.length > maxLength ? `${value.slice(0, maxLength - 1)}…` : value;
}

function ProductCard({ item, index }: { item: RecommendedProduct; index: number }) {
  const palette = rolePalette[item.role];
  const productLink = normalizeLink(item.product.link);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 * index, duration: 0.35 }}
      className="rounded-3xl overflow-hidden"
      style={{ background: S.card, border: `1px solid ${S.border}` }}
    >
      <div className="p-5 md:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="flex gap-3">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
              style={{ background: palette.bg, color: palette.color }}
            >
              <span style={{ fontFamily: S.serif, fontSize: "1.25rem", fontWeight: 600 }}>
                {index + 1}
              </span>
            </div>
            <div>
              <div
                style={{
                  color: palette.color,
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
              >
                {item.roleTitle}
              </div>
              <h2
                style={{
                  color: S.fg,
                  fontFamily: S.serif,
                  fontSize: "clamp(1.2rem, 3vw, 1.55rem)",
                  fontWeight: 600,
                  lineHeight: 1.2,
                  marginTop: 4,
                }}
              >
                {item.product.name}
              </h2>
              <p style={{ color: S.muted, fontSize: "0.88rem", marginTop: 5 }}>
                {item.product.brand} · {item.product.category}
              </p>
            </div>
          </div>

          <div className="shrink-0 text-left md:text-right">
            <div style={{ fontFamily: S.serif, fontSize: "1.3rem", fontWeight: 600, color: S.fg }}>
              {formatRub(item.product.priceRub)}
            </div>
            <div style={{ color: S.muted, fontSize: "0.75rem" }}>
              {item.product.segment === "low"
                ? "бюджет"
                : item.product.segment === "medium"
                ? "средний сегмент"
                : "высокий сегмент"}
            </div>
          </div>
        </div>

        <div
          className="mt-4 rounded-2xl px-4 py-3"
          style={{ background: palette.bg, color: palette.color }}
        >
          <strong style={{ fontSize: "0.82rem" }}>Почему подойдёт именно вам: </strong>
          <span style={{ fontSize: "0.82rem", lineHeight: 1.65 }}>
            {LLM_REASON_PLACEHOLDER_TEXT}
          </span>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <div>
            <div
              style={{
                color: S.muted,
                fontSize: "0.68rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 6,
              }}
            >
              Как использовать
            </div>
            <p style={{ color: S.fg, fontSize: "0.86rem", lineHeight: 1.65 }}>{item.usage}</p>
          </div>
          <div>
            <div
              style={{
                color: S.muted,
                fontSize: "0.68rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 6,
              }}
            >
              На что опираемся
            </div>
            <p style={{ color: S.muted, fontSize: "0.84rem", lineHeight: 1.65 }}>
              {shortText(item.product.functionalCategory || item.product.mainActives)}
            </p>
          </div>
        </div>

        {item.product.mainActives && (
          <div className="mt-4">
            <div
              style={{
                color: S.muted,
                fontSize: "0.68rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              Активы из датасета
            </div>
            <p
              className="rounded-2xl px-4 py-3"
              style={{
                background: "rgba(168,196,212,0.16)",
                color: "#1E3D4E",
                fontSize: "0.82rem",
                lineHeight: 1.65,
              }}
            >
              {shortText(item.product.mainActives, 260)}
            </p>
          </div>
        )}

        {item.warnings.length > 0 && (
          <div
            className="mt-4 rounded-2xl px-4 py-3"
            style={{ background: "rgba(216,189,194,0.24)", border: "1px solid rgba(107,58,42,0.14)" }}
          >
            <div style={{ color: "#6B3A2A", fontSize: "0.75rem", fontWeight: 700, marginBottom: 6 }}>
              Бережное предупреждение
            </div>
            <ul className="m-0 list-disc pl-5" style={{ color: "#6B3A2A", fontSize: "0.8rem", lineHeight: 1.65 }}>
              {item.warnings.map((warning) => (
                <li key={warning}>{warning}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-2 border-t pt-4" style={{ borderColor: "rgba(58,31,15,0.08)" }}>
          {item.labels.map((label) => (
            <span
              key={label}
              className="rounded-full px-3 py-1"
              style={{
                background: palette.bg,
                color: palette.color,
                fontSize: "0.72rem",
                fontWeight: 600,
                lineHeight: 1.35,
                maxWidth: "100%",
                overflowWrap: "anywhere",
                whiteSpace: "normal",
              }}
            >
              {label}
            </span>
          ))}
          {productLink && (
            <a
              href={productLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-full px-3 py-1 transition-all hover:opacity-80"
              style={{ background: "var(--primary)", color: "var(--primary-foreground)", fontSize: "0.72rem", fontWeight: 700 }}
            >
              Открыть товар
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function ResultsPage({ answers, onRestart }: ResultsPageProps) {
  const plan = buildRecommendationPlan(answers);
  const skinLabel = skinTypeLabels[answers.skinType] || answers.skinType;
  const budgetLabel = budgetLabels[answers.budgetRange] || budgetLabels[plan.budgetSegment] || "бюджет учтён";

  return (
    <div className="min-h-screen" style={{ background: "var(--background)", fontFamily: S.sans, color: S.fg }}>
      <header
        className="flex items-center justify-between px-5 py-4 md:px-14"
        style={{ borderBottom: "1px solid rgba(58,31,15,0.08)" }}
      >
        <KoyashLogo height={46} />
        <button
          onClick={onRestart}
          className="transition-all hover:opacity-80"
          style={{
            background: "none",
            border: "1px solid rgba(58,31,15,0.18)",
            borderRadius: "2rem",
            padding: "0.42rem 1rem",
            fontSize: "0.78rem",
            color: S.muted,
            cursor: "pointer",
            fontFamily: S.sans,
            fontWeight: 600,
          }}
        >
          Пройти заново
        </button>
      </header>

      <main className="mx-auto max-w-4xl px-5 py-10 md:px-8 md:py-14">
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8 text-center"
        >
          <div className="mb-4 flex justify-center">
            <BotanicalOrnament variant="wreath-top" color="#2D5016" size={62} />
          </div>
          <h1
            style={{
              color: S.fg,
              fontFamily: S.serif,
              fontSize: "clamp(2rem, 5vw, 3.25rem)",
              fontWeight: 400,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              marginBottom: "0.85rem",
            }}
          >
            Ваша персональная косметичка
          </h1>
          <p
            style={{
              color: S.muted,
              fontSize: "0.96rem",
              fontWeight: 300,
              lineHeight: 1.8,
              margin: "0 auto",
              maxWidth: 620,
            }}
          >
            KOYASH подобрал реальные средства из продуктовой базы: с ценами, ссылками, объяснениями и аккуратными предупреждениями.
            Без магии и без «купи срочно» — только спокойная логика.
          </p>
        </motion.section>

        <section
          className="mb-8 rounded-3xl p-5 md:p-6"
          style={{ background: "rgba(143,168,130,0.14)", border: "1px solid rgba(45,80,22,0.12)" }}
        >
          <div className="grid gap-4 md:grid-cols-4">
            <div>
              <div style={{ color: S.muted, fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em" }}>
                Профиль
              </div>
              <div style={{ fontFamily: S.serif, fontSize: "1.2rem", color: S.fg }}>{skinLabel}</div>
            </div>
            <div>
              <div style={{ color: S.muted, fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em" }}>
                Бюджет
              </div>
              <div style={{ fontFamily: S.serif, fontSize: "1.2rem", color: S.fg }}>{budgetLabel}</div>
            </div>
            <div>
              <div style={{ color: S.muted, fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em" }}>
                Средств
              </div>
              <div style={{ fontFamily: S.serif, fontSize: "1.2rem", color: S.fg }}>{plan.products.length}</div>
            </div>
            <div>
              <div style={{ color: S.muted, fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em" }}>
                Итого
              </div>
              <div style={{ fontFamily: S.serif, fontSize: "1.2rem", color: S.fg }}>{formatRub(plan.totalPrice)}</div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {answers.concerns.slice(0, 4).map((concern) => (
              <span
                key={concern}
                className="rounded-full px-3 py-1"
                style={{ background: "rgba(255,255,255,0.45)", color: "#2D5016", fontSize: "0.75rem", fontWeight: 600 }}
              >
                {concernLabels[concern] || concern}
              </span>
            ))}
            {answers.restrictions.map((restriction) => (
              <span
                key={restriction}
                className="rounded-full px-3 py-1"
                style={{ background: "rgba(216,189,194,0.32)", color: "#6B3A2A", fontSize: "0.75rem", fontWeight: 600 }}
              >
                учтено: {restrictionLabels[restriction] || restriction}
              </span>
            ))}
          </div>
        </section>

        <div className="mb-8 flex justify-center">
          <BotanicalOrnament variant="divider" color="#6B3A2A" size={58} />
        </div>

        <section className="flex flex-col gap-4">
          {plan.products.map((item, index) => (
            <ProductCard key={item.product.id} item={item} index={index} />
          ))}
        </section>

        <section
          className="mt-8 rounded-3xl p-5 md:p-6"
          style={{ background: "rgba(168,196,212,0.16)", border: "1px solid rgba(30,61,78,0.12)" }}
        >
          <h2 style={{ fontFamily: S.serif, fontSize: "1.35rem", color: S.fg, marginBottom: 10 }}>
            Как вводить уход
          </h2>
          <ol className="m-0 list-decimal pl-5" style={{ color: S.muted, fontSize: "0.9rem", lineHeight: 1.8 }}>
            <li>Не вводите всё в один день: добавляйте по одному средству и наблюдайте за кожей.</li>
            <li>Активы и кислоты используйте вечером и начинайте с 1–2 раз в неделю.</li>
            <li>SPF — ежедневный утренний шаг, особенно если в уходе есть кислоты или осветляющие активы.</li>
          </ol>
        </section>

        <section
          className="mt-5 rounded-3xl p-5 md:p-6"
          style={{ background: "rgba(216,189,194,0.18)", border: "1px solid rgba(107,58,42,0.12)" }}
        >
          <h2 style={{ fontFamily: S.serif, fontSize: "1.35rem", color: S.fg, marginBottom: 10 }}>
            Важно по безопасности
          </h2>
          <ul className="m-0 list-disc pl-5" style={{ color: "#6B3A2A", fontSize: "0.88rem", lineHeight: 1.75 }}>
            {plan.safetyNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>

        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75 }}
          className="mt-10 rounded-3xl p-6 text-center"
          style={{ background: S.card, border: `1px solid ${S.border}` }}
        >
          <BotanicalOrnament variant="sprig" color="#2D5016" size={36} className="mx-auto mb-3" />
          <h2
            style={{
              color: S.fg,
              fontFamily: S.serif,
              fontSize: "1.45rem",
              fontStyle: "italic",
              fontWeight: 400,
              marginBottom: "0.5rem",
            }}
          >
            Если хочется живого разбора — лучше к специалисту
          </h2>
          <p style={{ color: S.muted, fontSize: "0.9rem", lineHeight: 1.8, margin: "0 auto 1.4rem", maxWidth: 560 }}>
            KOYASH помогает сузить выбор, но не ставит диагнозы и не лечит кожу. Если есть заболевание, сильное воспаление или реакция —
            пожалуйста, обсудите уход с дерматологом.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={CONSULTATION_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-full px-6 py-3 transition-all hover:opacity-90"
              style={{ background: S.primary, color: S.primaryFg, fontSize: "0.9rem", fontWeight: 700 }}
            >
              Записаться на консультацию
            </a>
            <button
              onClick={onRestart}
              className="rounded-full px-6 py-3 transition-all hover:opacity-80"
              style={{
                background: "transparent",
                border: "1.5px solid rgba(45,80,22,0.35)",
                color: S.primary,
                cursor: "pointer",
                fontSize: "0.9rem",
                fontWeight: 700,
              }}
            >
              Изменить ответы
            </button>
          </div>
        </motion.section>
      </main>
    </div>
  );
}
