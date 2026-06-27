import { BotanicalOrnament } from "./BotanicalOrnament";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface LandingPageProps {
  onStart: () => void;
}

const steps = [
  {
    num: "01",
    title: "Расскажите о себе",
    desc: "Несколько вопросов о вашей коже, образе жизни и пожеланиях. Это займёт около пяти минут.",
  },
  {
    num: "02",
    title: "KOYASH изучит ответы",
    desc: "Тип кожи, возраст, беспокойства и привычки — всё это учитывается при подборе. Без шаблонов.",
  },
  {
    num: "03",
    title: "Получите свой ритуал",
    desc: "Персональные рекомендации с объяснениями: что, когда и почему подходит именно вам.",
  },
];

const features = [
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
        <path d="M5 8 C5 5 8 3 13 3 C18 3 21 5 21 8 L21 20 C21 22 18 23 13 23 C8 23 5 22 5 20Z" fill="#A8C4D4" fillOpacity="0.3" stroke="#1E3D4E" strokeWidth="1.1"/>
        <path d="M9 9 L17 9 M9 13 L17 13 M9 17 L14 17" stroke="#1E3D4E" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    ),
    title: "Анкета с логикой",
    desc: "Вопросы учитывают тип кожи, возраст, образ жизни и конкретные беспокойства — не случайная выборка.",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
        <circle cx="13" cy="13" r="9" fill="#8FA882" fillOpacity="0.25" stroke="#2D5016" strokeWidth="1.1"/>
        <path d="M9 13 C9 10 11 8 13 8 C15 8 17 10 17 13 C17 16 15 18 13 18 C11 18 9 16 9 13Z" fill="#8FA882" fillOpacity="0.4" stroke="#2D5016" strokeWidth="0.9"/>
        <circle cx="13" cy="13" r="2.5" fill="#2D5016" fillOpacity="0.4"/>
      </svg>
    ),
    title: "База средств",
    desc: "Подбор из реальных категорий уходовой косметики с учётом ваших предпочтений.",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
        <path d="M4 20 L4 8 C4 6 7 4 13 4 C19 4 22 6 22 8 L22 20" stroke="#2D5016" strokeWidth="1.1" strokeLinecap="round"/>
        <path d="M8 20 L8 14 C8 12 10 11 13 11 C16 11 18 12 18 14 L18 20" fill="#8FA882" fillOpacity="0.3" stroke="#2D5016" strokeWidth="0.9"/>
      </svg>
    ),
    title: "Состав и ингредиенты",
    desc: "KOYASH объясняет, какие компоненты стоит искать на упаковке — и почему они важны для вас.",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
        <path d="M13 4 C13 4 6 8 6 13 C6 17 9 21 13 21 C17 21 20 17 20 13 C20 8 13 4 13 4Z" fill="#A8C4D4" fillOpacity="0.3" stroke="#1E3D4E" strokeWidth="1.1"/>
        <path d="M9 14 L12 17 L17 11" stroke="#1E3D4E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Понятные объяснения",
    desc: "Каждая рекомендация сопровождается коротким объяснением: почему именно это и когда использовать.",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
        <rect x="4" y="6" width="18" height="14" rx="3" fill="rgba(216,189,194,0.4)" stroke="#6B3A2A" strokeWidth="1.1"/>
        <path d="M8 11 L10 13 L14 9" stroke="#6B3A2A" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 10 L18 10 M16 14 L18 14" stroke="#6B3A2A" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    ),
    title: "Учёт бюджета",
    desc: "Расскажите о комфортном ценовом диапазоне — KOYASH не будет советовать то, что не подходит вам по цене.",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
        <path d="M5 18 C8 14 11 12 13 12 C15 12 18 14 21 18" stroke="#2D5016" strokeWidth="1.1" strokeLinecap="round"/>
        <path d="M13 4 C10 7 10 11 13 13 C16 11 16 7 13 4Z" fill="#8FA882" fillOpacity="0.35" stroke="#2D5016" strokeWidth="1"/>
      </svg>
    ),
    title: "Мягкий путь",
    desc: "Не маркетплейс, не каталог. Осознанный выбор через диалог — спокойно и без давления.",
  },
];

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

const Btn = ({
  onClick,
  variant = "primary",
  children,
  size = "md",
}: {
  onClick?: () => void;
  variant?: "primary" | "outline" | "ghost";
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
}) => {
  const pad = size === "lg" ? "1rem 2.5rem" : size === "sm" ? "0.45rem 1.1rem" : "0.8rem 1.9rem";
  const fs = size === "lg" ? "1rem" : size === "sm" ? "0.82rem" : "0.9rem";
  return (
    <button
      onClick={onClick}
      className="transition-all duration-200 hover:opacity-85 active:scale-95"
      style={{
        background:
          variant === "primary" ? S.primary : variant === "outline" ? "transparent" : "transparent",
        color:
          variant === "primary" ? S.primaryFg : S.fg,
        border:
          variant === "outline" ? `1.5px solid rgba(58,31,15,0.22)` : "none",
        borderRadius: "2rem",
        padding: pad,
        fontSize: fs,
        fontFamily: S.sans,
        cursor: "pointer",
        fontWeight: 600,
        letterSpacing: "0.01em",
      }}
    >
      {children}
    </button>
  );
};

export function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="min-h-screen" style={{ background: "var(--background)", fontFamily: S.sans, color: S.fg }}>

      {/* ── Nav ─────────────────────────────────────── */}
      <nav
        className="flex items-center justify-between px-6 py-4 md:px-14"
        style={{ borderBottom: "1px solid rgba(58,31,15,0.08)" }}
      >
        <span style={{ fontFamily: S.serif, fontWeight: 600, fontSize: "1.45rem", letterSpacing: "0.04em" }}>
          KOYASH
        </span>
        <Btn onClick={onStart} variant="primary" size="sm">
          Подобрать уход
        </Btn>
      </nav>

      {/* ── Hero ─────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 py-14 md:py-20 md:px-14">
          <div className="grid md:grid-cols-2 gap-10 items-center">

            {/* Left copy */}
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-7">
                <BotanicalOrnament variant="sprig" color="#2D5016" size={22} />
                <span style={{
                  fontSize: "0.72rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#2D5016",
                  fontWeight: 700,
                }}>
                  Персональный уход за кожей
                </span>
              </div>

              <h1 style={{
                fontFamily: S.serif,
                fontSize: "clamp(2.2rem, 4.5vw, 3.4rem)",
                fontWeight: 400,
                lineHeight: 1.18,
                color: S.fg,
                marginBottom: "1.4rem",
                letterSpacing: "-0.01em",
              }}>
                Уход, который{" "}
                <em style={{ fontStyle: "italic", color: "#2D5016", fontWeight: 600 }}>
                  подходит вам
                </em>
                {" "}— а не просто «для всех»
              </h1>

              <p style={{
                fontSize: "1rem",
                lineHeight: 1.82,
                color: S.muted,
                marginBottom: "2rem",
                maxWidth: "440px",
                fontWeight: 300,
              }}>
                KOYASH помогает выбирать уходовую косметику спокойно и осознанно — через короткий
                личный подбор, понятные объяснения и заботу о том, что действительно нужно именно вашей коже.
              </p>

              <div className="flex flex-wrap gap-3">
                <Btn onClick={onStart} variant="primary" size="md">
                  Подобрать уход
                </Btn>
                <Btn variant="outline" size="md">
                  Как устроен подбор
                </Btn>
              </div>
            </div>

            {/* Right image */}
            <div className="relative flex justify-center">
              <div
                className="relative rounded-3xl overflow-hidden"
                style={{ width: "100%", maxWidth: "400px", aspectRatio: "3/4", background: "#C9B0B8" }}
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1566792505656-e82d93abac30?w=800&h=1067&fit=crop&auto=format"
                  alt="Ботанические листья, природные элементы"
                  className="w-full h-full object-cover"
                  style={{ opacity: 0.82 }}
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(170deg, rgba(234,217,221,0.18) 0%, rgba(45,80,22,0.12) 100%)" }} />
                <div className="absolute top-4 right-4 opacity-70">
                  <BotanicalOrnament variant="corner-tl" color="#F5F0E8" size={52} />
                </div>
                {/* Floating quote */}
                <div
                  className="absolute bottom-5 left-5 right-5 rounded-2xl px-4 py-3"
                  style={{ background: "rgba(248,239,239,0.93)", backdropFilter: "blur(10px)" }}
                >
                  <p style={{
                    fontFamily: S.serif,
                    fontSize: "0.88rem",
                    fontWeight: 500,
                    fontStyle: "italic",
                    color: S.fg,
                    lineHeight: 1.5,
                    marginBottom: "0.2rem",
                  }}>
                    «Каждая кожа — своя история»
                  </p>
                  <p style={{ fontSize: "0.75rem", color: S.muted, fontWeight: 300 }}>
                    Сначала слушаем — потом советуем
                  </p>
                </div>
              </div>
              <div className="absolute -left-6 top-1/3 hidden md:block opacity-70">
                <BotanicalOrnament variant="branch-left" color="#2D5016" size={52} />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute top-0 right-0 opacity-8 pointer-events-none hidden lg:block" style={{ transform: "rotate(12deg) translate(50px,-10px)" }}>
          <BotanicalOrnament variant="branch-right" color="#2D5016" size={140} />
        </div>
      </section>

      {/* ── Divider ─────────────────────────────────── */}
      <div className="flex justify-center py-6">
        <BotanicalOrnament variant="divider" color="#6B3A2A" size={55} />
      </div>

      {/* ── Features / Why KOYASH ────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 md:px-14 py-10">
        <div className="mb-10">
          <p style={{
            fontSize: "0.72rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#2D5016",
            fontWeight: 700,
            marginBottom: "0.6rem",
          }}>
            Как работает подбор
          </p>
          <h2 style={{
            fontFamily: S.serif,
            fontSize: "clamp(1.5rem, 2.8vw, 2rem)",
            fontWeight: 400,
            color: S.fg,
            maxWidth: "480px",
            lineHeight: 1.3,
            letterSpacing: "-0.01em",
          }}>
            KOYASH — это не каталог и не маркетплейс.{" "}
            <em style={{ fontStyle: "italic", fontWeight: 600, color: "#2D5016" }}>
              Это диалог.
            </em>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl p-5 flex flex-col gap-2.5 transition-transform duration-200 hover:-translate-y-0.5"
              style={{ background: S.card, border: `1px solid ${S.border}` }}
            >
              <div className="mb-0.5">{f.icon}</div>
              <div style={{
                fontFamily: S.serif,
                fontWeight: 600,
                fontSize: "0.93rem",
                color: S.fg,
                lineHeight: 1.3,
              }}>
                {f.title}
              </div>
              <div style={{ fontSize: "0.82rem", lineHeight: 1.65, color: S.muted, fontWeight: 300 }}>
                {f.desc}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ─────────────────────────────── */}
      <section className="py-16" style={{ background: "rgba(143,168,130,0.1)" }}>
        <div className="mx-auto max-w-5xl px-6 md:px-14">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-3">
              <BotanicalOrnament variant="wreath-top" color="#2D5016" size={56} />
            </div>
            <h2 style={{
              fontFamily: S.serif,
              fontSize: "clamp(1.5rem, 2.8vw, 2rem)",
              fontWeight: 400,
              color: S.fg,
              letterSpacing: "-0.01em",
            }}>
              Три шага к вашему ритуалу
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {steps.map((s, i) => (
              <div key={s.num} className="flex flex-col gap-3 relative">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-5 left-full w-10 h-px" style={{ background: "rgba(45,80,22,0.18)", transform: "translateX(-50%)" }} />
                )}
                <div style={{
                  fontFamily: S.serif,
                  fontWeight: 400,
                  fontSize: "2rem",
                  color: "#2D5016",
                  opacity: 0.35,
                  lineHeight: 1,
                  marginBottom: "0.2rem",
                  letterSpacing: "-0.02em",
                }}>
                  {s.num}
                </div>
                <div style={{ fontFamily: S.serif, fontWeight: 600, fontSize: "1rem", color: S.fg, lineHeight: 1.3 }}>
                  {s.title}
                </div>
                <div style={{ fontSize: "0.85rem", lineHeight: 1.75, color: S.muted, fontWeight: 300 }}>
                  {s.desc}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Btn onClick={onStart} variant="primary" size="lg">
              Начать подбор
            </Btn>
          </div>
        </div>
      </section>

      {/* ── Closing CTA ──────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 md:px-14 py-16">
        <div
          className="rounded-3xl px-8 py-12 md:py-14 text-center relative overflow-hidden"
          style={{ background: "var(--primary)" }}
        >
          <div className="absolute top-0 left-0 opacity-15 pointer-events-none">
            <BotanicalOrnament variant="corner-tl" color="#F0EDDF" size={90} />
          </div>
          <div className="absolute bottom-0 right-0 opacity-15 pointer-events-none rotate-180">
            <BotanicalOrnament variant="corner-tl" color="#F0EDDF" size={90} />
          </div>

          <div className="relative z-10 max-w-lg mx-auto">
            <BotanicalOrnament variant="wreath-top" color="#F0EDDF" size={52} className="mx-auto mb-5" />
            <h2 style={{
              fontFamily: S.serif,
              fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
              fontWeight: 400,
              color: S.primaryFg,
              marginBottom: "0.75rem",
              letterSpacing: "-0.01em",
              lineHeight: 1.25,
            }}>
              Найдите уход, который{" "}
              <em style={{ fontStyle: "italic", fontWeight: 600 }}>действительно подходит</em>
            </h2>
            <p style={{
              color: "rgba(240,237,223,0.75)",
              fontSize: "0.9rem",
              marginBottom: "1.75rem",
              lineHeight: 1.7,
              fontWeight: 300,
            }}>
              Пройдите короткий личный подбор — KOYASH задаст несколько вопросов
              и составит ваш ритуал с объяснениями.
            </p>
            <button
              onClick={onStart}
              className="transition-all duration-200 hover:opacity-85 active:scale-95"
              style={{
                background: S.primaryFg,
                color: S.primary,
                border: "none",
                borderRadius: "2rem",
                padding: "0.9rem 2.2rem",
                fontSize: "0.95rem",
                fontFamily: S.sans,
                cursor: "pointer",
                fontWeight: 700,
                letterSpacing: "0.01em",
              }}
            >
              Подобрать уход
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
