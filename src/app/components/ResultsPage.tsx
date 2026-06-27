import { motion } from "motion/react";
import { BotanicalOrnament } from "./BotanicalOrnament";
import type { QuestionnaireAnswers } from "./Questionnaire";

interface ResultsPageProps {
  answers: QuestionnaireAnswers;
  onRestart: () => void;
}

interface RecommendationCard {
  category: string;
  categoryRu: string;
  icon: React.ReactNode;
  accentColor: string;
  accentBg: string;
  title: string;
  reason: string;
  description: string;
  ingredients: string[];
  when: string;
  labels: string[];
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

function buildRecommendations(answers: QuestionnaireAnswers): RecommendationCard[] {
  const isDry = answers.skinType === "dry" || answers.morningFeel === "tight";
  const isOily = answers.skinType === "oily" || answers.morningFeel === "shiny";
  const isSensitive = answers.skinType === "sensitive" || answers.morningFeel === "irritated";
  const hasWrinkles = answers.concerns.includes("wrinkles");
  const hasAcne = answers.concerns.includes("acne");
  const hasPigmentation = answers.concerns.includes("pigmentation");
  const isHighStress = answers.stress === "high";
  const isMature = answers.ageRange === "46-55" || answers.ageRange === "55+";

  const cleanse: RecommendationCard = {
    category: "cleanse",
    categoryRu: "Очищение",
    accentColor: "#1E3D4E",
    accentBg: "rgba(168,196,212,0.22)",
    icon: (
      <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden>
        <path d="M14 4 C14 4 6 9 6 15 C6 19.4 9.6 23 14 23 C18.4 23 22 19.4 22 15 C22 9 14 4 14 4Z" fill="#A8C4D4" fillOpacity="0.45" stroke="#1E3D4E" strokeWidth="1.2"/>
        <path d="M14 12 C14 12 10 14.5 10 17 C10 19.2 11.8 21 14 21 C16.2 21 18 19.2 18 17 C18 14.5 14 12 14 12Z" fill="#A8C4D4" fillOpacity="0.6" stroke="#1E3D4E" strokeWidth="0.9"/>
      </svg>
    ),
    title: isSensitive
      ? "Мягкое мицеллярное очищение"
      : isOily ? "Гелевое очищение"
      : "Молочко или масло для очищения",
    reason: isSensitive
      ? "Ваша кожа чувствительна — ей нужно очищение без раздражения"
      : isOily ? "Гель удалит излишки себума, не пересушивая кожу"
      : "Нежная текстура бережно растворяет загрязнения, сохраняя липидный барьер",
    description: isSensitive
      ? "Выбирайте средства с нейтральным pH, без спирта и сульфатов. После очищения кожа должна оставаться спокойной — не стянутой и не красной."
      : isOily
      ? "Лёгкий очищающий гель утром и вечером — поддерживает чистоту кожи без чувства «пересушенности»."
      : "Масло или молочко мягко снимает макияж и загрязнения. Наносите на сухую кожу, смывайте тёплой водой.",
    ingredients: isSensitive
      ? ["Мицеллярная вода", "Алоэ вера", "Пантенол", "Без сульфатов"]
      : isOily
      ? ["Салициловая кислота 0.5%", "Ниацинамид", "Цинк"]
      : ["Масло жожоба", "Овсяный экстракт", "Церамиды"],
    when: "Утром и вечером",
    labels: isSensitive ? ["Чувствительная кожа", "Мягкое"] : isOily ? ["Жирная кожа", "Балансирует"] : ["Увлажняет", "Бережное"],
  };

  const moisturize: RecommendationCard = {
    category: "moisturize",
    categoryRu: "Увлажнение",
    accentColor: "#1A3309",
    accentBg: "rgba(143,168,130,0.2)",
    icon: (
      <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden>
        <ellipse cx="14" cy="17" rx="9" ry="7" fill="#8FA882" fillOpacity="0.35" stroke="#2D5016" strokeWidth="1.2"/>
        <path d="M9 14 C10 10 12 8 14 8 C16 8 18 10 19 14" stroke="#2D5016" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
        <circle cx="14" cy="17" r="3" fill="#2D5016" fillOpacity="0.28"/>
      </svg>
    ),
    title: isDry || isMature
      ? "Насыщенный питательный крем"
      : isOily ? "Лёгкий флюид"
      : "Увлажняющий крем",
    reason: isDry || isMature
      ? "Коже нужно глубокое питание и восстановление барьера"
      : isOily ? "Лёгкая текстура даёт влагу без ощущения тяжести"
      : "Базовое увлажнение поддерживает комфорт и мягкость в течение дня",
    description: isDry || isMature
      ? "Богатый крем с маслами и липидами. Наносите на слегка влажную кожу — это усиливает проникновение активных компонентов."
      : isOily
      ? "Гель-крем или флюид без масел — кожа получает нужную влагу, не становясь жирнее."
      : "Лёгкий крем для ежедневного применения. Утром под SPF, вечером как завершающий шаг.",
    ingredients: isDry || isMature
      ? ["Масло ши", "Гиалуроновая кислота", "Сквалан", "Церамиды"]
      : isOily
      ? ["Гиалуроновая кислота", "Ниацинамид", "Экстракт зелёного чая"]
      : ["Гиалуроновая кислота", "Глицерин", "Экстракт ромашки"],
    when: isMature ? "Утром и вечером, обильно" : "Утром и вечером",
    labels: isDry ? ["Питание", "Восстановление"] : isOily ? ["Некомедогенный", "Лёгкий"] : ["Увлажнение", "Ежедневный уход"],
  };

  const protect: RecommendationCard = {
    category: "protect",
    categoryRu: "Защита",
    accentColor: "#6B3A2A",
    accentBg: "rgba(216,189,194,0.35)",
    icon: (
      <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden>
        <path d="M14 4 L22 8 L22 15 C22 19.4 18.4 23 14 23 C9.6 23 6 19.4 6 15 L6 8 Z" fill="rgba(216,189,194,0.45)" stroke="#6B3A2A" strokeWidth="1.2"/>
        <path d="M10 15 L13 18 L18 12" stroke="#6B3A2A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Солнцезащитный крем SPF 30–50",
    reason: "Защита от УФ — основа ухода в любом возрасте и в любую погоду",
    description: "Наносите как финальный шаг утреннего ухода, за 15–20 минут до выхода на улицу. Облачная погода не означает отсутствие UV-излучения.",
    ingredients: ["SPF 30–50", "Оксид цинка или химические фильтры", "Антиоксиданты", "Без белого оттенка"],
    when: "Каждое утро",
    labels: ["Фотозащита", "Ежедневно"],
  };

  const special: RecommendationCard = hasAcne
    ? {
        category: "special",
        categoryRu: "Точечный уход",
        accentColor: "#2D5016",
        accentBg: "rgba(45,80,22,0.1)",
        icon: (
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden>
            <circle cx="14" cy="14" r="9" stroke="#2D5016" strokeWidth="1.2" fill="rgba(143,168,130,0.18)"/>
            <path d="M14 9 L14 19 M9 14 L19 14" stroke="#2D5016" strokeWidth="1.4" strokeLinecap="round"/>
          </svg>
        ),
        title: "Точечное средство против высыпаний",
        reason: "Применяется локально — только там, где это нужно",
        description: "Не выдавливайте — это усиливает воспаление. Наносите точечно на очаг. Дайте коже время восстановиться — обычно это 1–3 дня.",
        ingredients: ["Салициловая кислота 2%", "Цинк", "Чайное дерево", "Ниацинамид"],
        when: "Вечером, точечно",
        labels: ["Акне", "Точечное применение", "Успокаивает"],
      }
    : hasPigmentation
    ? {
        category: "special",
        categoryRu: "Выравнивание тона",
        accentColor: "#2D5016",
        accentBg: "rgba(45,80,22,0.1)",
        icon: (
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden>
            <circle cx="14" cy="14" r="9" stroke="#2D5016" strokeWidth="1.2" fill="rgba(143,168,130,0.18)"/>
            <path d="M10 14 C10 10 14 8 18 10 C20 12 20 16 18 18 C16 20 10 20 10 14Z" fill="rgba(45,80,22,0.22)" stroke="#2D5016" strokeWidth="0.8"/>
          </svg>
        ),
        title: "Сыворотка с витамином С",
        reason: "Витамин С постепенно выравнивает тон и осветляет пятна",
        description: "Наносите утром под увлажняющий крем. Важно: без SPF эффект будет слабее, а пигментация может усилиться. Используйте вместе с защитой.",
        ingredients: ["Витамин С (аскорбиновая кислота 10–20%)", "Ниацинамид", "Альфа-арбутин"],
        when: "Утром, под крем",
        labels: ["Пигментация", "Антиоксидант", "Выравнивание"],
      }
    : hasWrinkles || isMature
    ? {
        category: "special",
        categoryRu: "Антивозрастной уход",
        accentColor: "#2D5016",
        accentBg: "rgba(45,80,22,0.1)",
        icon: (
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden>
            <path d="M8 20 C8 14 10 10 14 8 C18 10 20 14 20 20" stroke="#2D5016" strokeWidth="1.2" strokeLinecap="round" fill="rgba(143,168,130,0.18)"/>
            <path d="M11 20 C11 16 12 13 14 12 C16 13 17 16 17 20" fill="rgba(45,80,22,0.28)" stroke="none"/>
          </svg>
        ),
        title: "Ретинол или пептидная сыворотка",
        reason: "Стимулирует обновление кожи и выработку коллагена",
        description: "Начните с низкой концентрации — 0.1–0.3%. Используйте только вечером. Пептиды — более мягкая альтернатива, подходит и чувствительной коже.",
        ingredients: ["Ретинол 0.1–0.3%", "Пептиды", "Коэнзим Q10", "Гиалуроновая кислота"],
        when: "Вечером, 2–3 раза в неделю",
        labels: ["Антивозрастной", "Коллаген", "Обновление"],
      }
    : {
        category: "special",
        categoryRu: isHighStress ? "Восстановление" : "Ночной уход",
        accentColor: "#2D5016",
        accentBg: "rgba(45,80,22,0.1)",
        icon: (
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden>
            <path d="M14 6 C9 6 5 10 5 14 C5 18 8 22 14 22 C20 22 23 18 23 14 C23 10 19 6 14 6Z" fill="rgba(143,168,130,0.25)" stroke="#2D5016" strokeWidth="1.2"/>
            <path d="M10 14 C10 11 12 9 14 9 C16 9 18 11 18 14" stroke="#2D5016" strokeWidth="1.1" strokeLinecap="round" fill="none"/>
          </svg>
        ),
        title: isHighStress ? "Успокаивающая маска" : "Ночной питательный крем",
        reason: isHighStress
          ? "Стресс напрямую влияет на состояние кожи — ей нужны восстанавливающие ритуалы"
          : "Ночью кожа восстанавливается активнее — хороший момент для питательного ухода",
        description: isHighStress
          ? "Раз в неделю — маска с ромашкой, овсом или алоэ. Это не только уход за кожей, но и момент тишины для вас."
          : "Плотный ночной крем или масло с пептидами. Наносится как последний шаг вечернего ритуала.",
        ingredients: isHighStress
          ? ["Ромашка", "Овсяный экстракт", "Алоэ вера", "Пантенол"]
          : ["Масло розы", "Пептиды", "Сквалан", "Ретинол 0.1%"],
        when: isHighStress ? "1–2 раза в неделю, вечером" : "Каждый вечер",
        labels: isHighStress ? ["Успокаивает", "Стресс", "Ритуал"] : ["Ночной ритуал", "Питание", "Восстановление"],
      };

  return [cleanse, moisturize, protect, special];
}

const concernLabel: Record<string, string> = {
  dryness: "Сухость", oiliness: "Жирность", wrinkles: "Морщины",
  pigmentation: "Пигментация", acne: "Акне", redness: "Краснота",
  pores: "Поры", dullness: "Тусклость",
};

export function ResultsPage({ answers, onRestart }: ResultsPageProps) {
  const recommendations = buildRecommendations(answers);
  const budgetLabels: Record<string, string> = {
    low: "до 1 000 ₽",
    medium: "1 000–2 500 ₽",
    high: "2 500–5 000 ₽",
    premium: "премиальный бюджет",
    any: "бюджет не главное",
    unsure: "бюджет пока не выбран",
  };
  const budgetLabel = budgetLabels[answers.budgetRange] || answers.budgetRange;

  const skinTypeLabels: Record<string, string> = {
    normal: "Нормальная", dry: "Сухая", oily: "Жирная",
    combination: "Комбинированная", sensitive: "Чувствительная",
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--background)", fontFamily: S.sans, color: S.fg }}>

      {/* Header */}
      <div
        className="flex items-center justify-between px-6 py-4 md:px-14"
        style={{ borderBottom: "1px solid rgba(58,31,15,0.08)" }}
      >
        <span style={{ fontFamily: S.serif, fontWeight: 600, fontSize: "1.3rem", letterSpacing: "0.04em" }}>KOYASH</span>
        <button
          onClick={onRestart}
          style={{
            background: "none",
            border: "1px solid rgba(58,31,15,0.18)",
            borderRadius: "2rem",
            padding: "0.38rem 1rem",
            fontSize: "0.78rem",
            color: S.muted,
            cursor: "pointer",
            fontFamily: S.sans,
            fontWeight: 400,
          }}
        >
          Начать заново
        </button>
      </div>

      <div className="mx-auto max-w-2xl px-5 md:px-8 py-10 md:py-14">

        {/* Hero header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="flex justify-center mb-4">
            <BotanicalOrnament variant="wreath-top" color="#2D5016" size={60} />
          </div>
          <h1 style={{
            fontFamily: S.serif,
            fontSize: "clamp(1.7rem, 4vw, 2.4rem)",
            fontWeight: 400,
            color: S.fg,
            marginBottom: "0.6rem",
            lineHeight: 1.2,
            letterSpacing: "-0.01em",
          }}>
            Ваш личный ритуал ухода
          </h1>
          <p style={{
            color: S.muted,
            fontSize: "0.9rem",
            lineHeight: 1.75,
            maxWidth: "420px",
            margin: "0 auto 1.4rem",
            fontWeight: 300,
          }}>
            KOYASH собрал подбор на основе ваших ответов. Каждая рекомендация — с объяснением.
          </p>

          {/* Profile chips */}
          <div className="flex flex-wrap gap-2 justify-center">
            <span className="rounded-full px-3 py-0.5" style={{ background: "rgba(168,196,212,0.3)", color: "#1E3D4E", fontSize: "0.75rem", fontWeight: 600, border: "1px solid rgba(168,196,212,0.4)" }}>
              {skinTypeLabels[answers.skinType] || answers.skinType}
            </span>
            {answers.concerns.slice(0, 3).map((c) => (
              <span key={c} className="rounded-full px-3 py-0.5" style={{ background: "rgba(143,168,130,0.22)", color: "#1A3309", fontSize: "0.75rem", border: "1px solid rgba(143,168,130,0.3)" }}>
                {concernLabel[c] ?? c}
              </span>
            ))}
            {budgetLabel && (
              <span className="rounded-full px-3 py-0.5" style={{ background: "rgba(216,189,194,0.3)", color: "#6B3A2A", fontSize: "0.75rem", border: "1px solid rgba(216,189,194,0.5)" }}>
                {budgetLabel}
              </span>
            )}
          </div>
        </motion.div>

        {/* Divider */}
        <div className="flex justify-center mb-8">
          <BotanicalOrnament variant="divider" color="#6B3A2A" size={55} />
        </div>

        {/* Personal note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl px-5 py-4 mb-8 flex gap-3 items-start"
          style={{ background: "rgba(143,168,130,0.14)", border: "1px solid rgba(45,80,22,0.12)" }}
        >
          <BotanicalOrnament variant="sprig" color="#2D5016" size={24} className="mt-0.5 shrink-0" />
          <div>
            <p style={{ fontFamily: S.serif, fontStyle: "italic", fontSize: "0.9rem", color: S.fg, lineHeight: 1.65, fontWeight: 400 }}>
              Уход за кожей — это не список правил, а небольшой ежедневный ритуал заботы о себе.
              Начните с простого: очищение, увлажнение, защита. Ваша кожа ответит со временем.
            </p>
          </div>
        </motion.div>

        {/* Cards */}
        <div className="flex flex-col gap-4">
          {recommendations.map((rec, i) => (
            <motion.div
              key={rec.category}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 * i + 0.3, duration: 0.4 }}
              className="rounded-2xl overflow-hidden"
              style={{ background: S.card, border: `1px solid ${S.border}` }}
            >
              <div className="p-5 md:p-6">

                {/* Card top row */}
                <div className="flex items-start gap-3 mb-3">
                  <div
                    className="rounded-xl p-2 shrink-0"
                    style={{ background: rec.accentBg }}
                  >
                    {rec.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span style={{
                        fontSize: "0.68rem",
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: rec.accentColor,
                      }}>
                        {rec.categoryRu}
                      </span>
                      <span style={{
                        fontSize: "0.68rem",
                        color: S.muted,
                        display: "flex",
                        alignItems: "center",
                        gap: "0.25rem",
                      }}>
                        <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden>
                          <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1"/>
                          <path d="M6 3.5 L6 6 L8 8" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round"/>
                        </svg>
                        {rec.when}
                      </span>
                    </div>
                    <div style={{
                      fontFamily: S.serif,
                      fontWeight: 600,
                      fontSize: "1rem",
                      color: S.fg,
                      lineHeight: 1.3,
                    }}>
                      {rec.title}
                    </div>
                  </div>
                </div>

                {/* Why it fits */}
                <div
                  className="rounded-xl px-3 py-2 mb-3"
                  style={{ background: rec.accentBg }}
                >
                  <span style={{ fontSize: "0.75rem", color: rec.accentColor, fontWeight: 600 }}>
                    Почему подходит:&nbsp;
                  </span>
                  <span style={{ fontSize: "0.75rem", color: rec.accentColor, fontWeight: 300 }}>
                    {rec.reason}
                  </span>
                </div>

                {/* Description */}
                <p style={{
                  fontSize: "0.85rem",
                  lineHeight: 1.75,
                  color: S.muted,
                  marginBottom: "0.9rem",
                  fontWeight: 300,
                }}>
                  {rec.description}
                </p>

                {/* Ingredients */}
                <div className="mb-3">
                  <div style={{
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    color: S.muted,
                    textTransform: "uppercase",
                    letterSpacing: "0.12em",
                    marginBottom: "0.45rem",
                  }}>
                    Ищите в составе
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {rec.ingredients.map((ing) => (
                      <span
                        key={ing}
                        className="rounded-full px-2.5 py-0.5"
                        style={{
                          background: "rgba(168,196,212,0.18)",
                          color: "#1E3D4E",
                          fontSize: "0.74rem",
                          border: "1px solid rgba(168,196,212,0.35)",
                          fontWeight: 300,
                        }}
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Labels */}
                <div className="flex flex-wrap gap-1.5 pt-1" style={{ borderTop: "1px solid rgba(58,31,15,0.06)" }}>
                  {[...rec.labels, budgetLabel].filter(Boolean).map((l) => (
                    <span
                      key={l}
                      style={{
                        fontSize: "0.7rem",
                        color: rec.accentColor,
                        background: rec.accentBg,
                        borderRadius: "0.5rem",
                        padding: "0.18rem 0.6rem",
                        fontWeight: 600,
                        marginTop: "0.3rem",
                      }}
                    >
                      {l}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Closing */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="text-center mt-12 pt-8"
          style={{ borderTop: "1px solid rgba(58,31,15,0.08)" }}
        >
          <BotanicalOrnament variant="sprig" color="#2D5016" size={36} className="mx-auto mb-3" />
          <h3 style={{
            fontFamily: S.serif,
            fontSize: "1.15rem",
            fontWeight: 400,
            fontStyle: "italic",
            color: S.fg,
            marginBottom: "0.5rem",
          }}>
            Терпение — часть ухода
          </h3>
          <p style={{
            fontSize: "0.85rem",
            color: S.muted,
            lineHeight: 1.8,
            maxWidth: "400px",
            margin: "0 auto 1.5rem",
            fontWeight: 300,
          }}>
            Первые заметные изменения обычно появляются через 4–6 недель регулярного применения.
            Дайте коже время — и она ответит.
          </p>
          <button
            onClick={onRestart}
            className="transition-all duration-200 hover:opacity-80"
            style={{
              background: "transparent",
              color: S.primary,
              border: `1.5px solid rgba(45,80,22,0.4)`,
              borderRadius: "2rem",
              padding: "0.7rem 1.8rem",
              fontSize: "0.85rem",
              fontFamily: S.sans,
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Подобрать для другого человека
          </button>
        </motion.div>

      </div>
    </div>
  );
}
