import { useState } from "react";
import { BotanicalOrnament } from "./BotanicalOrnament";

export interface QuestionnaireAnswers {
  skinType: string;
  budgetRange: string;
  ageRange: string;
  concerns: string[];
  morningFeel: string;
  lifestyle: string;
  stress: string;
}

interface QuestionnaireProps {
  onComplete: (answers: QuestionnaireAnswers) => void;
  onBack: () => void;
}

const questions = [
  {
    id: "skinType",
    type: "single",
    narrative: "Всё начинается с простого наблюдения. Каждый тип кожи особенный — это не недостаток, а отправная точка для осознанного ухода.",
    question: "Как бы вы описали свою кожу?",
    options: [
      { value: "normal", label: "Нормальная", desc: "Ровная, без излишнего блеска и стянутости" },
      { value: "dry", label: "Сухая", desc: "Стягивается, иногда шелушится" },
      { value: "oily", label: "Жирная", desc: "Заметно блестит, поры широкие" },
      { value: "combination", label: "Комбинированная", desc: "Жирная Т-зона, более сухие щёки" },
      { value: "sensitive", label: "Чувствительная", desc: "Легко краснеет или реагирует на средства" },
    ],
  },
  {
    id: "budgetRange",
    type: "single",
    narrative: "Хороший уход должен быть комфортным не только для кожи, но и для бюджета. Выберите диапазон, в котором вам спокойно собирать базовый ритуал.",
    question: "Какой бюджет для вас комфортен?",
    options: [
      { value: "low", label: "До 5 000 ₽", desc: "Базовый минимальный уход" },
      { value: "medium", label: "5 000-12 000 ₽", desc: "Сбалансированный подбор с несколькими активами" },
      { value: "premium", label: "12 000+ ₽", desc: "Более широкий выбор средств и текстур" },
    ],
  },
  {
    id: "ageRange",
    type: "single",
    narrative: "Возраст — не проблема, а контекст. С годами кожа меняет свои потребности, и это важно учесть, чтобы подбор был точным.",
    question: "Ваш возраст",
    options: [
      { value: "18-25", label: "18–25 лет" },
      { value: "26-35", label: "26–35 лет" },
      { value: "36-45", label: "36–45 лет" },
      { value: "46-55", label: "46–55 лет" },
      { value: "55+", label: "55 лет и старше" },
    ],
  },
  {
    id: "concerns",
    type: "multi",
    narrative: "Расскажите, что чаще всего занимает ваши мысли, когда вы смотрите в зеркало. Здесь нет неправильных ответов — выбирайте всё, что откликается.",
    question: "Что беспокоит вашу кожу?",
    options: [
      { value: "dryness", label: "Сухость и стянутость" },
      { value: "oiliness", label: "Жирный блеск" },
      { value: "wrinkles", label: "Морщины, потеря упругости" },
      { value: "pigmentation", label: "Пигментация, пятна" },
      { value: "acne", label: "Акне, высыпания" },
      { value: "redness", label: "Краснота, раздражение" },
      { value: "pores", label: "Расширенные поры" },
      { value: "dullness", label: "Тусклый цвет лица" },
    ],
  },
  {
    id: "morningFeel",
    type: "single",
    narrative: "Утро — самый честный момент для кожи. Ещё нет кремов и дневных слоёв — только настоящее состояние, без прикрас.",
    question: "Как ощущается кожа сразу после пробуждения?",
    options: [
      { value: "tight", label: "Стянутость", desc: "Хочется сразу нанести крем" },
      { value: "comfortable", label: "Комфорт", desc: "Кожа ровная, ничего не беспокоит" },
      { value: "shiny", label: "Жирный блеск", desc: "Нужно умыться" },
      { value: "irritated", label: "Раздражение", desc: "Покраснение или ощущение зуда" },
    ],
  },
  {
    id: "lifestyle",
    type: "single",
    narrative: "Образ жизни влияет на кожу сильнее, чем кажется. Движение, воздух, смена климата — всё это оставляет след.",
    question: "Как бы вы описали свой ритм жизни?",
    options: [
      { value: "active", label: "Активный", desc: "Много времени на улице, спорт, прогулки" },
      { value: "sedentary", label: "Спокойный", desc: "Преимущественно дома или в офисе" },
      { value: "mixed", label: "Смешанный", desc: "По-разному, в зависимости от дня" },
      { value: "travel", label: "Частые поездки", desc: "Смена климата и воды — привычное дело" },
    ],
  },
  {
    id: "stress",
    type: "single",
    narrative: "И последнее — пожалуй, самое важное. Стресс и усталость отражаются на коже раньше, чем мы успеваем это заметить.",
    question: "Каков ваш уровень стресса в последнее время?",
    options: [
      { value: "low", label: "Низкий", desc: "Чувствую себя спокойно" },
      { value: "moderate", label: "Умеренный", desc: "Бывают беспокойные периоды" },
      { value: "high", label: "Высокий", desc: "Постоянное напряжение" },
    ],
  },
];

type AnswerMap = {
  skinType: string;
  budgetRange: string;
  ageRange: string;
  concerns: string[];
  morningFeel: string;
  lifestyle: string;
  stress: string;
  [key: string]: string | string[];
};

const S = {
  serif: "'Playfair Display', serif" as const,
  sans: "'Lato', sans-serif" as const,
  fg: "var(--foreground)" as const,
  muted: "var(--muted-foreground)" as const,
  primary: "var(--primary)" as const,
  primaryFg: "var(--primary-foreground)" as const,
  card: "var(--card)" as const,
  border: "var(--border)" as const,
};

export function Questionnaire({ onComplete, onBack }: QuestionnaireProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({
    skinType: "",
    budgetRange: "",
    ageRange: "",
    concerns: [],
    morningFeel: "",
    lifestyle: "",
    stress: "",
  });

  const current = questions[step];
  const progressPct = ((step + 1) / questions.length) * 100;

  const isAnswered = () => {
    const val = answers[current.id];
    if (current.type === "multi") return (val as string[]).length > 0;
    return (val as string) !== "";
  };

  const handleSingle = (value: string) =>
    setAnswers((prev) => ({ ...prev, [current.id]: value }));

  const handleMulti = (value: string) => {
    const prev = answers[current.id] as string[];
    setAnswers((a) => ({
      ...a,
      [current.id]: prev.includes(value)
        ? prev.filter((v) => v !== value)
        : [...prev, value],
    }));
  };

  const handleNext = () => {
    if (!isAnswered()) return;
    if (step < questions.length - 1) setStep((s) => s + 1);
    else onComplete(answers as QuestionnaireAnswers);
  };

  const handlePrev = () => {
    if (step > 0) setStep((s) => s - 1);
    else onBack();
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "var(--background)", fontFamily: S.sans, color: S.fg }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-6 py-4 md:px-14"
        style={{ borderBottom: "1px solid rgba(58,31,15,0.07)" }}
      >
        <button
          onClick={handlePrev}
          style={{
            background: "none",
            border: "none",
            color: S.muted,
            cursor: "pointer",
            fontSize: "0.82rem",
            fontFamily: S.sans,
            display: "flex",
            alignItems: "center",
            gap: "0.35rem",
            padding: 0,
          }}
        >
          ← Назад
        </button>
        <span style={{ fontFamily: S.serif, fontWeight: 600, fontSize: "1.25rem", letterSpacing: "0.04em" }}>
          KOYASH
        </span>
        <span style={{ fontSize: "0.75rem", color: S.muted, fontWeight: 300 }}>
          {step + 1} из {questions.length}
        </span>
      </div>

      {/* Progress */}
      <div style={{ height: "2px", background: "rgba(58,31,15,0.08)" }}>
        <div
          style={{
            width: `${progressPct}%`,
            height: "100%",
            background: "var(--primary)",
            transition: "width 0.5s ease",
          }}
        />
      </div>

      {/* Body */}
      <div className="flex-1 flex items-start justify-center px-5 py-10 md:py-14">
        <div className="w-full max-w-lg">

          {/* Botanical accent */}
          <div className="flex justify-center mb-8">
            <BotanicalOrnament variant="sprig" color="#2D5016" size={28} />
          </div>

          {/* Narrative — the emotional lead */}
          <p style={{
            fontFamily: S.serif,
            fontSize: "clamp(1.15rem, 2.5vw, 1.35rem)",
            fontStyle: "italic",
            fontWeight: 400,
            color: S.fg,
            lineHeight: 1.65,
            textAlign: "center",
            marginBottom: "1.4rem",
            letterSpacing: "0.005em",
          }}>
            {current.narrative}
          </p>

          {/* Question label — smaller, supportive */}
          <p style={{
            fontSize: "0.78rem",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: S.muted,
            textAlign: "center",
            marginBottom: "1.6rem",
            fontWeight: 600,
          }}>
            {current.question}
          </p>

          {/* Options */}
          <div
            className={current.type === "multi" ? "grid grid-cols-2 gap-2" : "flex flex-col gap-2"}
          >
            {current.options.map((opt) => {
              const selected =
                current.type === "multi"
                  ? (answers[current.id] as string[]).includes(opt.value)
                  : answers[current.id] === opt.value;

              return (
                <button
                  key={opt.value}
                  onClick={() =>
                    current.type === "multi" ? handleMulti(opt.value) : handleSingle(opt.value)
                  }
                  className="text-left transition-all duration-150 hover:border-opacity-60"
                  style={{
                    background: selected ? "rgba(45,80,22,0.09)" : S.card,
                    border: selected
                      ? "1px solid rgba(45,80,22,0.45)"
                      : "1px solid rgba(58,31,15,0.1)",
                    borderRadius: "0.875rem",
                    padding: "0.65rem 0.9rem",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.6rem",
                  }}
                >
                  {/* Tiny indicator */}
                  <div
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: current.type === "multi" ? "3px" : "50%",
                      border: selected
                        ? "1.5px solid var(--primary)"
                        : "1.5px solid rgba(58,31,15,0.22)",
                      background: selected ? "var(--primary)" : "transparent",
                      flexShrink: 0,
                      marginTop: "3px",
                      transition: "all 0.15s",
                    }}
                  />
                  <div>
                    <div style={{
                      fontSize: "0.88rem",
                      fontWeight: selected ? 600 : 400,
                      color: selected ? S.fg : S.muted,
                      lineHeight: 1.3,
                      transition: "all 0.15s",
                    }}>
                      {opt.label}
                    </div>
                    {"desc" in opt && opt.desc && (
                      <div style={{
                        fontSize: "0.74rem",
                        color: S.muted,
                        marginTop: "0.1rem",
                        lineHeight: 1.4,
                        fontWeight: 300,
                      }}>
                        {opt.desc}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Next */}
          <div className="mt-8 flex justify-center">
            <button
              onClick={handleNext}
              disabled={!isAnswered()}
              className="transition-all duration-200 hover:opacity-85 active:scale-95 disabled:opacity-30"
              style={{
                background: "var(--primary)",
                color: "var(--primary-foreground)",
                border: "none",
                borderRadius: "2rem",
                padding: "0.8rem 2.2rem",
                fontSize: "0.9rem",
                fontFamily: S.sans,
                cursor: isAnswered() ? "pointer" : "not-allowed",
                fontWeight: 600,
                letterSpacing: "0.01em",
                minWidth: "180px",
              }}
            >
              {step === questions.length - 1 ? "Составить подбор" : "Продолжить"}
            </button>
          </div>

          {/* Step dots */}
          <div className="flex justify-center gap-1.5 mt-6">
            {questions.map((_, i) => (
              <div
                key={i}
                style={{
                  width: i === step ? "18px" : "6px",
                  height: "6px",
                  borderRadius: "3px",
                  background:
                    i === step
                      ? "var(--primary)"
                      : i < step
                      ? "rgba(45,80,22,0.4)"
                      : "rgba(58,31,15,0.15)",
                  transition: "all 0.3s ease",
                }}
              />
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
