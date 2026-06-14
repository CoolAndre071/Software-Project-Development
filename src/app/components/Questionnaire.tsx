import { useState } from "react";
import { BotanicalOrnament } from "./BotanicalOrnament";

export interface QuestionnaireAnswers {
  skinType: string;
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
    question: "Какой у вас тип кожи?",
    hint: "Определить тип кожи просто — достаточно понаблюдать за ней в течение дня.",
    options: [
      { value: "normal", label: "Нормальная", desc: "Ровная, без блеска и стянутости" },
      { value: "dry", label: "Сухая", desc: "Стягивается, бывает шелушение" },
      { value: "oily", label: "Жирная", desc: "Блестит, поры заметны" },
      { value: "combination", label: "Комбинированная", desc: "Жирная Т-зона, сухие щёки" },
      { value: "sensitive", label: "Чувствительная", desc: "Реагирует краснотой, зудом" },
    ],
  },
  {
    id: "ageRange",
    type: "single",
    question: "Ваш возраст",
    hint: "Потребности кожи меняются с годами — это помогает подобрать правильный уход.",
    options: [
      { value: "18-25", label: "18–25 лет", desc: "Молодая кожа, активный период" },
      { value: "26-35", label: "26–35 лет", desc: "Первые изменения, профилактика" },
      { value: "36-45", label: "36–45 лет", desc: "Уход за упругостью, тоном" },
      { value: "46-55", label: "46–55 лет", desc: "Питание и восстановление" },
      { value: "55+", label: "55 лет и старше", desc: "Глубокое питание, мягкость" },
    ],
  },
  {
    id: "concerns",
    type: "multi",
    question: "Что вас беспокоит в коже?",
    hint: "Можно выбрать несколько вариантов — всё, что вам важно.",
    options: [
      { value: "dryness", label: "Сухость и стянутость" },
      { value: "oiliness", label: "Жирный блеск" },
      { value: "wrinkles", label: "Морщины и потеря упругости" },
      { value: "pigmentation", label: "Пигментация и пятна" },
      { value: "acne", label: "Акне и высыпания" },
      { value: "redness", label: "Краснота и раздражение" },
      { value: "pores", label: "Расширенные поры" },
      { value: "dullness", label: "Тусклый цвет лица" },
    ],
  },
  {
    id: "morningFeel",
    type: "single",
    question: "Как ваша кожа чувствует себя утром?",
    hint: "Сразу после пробуждения, до умывания.",
    options: [
      { value: "tight", label: "Стянутость и сухость", desc: "Хочется сразу увлажнить" },
      { value: "comfortable", label: "Комфорт", desc: "Всё хорошо, кожа ровная" },
      { value: "shiny", label: "Жирный блеск", desc: "Нужно умыться" },
      { value: "irritated", label: "Раздражение", desc: "Покраснение, ощущение зуда" },
    ],
  },
  {
    id: "lifestyle",
    type: "single",
    question: "Ваш образ жизни",
    hint: "Активность и среда влияют на потребности вашей кожи.",
    options: [
      { value: "active", label: "Активный", desc: "Спорт, прогулки, много времени на улице" },
      { value: "sedentary", label: "Спокойный", desc: "Больше дома или в офисе" },
      { value: "mixed", label: "Смешанный", desc: "По-разному — в зависимости от дня" },
      { value: "travel", label: "Частые поездки", desc: "Смена климата и воды" },
    ],
  },
  {
    id: "stress",
    type: "single",
    question: "Как вы оцениваете уровень стресса?",
    hint: "Стресс напрямую влияет на состояние кожи — это важно учитывать.",
    options: [
      { value: "low", label: "Низкий", desc: "Чувствую себя спокойно" },
      { value: "moderate", label: "Умеренный", desc: "Бывают беспокойные периоды" },
      { value: "high", label: "Высокий", desc: "Постоянное напряжение" },
    ],
  },
];

type AnswerMap = {
  skinType: string;
  ageRange: string;
  concerns: string[];
  morningFeel: string;
  lifestyle: string;
  stress: string;
  [key: string]: string | string[];
};

export function Questionnaire({ onComplete, onBack }: QuestionnaireProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({
    skinType: "",
    ageRange: "",
    concerns: [],
    morningFeel: "",
    lifestyle: "",
    stress: "",
  });

  const current = questions[step];
  const progress = ((step) / questions.length) * 100;

  const isAnswered = () => {
    const val = answers[current.id];
    if (current.type === "multi") return (val as string[]).length > 0;
    return (val as string) !== "";
  };

  const handleSingle = (value: string) => {
    setAnswers((prev) => ({ ...prev, [current.id]: value }));
  };

  const handleMulti = (value: string) => {
    const prev = answers[current.id] as string[];
    if (prev.includes(value)) {
      setAnswers((a) => ({ ...a, [current.id]: prev.filter((v) => v !== value) }));
    } else {
      setAnswers((a) => ({ ...a, [current.id]: [...prev, value] }));
    }
  };

  const handleNext = () => {
    if (!isAnswered()) return;
    if (step < questions.length - 1) {
      setStep((s) => s + 1);
    } else {
      onComplete(answers as QuestionnaireAnswers);
    }
  };

  const handlePrev = () => {
    if (step > 0) setStep((s) => s - 1);
    else onBack();
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "var(--background)", fontFamily: "'Lato', sans-serif", color: "var(--foreground)" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 md:px-12" style={{ borderBottom: "1px solid var(--border)" }}>
        <button
          onClick={handlePrev}
          style={{ background: "none", border: "none", color: "var(--muted-foreground)", cursor: "pointer", fontSize: "0.875rem", display: "flex", alignItems: "center", gap: "0.4rem" }}
        >
          ← Назад
        </button>
        <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "1.3rem", color: "var(--foreground)" }}>KOYASH</div>
        <div style={{ fontSize: "0.8rem", color: "var(--muted-foreground)" }}>
          {step + 1} / {questions.length}
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1 w-full" style={{ background: "var(--muted)" }}>
        <div
          className="h-full transition-all duration-500"
          style={{ width: `${progress + (100 / questions.length)}%`, background: "var(--primary)" }}
        />
      </div>

      {/* Body */}
      <div className="flex-1 flex items-start justify-center px-6 py-10 md:py-16">
        <div className="w-full max-w-xl">
          {/* Ornament */}
          <div className="flex justify-center mb-6">
            <BotanicalOrnament variant="sprig" color="#2D5016" size={36} />
          </div>

          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.5rem, 4vw, 2rem)",
              fontWeight: 600,
              color: "var(--foreground)",
              textAlign: "center",
              marginBottom: "0.5rem",
              lineHeight: 1.3,
            }}
          >
            {current.question}
          </h2>
          <p style={{ textAlign: "center", color: "var(--muted-foreground)", fontSize: "0.9rem", marginBottom: "2rem" }}>
            {current.hint}
          </p>

          {/* Options */}
          <div className="flex flex-col gap-3">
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
                  className="w-full text-left transition-all duration-150"
                  style={{
                    background: selected ? "rgba(45,80,22,0.12)" : "var(--card)",
                    border: selected ? "1.5px solid var(--primary)" : "1.5px solid var(--border)",
                    borderRadius: "1rem",
                    padding: "0.9rem 1.1rem",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                  }}
                >
                  {/* indicator */}
                  <div
                    style={{
                      width: current.type === "multi" ? "20px" : "20px",
                      height: "20px",
                      borderRadius: current.type === "multi" ? "5px" : "50%",
                      border: selected ? "2px solid var(--primary)" : "2px solid rgba(58,31,15,0.25)",
                      background: selected ? "var(--primary)" : "transparent",
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {selected && (
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "0.93rem", color: "var(--foreground)" }}>{opt.label}</div>
                    {"desc" in opt && opt.desc && (
                      <div style={{ fontSize: "0.78rem", color: "var(--muted-foreground)", marginTop: "0.1rem" }}>{opt.desc}</div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Next button */}
          <div className="mt-8 flex justify-center">
            <button
              onClick={handleNext}
              disabled={!isAnswered()}
              className="transition-all duration-200 hover:opacity-90 active:scale-95 disabled:opacity-40"
              style={{
                background: "var(--primary)",
                color: "var(--primary-foreground)",
                border: "none",
                borderRadius: "2rem",
                padding: "0.875rem 2.5rem",
                fontSize: "1rem",
                fontFamily: "'Lato', sans-serif",
                cursor: isAnswered() ? "pointer" : "not-allowed",
                fontWeight: 700,
                minWidth: "200px",
              }}
            >
              {step === questions.length - 1 ? "Получить рекомендации" : "Далее"}
            </button>
          </div>

          {/* Step dots */}
          <div className="flex justify-center gap-2 mt-6">
            {questions.map((_, i) => (
              <div
                key={i}
                style={{
                  width: i === step ? "20px" : "8px",
                  height: "8px",
                  borderRadius: "4px",
                  background: i === step ? "var(--primary)" : i < step ? "var(--secondary)" : "rgba(58,31,15,0.2)",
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
