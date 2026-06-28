import { useState, useEffect, useRef, useCallback } from "react";
import { KoyashLogo } from "./KoyashLogo";

export interface QuestionnaireAnswers {
  skinType: string;
  budgetRange: string;
  ageRange: string;
  concerns: string[];
  morningFeel: string;
  lifestyle: string;
  stress: string;
  routinePreference: string;
  restrictions: string[];
  texturePreference: string;
  experienceLevel: string;
  valuePreference: string;
}

interface QuestionnaireProps {
  onComplete: (answers: QuestionnaireAnswers) => void;
  onBack: () => void;
}

type Opt = { v: string; l: string };

type StageInput =
  | { kind: "prefill"; text: string; cta: string }
  | { kind: "choice"; id: string; opts: Opt[] }
  | { kind: "multi"; id: string; opts: Opt[] }
  | { kind: "end"; cta: string };

interface Stage {
  lines: string[];
  input: StageInput;
}

const stages: Stage[] = [
  // 0 — Opening
  {
    lines: ["Привет, милая, как твои дела?"],
    input: {
      kind: "prefill",
      text: "Привет-привет, бабуль! Да не очень. Только что пришла с прогулки, по пути купила очередную «чудо-очищалку» для лица за 4 тысячи… Но честно, ощущение, что я просто впустую трачу деньги.",
      cta: "Ответить",
    },
  },
  // 1 — Emotional support
  {
    lines: [
      "Ох, солнышко, понимаю тебя. Сейчас столько баночек, обещаний и красивых упаковок, что голова кругом идёт.",
      "Но знаешь, уход не должен ощущаться как лотерея. Давай не будем сразу ругать твою очищалку. Сначала спокойно разберёмся, что именно твоей коже сейчас нужно.",
    ],
    input: {
      kind: "prefill",
      text: "Вот да, я уже вообще не понимаю, что мне подходит. Вроде покупаю хорошее, а результата особо нет.",
      cta: "Продолжить",
    },
  },
  // 2 — First choice: main concern
  {
    lines: [
      "Тогда начнём не с состава и не с брендов. Начнём с тебя.",
      "Когда ты смотришь на кожу в течение дня, что чаще всего замечаешь?",
    ],
    input: {
      kind: "choice",
      id: "concern",
      opts: [
        { v: "dry", l: "Кожа быстро становится сухой или стянутой" },
        { v: "oily", l: "Появляется жирный блеск" },
        { v: "acne", l: "Иногда бывают высыпания" },
        { v: "redness", l: "Часто есть покраснение или раздражение" },
        { v: "confused", l: "Просто не понимаю, что мне подходит" },
        { v: "fresh", l: "Хочу собрать уход с нуля" },
      ],
    },
  },
  // 3 — Skin behavior
  {
    lines: [
      "Вот видишь, она не «плохая». Она просто подаёт сигналы. Главное — не пытаться заглушить всё сразу десятью средствами.",
      "Давай чуть внимательнее посмотрим, как она обычно ведёт себя.",
      "После умывания, днём, вечером, после крема — у кожи часто есть свои привычки.",
    ],
    input: {
      kind: "choice",
      id: "behavior",
      opts: [
        { v: "dry", l: "Часто сухая и просит увлажнения" },
        { v: "oily", l: "Больше жирнится, особенно днём" },
        { v: "combo", l: "Разная в разных зонах лица" },
        { v: "sensitive", l: "Легко краснеет или реагирует" },
        { v: "unpredictable", l: "Бывает непредсказуемой" },
        { v: "unsure", l: "Пока сложно сказать" },
      ],
    },
  },
  // 4 — Age range
  {
    lines: [
      "Ещё один спокойный вопрос: в каком возрастном диапазоне ты сейчас?",
      "Это не про цифры в паспорте, а про то, какие задачи коже чаще всего актуальны.",
    ],
    input: {
      kind: "choice",
      id: "ageRange",
      opts: [
        { v: "18-24", l: "18–24" },
        { v: "25-34", l: "25–34" },
        { v: "35-44", l: "35–44" },
        { v: "45+", l: "45+" },
      ],
    },
  },
  // 4 — Story pause
  {
    lines: [
      "Я тебе так скажу: иногда кожа капризничает не потому, что ей мало ухода, а потому что ухода слишком много или он не по делу.",
      "Бывает, человек купит пенку, кислотный тоник, сыворотку, крем, маску — и всё это в один вечер. А кожа потом сидит и думает: «Что вообще происходит?»",
    ],
    input: {
      kind: "prefill",
      text: "Это звучит подозрительно похоже на меня…",
      cta: "Продолжить",
    },
  },
  // 5 — Routine style
  {
    lines: [
      "Вот поэтому мы и не будем спешить.",
      "Расскажи лучше, какой уход тебе сейчас кажется комфортным. Не «как правильно по интернету», а именно как тебе было бы реально удобно.",
    ],
    input: {
      kind: "choice",
      id: "routine",
      opts: [
        { v: "minimal", l: "Минимальный: 2–3 средства" },
        { v: "basic", l: "Базовый: очищение, увлажнение, защита" },
        { v: "full", l: "Хочу собрать полноценный уход" },
        { v: "unsure", l: "Не знаю, с чего начать" },
      ],
    },
  },
  // 6 — Care experience
  {
    lines: [
      "И ещё скажи, насколько ты уже дружишь с уходом?",
      "Так я не предложу «финального босса» кислот человеку, который только купил первую пенку.",
    ],
    input: {
      kind: "choice",
      id: "experienceLevel",
      opts: [
        { v: "beginner", l: "Начинающий" },
        { v: "middle", l: "Средний опыт" },
        { v: "advanced", l: "Продвинутый" },
      ],
    },
  },
  // 6 — Budget bridge prefill (no grandma lines)
  {
    lines: [],
    input: {
      kind: "prefill",
      text: "Мне бы хотелось что-то нормальное, но без ощущения, что я оставила всю стипендию в магазине.",
      cta: "Продолжить",
    },
  },
  // 7 — Budget choice
  {
    lines: [
      "И правильно. Дорогое не всегда значит подходящее. Иногда половина цены — это баночка, реклама и обещания красивыми словами.",
      "Давай сразу честно отметим, какой бюджет будет для тебя спокойным.",
    ],
    input: {
      kind: "choice",
      id: "budget",
      opts: [
        { v: "low", l: "До 1 000 ₽" },
        { v: "medium", l: "1 000–2 500 ₽" },
        { v: "high", l: "2 500–5 000 ₽" },
        { v: "any", l: "Бюджет не главное" },
        { v: "unsure", l: "Пока не знаю" },
      ],
    },
  },
  // 8 — User values
  {
    lines: [
      "Теперь выберем, что для тебя важнее всего в подборе.",
      "Кому-то нужен минимализм, кому-то этичность, а кому-то — максимальный результат без переплаты.",
    ],
    input: {
      kind: "choice",
      id: "valuePreference",
      opts: [
        { v: "balance", l: "Баланс цены и качества" },
        { v: "minimal", l: "Минимализм: только необходимое" },
        { v: "result", l: "Результативность" },
        { v: "ethics", l: "Этичность: vegan / cruelty-free" },
        { v: "luxury", l: "Люкс и приятные текстуры" },
      ],
    },
  },
  // 8 — Education moment
  {
    lines: [
      "Смотри, солнышко, хороший уход — это не обязательно много средств. Чаще всего коже нужны понятные шаги: мягко очистить, увлажнить, защитить.",
      "А уже потом можно думать про активы, кислоты, ретинол и всё остальное. Не наоборот.",
    ],
    input: {
      kind: "prefill",
      text: "То есть мне не нужно покупать всё, что советуют в подборках?",
      cta: "Продолжить",
    },
  },
  // 9 — Restrictions (multi-choice)
  {
    lines: [
      "Вот именно. Подборка не знает твою кожу, а мы сейчас узнаём.",
      "Теперь важный момент. Есть ли что-то, чего коже или тебе самой лучше избегать?",
      "Может, отдушки раздражают, может, хочется vegan или cruelty-free, может, просто не хочешь слишком сильные активы.",
    ],
    input: {
      kind: "multi",
      id: "restrictions",
      opts: [
        { v: "allergens", l: "Аллергены / раздражающие компоненты" },
        { v: "acids", l: "Сильные кислоты" },
        { v: "fragrance", l: "Отдушки" },
        { v: "nonvegan", l: "Не vegan / не cruelty-free" },
        { v: "unsure", l: "Не знаю" },
        { v: "none", l: "Ничего особенного" },
      ],
    },
  },
  // 10 — Texture bridge prefill (no grandma lines)
  {
    lines: [],
    input: {
      kind: "prefill",
      text: "А ещё у меня бывает так: средство вроде хорошее, но такое липкое, что я потом им вообще не пользуюсь.",
      cta: "Продолжить",
    },
  },
  // 11 — Texture choice
  {
    lines: [
      "Вот! Это тоже важно. Уход должен быть не только «полезным на бумаге», но и приятным в жизни.",
      "Если крем неприятно наносить, он так и останется стоять на полке.",
    ],
    input: {
      kind: "choice",
      id: "texture",
      opts: [
        { v: "gel", l: "Лёгкие гели" },
        { v: "cream", l: "Кремовые текстуры" },
        { v: "serum", l: "Сыворотки" },
        { v: "nosticky", l: "Не люблю липкость" },
        { v: "advice", l: "Не знаю, хочу совет" },
      ],
    },
  },
  // 12 — Final story + end
  {
    lines: [
      "Ну вот, уже лучше. Видишь, мы ничего не покупали, не спорили с интернетом и не пытались угадать по красивой упаковке.",
      "Я сейчас сверю твои ответы: что беспокоит кожу, какой уход тебе удобен, какой бюджет комфортен и чего лучше избегать.",
    ],
    input: { kind: "end", cta: "Посмотреть мой уход" },
  },
];

interface ChatMsg {
  from: "grandma" | "user";
  text: string;
}

function mapToAnswers(raw: Record<string, string | string[]>): QuestionnaireAnswers {
  const concern = (raw.concern as string) ?? "";
  const behavior = (raw.behavior as string) ?? "";
  const restrictions = Array.isArray(raw.restrictions) ? raw.restrictions : [];

  let skinType = "normal";
  if (behavior === "dry" || concern === "dry") skinType = "dry";
  else if (behavior === "oily" || concern === "oily") skinType = "oily";
  else if (behavior === "combo") skinType = "combination";
  else if (behavior === "sensitive" || concern === "redness") skinType = "sensitive";

  let morningFeel = "comfortable";
  if (behavior === "dry" || concern === "dry") morningFeel = "tight";
  else if (behavior === "oily" || concern === "oily") morningFeel = "shiny";
  else if (behavior === "sensitive" || concern === "redness") morningFeel = "irritated";

  const concerns: string[] = [];
  if (skinType === "dry" || morningFeel === "tight") concerns.push("dryness");
  if (skinType === "oily") concerns.push("oiliness");
  if (concern === "acne") concerns.push("acne");
  if (concern === "redness" || behavior === "sensitive") concerns.push("redness");
  if (behavior === "unpredictable") concerns.push("dullness");

  const stress =
    behavior === "unpredictable" || concern === "acne"
      ? "high"
      : behavior === "sensitive" || concern === "redness"
      ? "moderate"
      : "low";

  return {
    skinType,
    budgetRange: (raw.budget as string) ?? "",
    ageRange: (raw.ageRange as string) ?? "25-34",
    concerns: concerns.length > 0 ? concerns : ["dullness"],
    morningFeel,
    lifestyle: "mixed",
    stress,
    routinePreference: (raw.routine as string) ?? "basic",
    restrictions,
    texturePreference: (raw.texture as string) ?? "advice",
    experienceLevel: (raw.experienceLevel as string) ?? "beginner",
    valuePreference: (raw.valuePreference as string) ?? "balance",
  };
}

// ─── Sub-components ─────────────────────────────────────────────────────────

function GrandmaAvatar() {
  return (
    <div
      style={{
        width: 32,
        height: 32,
        borderRadius: "50%",
        background: "rgba(143,168,130,0.25)",
        border: "1px solid rgba(45,80,22,0.2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden>
        <path d="M10 3 C10 3 6 6 6 9.5 C6 12.5 7.8 15 10 15 C12.2 15 14 12.5 14 9.5 C14 6 10 3 10 3Z" fill="#2D5016" fillOpacity="0.5" />
        <path d="M7 9 C8 7.5 9 7 10 7 C11 7 12 7.5 13 9" stroke="#2D5016" strokeWidth="0.8" strokeLinecap="round" fill="none" />
      </svg>
    </div>
  );
}

function GrandmaBubble({ text }: { text: string }) {
  return (
    <div className="flex items-end gap-2 mb-3">
      <GrandmaAvatar />
      <div
        style={{
          background: "var(--card)",
          borderRadius: "4px 18px 18px 18px",
          padding: "12px 16px",
          maxWidth: "78%",
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "1.05rem",
          fontStyle: "italic",
          fontWeight: 400,
          lineHeight: 1.65,
          color: "var(--foreground)",
          boxShadow: "0 1px 3px rgba(58,31,15,0.07)",
        }}
      >
        {text}
      </div>
    </div>
  );
}

function UserBubble({ text }: { text: string }) {
  return (
    <div className="flex justify-end mb-3">
      <div
        style={{
          background: "var(--primary)",
          borderRadius: "18px 4px 18px 18px",
          padding: "10px 16px",
          maxWidth: "72%",
          fontFamily: "'Inter', sans-serif",
          fontSize: "0.875rem",
          fontWeight: 400,
          lineHeight: 1.6,
          color: "var(--primary-foreground)",
        }}
      >
        {text}
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 mb-3">
      <GrandmaAvatar />
      <div
        style={{
          background: "var(--card)",
          borderRadius: "4px 18px 18px 18px",
          padding: "14px 18px",
          display: "flex",
          gap: "5px",
          alignItems: "center",
          boxShadow: "0 1px 3px rgba(58,31,15,0.07)",
        }}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "rgba(58,31,15,0.3)",
              display: "block",
              animation: `typingDot 1.2s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Main component ──────────────────────────────────────────────────────────

export function Questionnaire({ onComplete, onBack }: QuestionnaireProps) {
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [stageIdx, setStageIdx] = useState(0);
  const [pendingLines, setPendingLines] = useState<string[]>(stages[0].lines);
  const [inputReady, setInputReady] = useState(stages[0].lines.length === 0);
  const [isTyping, setIsTyping] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [multiSel, setMultiSel] = useState<string[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const isProcessing = useRef(false);

  // Auto-reveal grandma lines one by one
  useEffect(() => {
    if (inputReady || isProcessing.current) return;
    if (pendingLines.length === 0) {
      setInputReady(true);
      return;
    }

    isProcessing.current = true;
    setIsTyping(true);

    const delay = messages.length === 0 ? 500 : 750;
    const t = setTimeout(() => {
      const [first, ...rest] = pendingLines;
      setMessages((prev) => [...prev, { from: "grandma", text: first }]);
      setIsTyping(false);
      setPendingLines(rest);
      isProcessing.current = false;
    }, delay);

    return () => {
      clearTimeout(t);
      isProcessing.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingLines, inputReady]);

  // Auto-scroll on every change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, inputReady]);

  const advance = useCallback(
    (userText: string, id?: string, val?: string | string[]) => {
      setMessages((prev) => [...prev, { from: "user", text: userText }]);
      const newAnswers = id ? { ...answers, [id]: val! } : answers;
      setAnswers(newAnswers);
      setMultiSel([]);

      const nextIdx = stageIdx + 1;
      if (nextIdx >= stages.length) {
        setTimeout(() => onComplete(mapToAnswers(newAnswers)), 400);
        return;
      }

      const nextStage = stages[nextIdx];
      setStageIdx(nextIdx);
      isProcessing.current = false;

      if (nextStage.lines.length === 0) {
        setPendingLines([]);
        setInputReady(true);
      } else {
        setPendingLines(nextStage.lines);
        setInputReady(false);
      }
    },
    [stageIdx, answers, onComplete]
  );

  const currentInput = inputReady ? stages[stageIdx].input : null;
  const progressPct = ((stageIdx + 1) / stages.length) * 100;

  return (
    <div
      style={{
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        background: "var(--background)",
        fontFamily: "'Inter', sans-serif",
        color: "var(--foreground)",
      }}
    >
      {/* Keyframe for typing dots */}
      <style>{`
        @keyframes typingDot {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.35; }
          30% { transform: translateY(-5px); opacity: 1; }
        }
      `}</style>

      {/* ── Header ─────────────────────────────────── */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 16px",
          borderBottom: "1px solid rgba(58,31,15,0.07)",
          background: "var(--background)",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <button
          onClick={onBack}
          style={{
            background: "none",
            border: "none",
            color: "var(--muted-foreground)",
            cursor: "pointer",
            fontSize: "0.8rem",
            fontFamily: "'Inter', sans-serif",
            padding: "4px 0",
            display: "flex",
            alignItems: "center",
            gap: 4,
          }}
        >
          ← Назад
        </button>

        <KoyashLogo height={52} />

        <div style={{ width: 52 }} /> {/* balance spacer */}
      </header>

      {/* Progress bar */}
      <div style={{ height: 2, background: "rgba(58,31,15,0.07)" }}>
        <div
          style={{
            height: "100%",
            width: `${progressPct}%`,
            background: "var(--primary)",
            transition: "width 0.5s ease",
          }}
        />
      </div>

      {/* ── Chat area ──────────────────────────────── */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "20px 16px 8px",
          maxWidth: 620,
          width: "100%",
          margin: "0 auto",
          boxSizing: "border-box",
        }}
      >
        {messages.map((msg, i) =>
          msg.from === "grandma" ? (
            <GrandmaBubble key={i} text={msg.text} />
          ) : (
            <UserBubble key={i} text={msg.text} />
          )
        )}

        {isTyping && <TypingIndicator />}

        <div ref={bottomRef} style={{ height: 8 }} />
      </div>

      {/* ── Input area ─────────────────────────────── */}
      {currentInput && (
        <div
          style={{
            borderTop: "1px solid rgba(58,31,15,0.08)",
            background: "var(--background)",
            padding: "14px 16px 20px",
            maxWidth: 620,
            width: "100%",
            margin: "0 auto",
            boxSizing: "border-box",
          }}
        >
          {/* PREFILL */}
          {currentInput.kind === "prefill" && (
            <div>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.78rem",
                  color: "var(--muted-foreground)",
                  marginBottom: 8,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  fontWeight: 500,
                }}
              >
                Ваш ответ
              </p>
              <button
                onClick={() => advance(currentInput.text)}
                style={{
                  width: "100%",
                  textAlign: "left",
                  background: "rgba(45,80,22,0.07)",
                  border: "1px solid rgba(45,80,22,0.2)",
                  borderRadius: "16px 4px 16px 16px",
                  padding: "12px 16px",
                  cursor: "pointer",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.88rem",
                  color: "var(--foreground)",
                  lineHeight: 1.55,
                  fontWeight: 400,
                  marginBottom: 10,
                  transition: "background 0.15s, border-color 0.15s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(45,80,22,0.13)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(45,80,22,0.07)";
                }}
              >
                {currentInput.text}
              </button>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button
                  onClick={() => advance(currentInput.text)}
                  style={{
                    background: "var(--primary)",
                    color: "var(--primary-foreground)",
                    border: "none",
                    borderRadius: "2rem",
                    padding: "9px 22px",
                    fontSize: "0.85rem",
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    cursor: "pointer",
                    letterSpacing: "0.01em",
                  }}
                >
                  {currentInput.cta} →
                </button>
              </div>
            </div>
          )}

          {/* SINGLE CHOICE */}
          {currentInput.kind === "choice" && (
            <div>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.78rem",
                  color: "var(--muted-foreground)",
                  marginBottom: 10,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  fontWeight: 500,
                }}
              >
                Выберите один вариант
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {currentInput.opts.map((opt) => (
                  <button
                    key={opt.v}
                    onClick={() => advance(opt.l, currentInput.id, opt.v)}
                    style={{
                      textAlign: "left",
                      background: "var(--card)",
                      border: "1px solid rgba(58,31,15,0.1)",
                      borderRadius: "10px",
                      padding: "9px 14px",
                      cursor: "pointer",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.87rem",
                      color: "var(--foreground)",
                      lineHeight: 1.4,
                      fontWeight: 400,
                      transition: "background 0.12s, border-color 0.12s",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background = "rgba(45,80,22,0.08)";
                      (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(45,80,22,0.3)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background = "var(--card)";
                      (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(58,31,15,0.1)";
                    }}
                  >
                    {opt.l}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* MULTI CHOICE */}
          {currentInput.kind === "multi" && (
            <div>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.78rem",
                  color: "var(--muted-foreground)",
                  marginBottom: 10,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  fontWeight: 500,
                }}
              >
                Можно выбрать несколько
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 12 }}>
                {currentInput.opts.map((opt) => {
                  const selected = multiSel.includes(opt.v);
                  return (
                    <button
                      key={opt.v}
                      onClick={() =>
                        setMultiSel((prev) =>
                          prev.includes(opt.v)
                            ? prev.filter((v) => v !== opt.v)
                            : [...prev, opt.v]
                        )
                      }
                      style={{
                        background: selected ? "rgba(45,80,22,0.12)" : "var(--card)",
                        border: selected
                          ? "1px solid rgba(45,80,22,0.4)"
                          : "1px solid rgba(58,31,15,0.1)",
                        borderRadius: "20px",
                        padding: "7px 14px",
                        cursor: "pointer",
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.82rem",
                        color: selected ? "var(--foreground)" : "var(--muted-foreground)",
                        fontWeight: selected ? 600 : 400,
                        transition: "all 0.12s",
                      }}
                    >
                      {selected ? "✓ " : ""}{opt.l}
                    </button>
                  );
                })}
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button
                  disabled={multiSel.length === 0}
                  onClick={() => {
                    const labels = multiSel
                      .map((v) => currentInput.opts.find((o) => o.v === v)?.l ?? v)
                      .join(", ");
                    advance(labels, currentInput.id, multiSel);
                  }}
                  style={{
                    background: multiSel.length > 0 ? "var(--primary)" : "rgba(58,31,15,0.15)",
                    color: multiSel.length > 0 ? "var(--primary-foreground)" : "var(--muted-foreground)",
                    border: "none",
                    borderRadius: "2rem",
                    padding: "9px 22px",
                    fontSize: "0.85rem",
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    cursor: multiSel.length > 0 ? "pointer" : "not-allowed",
                    transition: "all 0.15s",
                  }}
                >
                  Готово →
                </button>
              </div>
            </div>
          )}

          {/* END */}
          {currentInput.kind === "end" && (
            <div style={{ textAlign: "center", paddingTop: 4 }}>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "0.95rem",
                  fontStyle: "italic",
                  color: "var(--muted-foreground)",
                  marginBottom: 14,
                  lineHeight: 1.5,
                }}
              >
                KOYASH бережно собирает твой уход…
              </p>
              <button
                onClick={() => onComplete(mapToAnswers(answers))}
                style={{
                  background: "var(--primary)",
                  color: "var(--primary-foreground)",
                  border: "none",
                  borderRadius: "2rem",
                  padding: "12px 28px",
                  fontSize: "0.95rem",
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  cursor: "pointer",
                  letterSpacing: "0.01em",
                }}
              >
                {currentInput.cta}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
