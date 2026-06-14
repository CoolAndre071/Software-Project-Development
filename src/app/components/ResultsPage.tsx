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
  tagColor: string;
  tagBg: string;
  title: string;
  description: string;
  ingredients: string[];
  frequency: string;
}

function buildRecommendations(answers: QuestionnaireAnswers): RecommendationCard[] {
  const isDry = answers.skinType === "dry" || answers.morningFeel === "tight";
  const isOily = answers.skinType === "oily" || answers.morningFeel === "shiny";
  const isSensitive = answers.skinType === "sensitive" || answers.morningFeel === "irritated";
  const hasWrinkles = answers.concerns.includes("wrinkles");
  const hasAcne = answers.concerns.includes("acne");
  const hasPigmentation = answers.concerns.includes("pigmentation");
  const hasRedness = answers.concerns.includes("redness");
  const isHighStress = answers.stress === "high";
  const isMature = answers.ageRange === "46-55" || answers.ageRange === "55+";

  const cleanse: RecommendationCard = {
    category: "cleanse",
    categoryRu: "Очищение",
    tagColor: "#1E3D4E",
    tagBg: "var(--accent)",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
        <path d="M14 4 C14 4 6 9 6 15 C6 19.4 9.6 23 14 23 C18.4 23 22 19.4 22 15 C22 9 14 4 14 4Z" fill="#A8C4D4" fillOpacity="0.5" stroke="#1E3D4E" strokeWidth="1.2"/>
        <path d="M14 12 C14 12 10 14.5 10 17 C10 19.2 11.8 21 14 21 C16.2 21 18 19.2 18 17 C18 14.5 14 12 14 12Z" fill="#A8C4D4" fillOpacity="0.7" stroke="#1E3D4E" strokeWidth="0.8"/>
      </svg>
    ),
    title: isSensitive
      ? "Мягкое мицеллярное очищение"
      : isOily
      ? "Гелевое очищение с пенкой"
      : "Молочко или масло для очищения",
    description: isSensitive
      ? "Очищайте кожу без трения и раздражения. Выбирайте средства с нейтральным pH и без спирта — кожа должна оставаться спокойной."
      : isOily
      ? "Используйте лёгкий очищающий гель утром и вечером. Он удаляет излишки себума, не пересушивая кожу."
      : "Нежное масло или молочко мягко растворяет загрязнения, не нарушая липидный барьер. Идеально для сухой и нормальной кожи.",
    ingredients: isSensitive
      ? ["Мицеллярная вода", "Алоэ вера", "Пантенол"]
      : isOily
      ? ["Салициловая кислота 0.5%", "Ниацинамид", "Цинк"]
      : ["Масло жожоба", "Овсяный экстракт", "Церамиды"],
    frequency: "Утром и вечером",
  };

  const moisturize: RecommendationCard = {
    category: "moisturize",
    categoryRu: "Увлажнение",
    tagColor: "#1A3309",
    tagBg: "rgba(143,168,130,0.35)",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
        <ellipse cx="14" cy="17" rx="9" ry="7" fill="#8FA882" fillOpacity="0.4" stroke="#2D5016" strokeWidth="1.2"/>
        <path d="M9 14 C10 10 12 8 14 8 C16 8 18 10 19 14" stroke="#2D5016" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
        <circle cx="14" cy="17" r="3" fill="#2D5016" fillOpacity="0.3"/>
      </svg>
    ),
    title: isDry || isMature
      ? "Насыщенный питательный крем"
      : isOily
      ? "Лёгкий флюид без масел"
      : "Увлажняющий крем средней плотности",
    description: isDry || isMature
      ? "Богатый крем с маслами и липидами восстанавливает защитный барьер. Наносите на слегка влажную кожу — это усиливает эффект."
      : isOily
      ? "Выбирайте лёгкие некомедогенные текстуры — гель-крем или флюид. Кожа должна получать влагу, но без жирного плёнки."
      : "Классический увлажняющий крем подходит для ежедневного использования. Поддерживает баланс и мягкость кожи.",
    ingredients: isDry || isMature
      ? ["Масло ши", "Гиалуроновая кислота", "Сквалан", "Церамиды"]
      : isOily
      ? ["Гиалуроновая кислота", "Ниацинамид", "Экстракт зелёного чая"]
      : ["Гиалуроновая кислота", "Глицерин", "Экстракт ромашки"],
    frequency: isMature ? "Утром и вечером (обильно)" : "Утром и вечером",
  };

  const protect: RecommendationCard = {
    category: "protect",
    categoryRu: "Защита",
    tagColor: "#6B3A2A",
    tagBg: "rgba(216,189,194,0.6)",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
        <path d="M14 4 L22 8 L22 15 C22 19.4 18.4 23 14 23 C9.6 23 6 19.4 6 15 L6 8 Z" fill="rgba(216,189,194,0.5)" stroke="#6B3A2A" strokeWidth="1.2"/>
        <path d="M10 15 L13 18 L18 12" stroke="#6B3A2A" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Солнцезащитный крем SPF 30–50",
    description: "Защита от ультрафиолета — основа любого ухода, независимо от возраста и сезона. Наносите как последний шаг утреннего ухода, даже в облачную погоду.",
    ingredients: ["SPF 30–50", "Оксид цинка или химические фильтры", "Антиоксиданты"],
    frequency: "Каждое утро, обновлять каждые 2–3 часа на улице",
  };

  const special: RecommendationCard = hasAcne
    ? {
        category: "special",
        categoryRu: "Локальный уход",
        tagColor: "#2D5016",
        tagBg: "rgba(45,80,22,0.12)",
        icon: (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
            <circle cx="14" cy="14" r="9" stroke="#2D5016" strokeWidth="1.2" fill="rgba(143,168,130,0.2)"/>
            <path d="M14 9 L14 19 M9 14 L19 14" stroke="#2D5016" strokeWidth="1.4" strokeLinecap="round"/>
          </svg>
        ),
        title: "Точечное средство от высыпаний",
        description: "Не выдавливайте — это усиливает воспаление. Используйте точечные средства с кислотами или цинком только на проблемные зоны. Дайте коже восстановиться.",
        ingredients: ["Салициловая кислота 2%", "Цинк", "Чайное дерево", "Ниацинамид"],
        frequency: "На высыпания вечером",
      }
    : hasPigmentation
    ? {
        category: "special",
        categoryRu: "Осветление",
        tagColor: "#2D5016",
        tagBg: "rgba(45,80,22,0.12)",
        icon: (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
            <circle cx="14" cy="14" r="9" stroke="#2D5016" strokeWidth="1.2" fill="rgba(143,168,130,0.2)"/>
            <path d="M10 14 C10 10 14 8 18 10 C20 12 20 16 18 18 C16 20 10 20 10 14Z" fill="rgba(45,80,22,0.25)" stroke="#2D5016" strokeWidth="0.8"/>
          </svg>
        ),
        title: "Сыворотка с витамином С",
        description: "Витамин С выравнивает тон кожи и осветляет пигментные пятна. Наносите утром под крем и обязательно используйте SPF — иначе эффект будет слабее.",
        ingredients: ["Витамин С (аскорбиновая кислота)", "Ниацинамид", "Альфа-арбутин"],
        frequency: "Утром, под увлажняющий крем",
      }
    : hasWrinkles || isMature
    ? {
        category: "special",
        categoryRu: "Антивозрастной уход",
        tagColor: "#2D5016",
        tagBg: "rgba(45,80,22,0.12)",
        icon: (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
            <path d="M8 20 C8 14 10 10 14 8 C18 10 20 14 20 20" stroke="#2D5016" strokeWidth="1.2" strokeLinecap="round" fill="rgba(143,168,130,0.2)"/>
            <path d="M11 20 C11 16 12 13 14 12 C16 13 17 16 17 20" fill="rgba(45,80,22,0.3)" stroke="none"/>
          </svg>
        ),
        title: "Ретинол или пептидная сыворотка",
        description: "Ретинол стимулирует выработку коллагена и замедляет видимое старение. Начните с низкой концентрации (0.1–0.3%) и используйте только вечером. Пептиды — более мягкая альтернатива.",
        ingredients: ["Ретинол 0.1–0.3%", "Пептиды", "Коэнзим Q10", "Гиалуроновая кислота"],
        frequency: "Вечером, 2–3 раза в неделю (ретинол)",
      }
    : {
        category: "special",
        categoryRu: "Восстановление",
        tagColor: "#2D5016",
        tagBg: "rgba(45,80,22,0.12)",
        icon: (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
            <path d="M14 6 C9 6 5 10 5 14 C5 18 8 22 14 22 C20 22 23 18 23 14 C23 10 19 6 14 6Z" fill="rgba(143,168,130,0.3)" stroke="#2D5016" strokeWidth="1.2"/>
            <path d="M10 14 C10 11 12 9 14 9 C16 9 18 11 18 14" stroke="#2D5016" strokeWidth="1.1" strokeLinecap="round" fill="none"/>
          </svg>
        ),
        title: isHighStress ? "Успокаивающая маска для кожи" : "Ночной питательный крем",
        description: isHighStress
          ? "Стресс напрямую влияет на кожу — она становится тусклой и раздражённой. Раз в неделю делайте успокаивающую маску с ромашкой, овсом или алоэ. Это момент для себя."
          : "Ночью кожа восстанавливается активнее. Плотный ночной крем или масло с пептидами и ретинолом поможет коже обновляться, пока вы спите.",
        ingredients: isHighStress
          ? ["Ромашка", "Овсяный экстракт", "Алоэ вера", "Пантенол"]
          : ["Масло розы", "Ретинол 0.1%", "Пептиды", "Скваллан"],
        frequency: isHighStress ? "1–2 раза в неделю" : "Каждый вечер",
      };

  return [cleanse, moisturize, protect, special];
}

export function ResultsPage({ answers, onRestart }: ResultsPageProps) {
  const recommendations = buildRecommendations(answers);

  const skinTypeLabels: Record<string, string> = {
    normal: "Нормальная",
    dry: "Сухая",
    oily: "Жирная",
    combination: "Комбинированная",
    sensitive: "Чувствительная",
  };

  const ageLabels: Record<string, string> = {
    "18-25": "18–25 лет",
    "26-35": "26–35 лет",
    "36-45": "36–45 лет",
    "46-55": "46–55 лет",
    "55+": "55+ лет",
  };

  return (
    <div
      className="min-h-screen"
      style={{ background: "var(--background)", fontFamily: "'Lato', sans-serif", color: "var(--foreground)" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 md:px-12" style={{ borderBottom: "1px solid var(--border)" }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "1.3rem" }}>KOYASH</div>
        <button
          onClick={onRestart}
          style={{ background: "none", border: "1.5px solid var(--border)", borderRadius: "2rem", padding: "0.4rem 1rem", fontSize: "0.8rem", color: "var(--muted-foreground)", cursor: "pointer", fontFamily: "'Lato', sans-serif" }}
        >
          Пройти заново
        </button>
      </div>

      <div className="mx-auto max-w-3xl px-6 md:px-8 py-10 md:py-14">
        {/* Header section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <div className="flex justify-center mb-4">
            <BotanicalOrnament variant="wreath-top" color="#2D5016" size={64} />
          </div>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
              fontWeight: 600,
              color: "var(--foreground)",
              marginBottom: "0.75rem",
              lineHeight: 1.25,
            }}
          >
            Ваш персональный уход
          </h1>
          <p style={{ color: "var(--muted-foreground)", fontSize: "0.95rem", lineHeight: 1.7, maxWidth: "500px", margin: "0 auto 1.5rem" }}>
            Мы внимательно изучили ваши ответы и подобрали рекомендации, которые подходят именно вам — с теплом и заботой.
          </p>

          {/* Profile summary */}
          <div className="flex flex-wrap gap-2 justify-center">
            <span className="rounded-full px-3 py-1" style={{ background: "var(--accent)", color: "var(--accent-foreground)", fontSize: "0.78rem", fontWeight: 700 }}>
              {skinTypeLabels[answers.skinType] || answers.skinType} кожа
            </span>
            <span className="rounded-full px-3 py-1" style={{ background: "var(--accent)", color: "var(--accent-foreground)", fontSize: "0.78rem", fontWeight: 700 }}>
              {ageLabels[answers.ageRange] || answers.ageRange}
            </span>
            {answers.concerns.slice(0, 3).map((c) => (
              <span key={c} className="rounded-full px-3 py-1" style={{ background: "rgba(143,168,130,0.3)", color: "var(--secondary-foreground)", fontSize: "0.78rem" }}>
                {c === "dryness" ? "Сухость"
                  : c === "oiliness" ? "Жирность"
                  : c === "wrinkles" ? "Морщины"
                  : c === "pigmentation" ? "Пигментация"
                  : c === "acne" ? "Акне"
                  : c === "redness" ? "Краснота"
                  : c === "pores" ? "Поры"
                  : "Тусклость"}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Divider */}
        <div className="flex justify-center mb-8">
          <BotanicalOrnament variant="divider" color="#6B3A2A" size={60} />
        </div>

        {/* Routine intro */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl p-5 mb-8"
          style={{ background: "rgba(143,168,130,0.18)", border: "1px solid rgba(45,80,22,0.15)" }}
        >
          <div className="flex items-start gap-3">
            <BotanicalOrnament variant="sprig" color="#2D5016" size={28} />
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "1rem", color: "var(--foreground)", marginBottom: "0.3rem" }}>
                Слово от KOYASH
              </div>
              <p style={{ fontSize: "0.87rem", lineHeight: 1.7, color: "var(--muted-foreground)" }}>
                Уход за кожей — это не список правил, а маленький ежедневный ритуал заботы о себе.
                Начните с малого: очищение, увлажнение, защита. Остальное — по мере желания.
                Ваша кожа ответит вам благодарностью.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Recommendation cards */}
        <div className="flex flex-col gap-5">
          {recommendations.map((rec, i) => (
            <motion.div
              key={rec.category}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 * i + 0.3, duration: 0.45 }}
              className="rounded-2xl overflow-hidden"
              style={{ background: "var(--card)", border: "1px solid var(--border)" }}
            >
              <div className="p-5 md:p-6">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="rounded-xl p-2.5"
                      style={{ background: rec.tagBg, flexShrink: 0 }}
                    >
                      {rec.icon}
                    </div>
                    <div>
                      <div
                        className="rounded-full px-2.5 py-0.5 inline-block mb-1"
                        style={{ background: rec.tagBg, color: rec.tagColor, fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}
                      >
                        {rec.categoryRu}
                      </div>
                      <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "1.05rem", color: "var(--foreground)", lineHeight: 1.3 }}>
                        {rec.title}
                      </div>
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: "0.87rem", lineHeight: 1.75, color: "var(--muted-foreground)", marginBottom: "1rem" }}>
                  {rec.description}
                </p>

                {/* Ingredients */}
                <div className="mb-3">
                  <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>
                    Ищите в составе
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {rec.ingredients.map((ing) => (
                      <span
                        key={ing}
                        className="rounded-full px-3 py-1"
                        style={{ background: "rgba(168,196,212,0.25)", color: "var(--accent-foreground)", fontSize: "0.77rem", border: "1px solid rgba(168,196,212,0.4)" }}
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Frequency */}
                <div className="flex items-center gap-2 mt-3">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                    <circle cx="7" cy="7" r="6" stroke="var(--muted-foreground)" strokeWidth="1"/>
                    <path d="M7 4 L7 7 L9.5 9.5" stroke="var(--muted-foreground)" strokeWidth="1" strokeLinecap="round"/>
                  </svg>
                  <span style={{ fontSize: "0.78rem", color: "var(--muted-foreground)" }}>{rec.frequency}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Final note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
          className="text-center mt-12 pt-8"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <BotanicalOrnament variant="sprig" color="#2D5016" size={40} className="mx-auto mb-3" />
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", fontWeight: 600, color: "var(--foreground)", marginBottom: "0.5rem" }}>
            Помните главное
          </h3>
          <p style={{ fontSize: "0.88rem", color: "var(--muted-foreground)", lineHeight: 1.75, maxWidth: "440px", margin: "0 auto 1.5rem" }}>
            Результат любого ухода — это постоянство и терпение. Дайте коже время адаптироваться.
            Обычно первые изменения заметны через 4–6 недель регулярного применения.
          </p>
          <button
            onClick={onRestart}
            className="transition-all duration-200 hover:opacity-90 active:scale-95"
            style={{
              background: "transparent",
              color: "var(--primary)",
              border: "1.5px solid var(--primary)",
              borderRadius: "2rem",
              padding: "0.75rem 2rem",
              fontSize: "0.9rem",
              fontFamily: "'Lato', sans-serif",
              cursor: "pointer",
              fontWeight: 700,
            }}
          >
            Пройти опрос для другого человека
          </button>
        </motion.div>
      </div>
    </div>
  );
}
