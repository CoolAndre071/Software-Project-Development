import { BotanicalOrnament } from "./BotanicalOrnament";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface LandingPageProps {
  onStart: () => void;
}

const steps = [
  {
    num: "01",
    title: "Расскажите о себе",
    desc: "Ответьте на несколько вопросов о вашей коже, образе жизни и заботах. Это займёт не более пяти минут.",
  },
  {
    num: "02",
    title: "Мы изучим ваш ответ",
    desc: "Наш метод учитывает тип кожи, возраст, климат, стресс и привычки — как делала бы это мудрая бабушка.",
  },
  {
    num: "03",
    title: "Получите свой уход",
    desc: "Персонализированный список средств и советов, составленный специально для вашей кожи.",
  },
];


const principles = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden>
        <path d="M16 6 C12 2 4 6 4 12 C4 20 16 28 16 28 C16 28 28 20 28 12 C28 6 20 2 16 6Z" stroke="#2D5016" strokeWidth="1.5" fill="#8FA882" fillOpacity="0.3"/>
        <path d="M16 10 L16 22 M10 16 L22 16" stroke="#2D5016" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
    title: "С заботой, без спешки",
    desc: "Мы не торопимся дать вам совет. Сначала — слушаем.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden>
        <circle cx="16" cy="16" r="10" stroke="#2D5016" strokeWidth="1.5" fill="#A8C4D4" fillOpacity="0.3"/>
        <path d="M10 16 C12 12 16 10 20 12 C22 16 20 20 16 22 C12 22 10 20 10 16Z" stroke="#2D5016" strokeWidth="1.2" fill="#A8C4D4" fillOpacity="0.4"/>
      </svg>
    ),
    title: "Природные решения",
    desc: "Мягкие, проверенные ингредиенты. Без агрессии и химии.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden>
        <path d="M8 26 L8 12 C8 8 12 6 16 6 C20 6 24 8 24 12 L24 26" stroke="#2D5016" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M12 26 L12 18 C12 16 14 14 16 14 C18 14 20 16 20 18 L20 26" stroke="#2D5016" strokeWidth="1.2" fill="#8FA882" fillOpacity="0.35"/>
      </svg>
    ),
    title: "Только для вас",
    desc: "Никаких шаблонов. Каждая рекомендация — индивидуальна.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden>
        <path d="M6 22 C10 18 14 16 16 16 C18 16 22 18 26 22" stroke="#2D5016" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M16 6 C16 6 10 10 10 16 C10 20 12 22 16 24 C20 22 22 20 22 16 C22 10 16 6 16 6Z" fill="#8FA882" fillOpacity="0.3" stroke="#2D5016" strokeWidth="1.2"/>
      </svg>
    ),
    title: "Честно и понятно",
    desc: "Простым языком — без сложных терминов и маркетинга.",
  },
];

export function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="min-h-screen" style={{ background: "var(--background)", fontFamily: "'Lato', sans-serif", color: "var(--foreground)" }}>
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 md:px-12 md:py-5" style={{ borderBottom: "1px solid rgba(58,31,15,0.1)" }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "1.5rem", color: "var(--foreground)", letterSpacing: "0.05em" }}>
          KOYASH
        </div>
        <div className="flex items-center gap-6">
          <span className="hidden md:block" style={{ fontSize: "0.875rem", color: "var(--muted-foreground)", cursor: "pointer" }}>О нас</span>
          <span className="hidden md:block" style={{ fontSize: "0.875rem", color: "var(--muted-foreground)", cursor: "pointer" }}>Как работает</span>
          <button
            onClick={onStart}
            className="transition-all duration-200 hover:opacity-90 active:scale-95"
            style={{
              background: "var(--primary)",
              color: "var(--primary-foreground)",
              border: "none",
              borderRadius: "2rem",
              padding: "0.5rem 1.25rem",
              fontSize: "0.875rem",
              fontFamily: "'Lato', sans-serif",
              cursor: "pointer",
              fontWeight: 400,
            }}
          >
            Начать
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24 md:px-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <BotanicalOrnament variant="sprig" color="#2D5016" size={28} />
                <span style={{ fontSize: "0.8rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--secondary-foreground)", fontWeight: 700 }}>
                  Персональный уход за кожей
                </span>
              </div>
              <h1
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(2.4rem, 5vw, 3.6rem)",
                  fontWeight: 600,
                  lineHeight: 1.2,
                  color: "var(--foreground)",
                  marginBottom: "1.5rem",
                }}
              >
                Ваша кожа заслуживает{" "}
                <em style={{ fontStyle: "italic", color: "#2D5016" }}>настоящей заботы</em>
              </h1>
              <p style={{ fontSize: "1.05rem", lineHeight: 1.75, color: "var(--muted-foreground)", marginBottom: "2rem", maxWidth: "480px" }}>
                Мы не продаём косметику. Мы помогаем вам понять свою кожу — как
                мудрая и заботливая бабушка, которая всегда знает, что посоветовать.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={onStart}
                  className="transition-all duration-200 hover:opacity-90 active:scale-95"
                  style={{
                    background: "var(--primary)",
                    color: "var(--primary-foreground)",
                    border: "none",
                    borderRadius: "2rem",
                    padding: "0.875rem 2rem",
                    fontSize: "1rem",
                    fontFamily: "'Lato', sans-serif",
                    cursor: "pointer",
                    fontWeight: 700,
                  }}
                >
                  Узнать свой уход →
                </button>
                <button
                  style={{
                    background: "transparent",
                    color: "var(--foreground)",
                    border: "1.5px solid rgba(58,31,15,0.25)",
                    borderRadius: "2rem",
                    padding: "0.875rem 2rem",
                    fontSize: "1rem",
                    fontFamily: "'Lato', sans-serif",
                    cursor: "pointer",
                    fontWeight: 400,
                  }}
                >
                  Как это работает
                </button>
              </div>
              <div className="flex gap-6 mt-8">
                {[["2 400+", "консультаций"], ["98%", "довольных"], ["5 мин", "на опрос"]].map(([n, l]) => (
                  <div key={l}>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 600, color: "var(--foreground)" }}>{n}</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero image panel */}
            <div className="relative flex justify-center">
              <div
                className="relative rounded-3xl overflow-hidden"
                style={{ width: "100%", maxWidth: "420px", aspectRatio: "3/4", background: "#C4A8B0" }}
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1566792505656-e82d93abac30?w=840&h=1120&fit=crop&auto=format"
                  alt="Природные листья и ботанические элементы"
                  className="w-full h-full object-cover"
                  style={{ mixBlendMode: "multiply", opacity: 0.85 }}
                />
                {/* overlay tint */}
                <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, rgba(216,189,194,0.3) 0%, rgba(45,80,22,0.15) 100%)" }} />
                {/* corner ornament */}
                <div className="absolute top-4 right-4">
                  <BotanicalOrnament variant="corner-tl" color="#F0EDDF" size={56} />
                </div>
                {/* floating card */}
                <div
                  className="absolute bottom-6 left-6 right-6 rounded-2xl p-4"
                  style={{ background: "rgba(242,232,234,0.92)", backdropFilter: "blur(8px)" }}
                >
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.95rem", fontWeight: 600, color: "var(--foreground)", marginBottom: "0.3rem" }}>
                    «Каждая кожа — своя история»
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "var(--muted-foreground)" }}>
                    Мы слушаем, прежде чем советовать
                  </div>
                </div>
              </div>
              {/* decorative branches */}
              <div className="absolute -left-8 top-1/4 hidden md:block">
                <BotanicalOrnament variant="branch-left" color="#2D5016" size={60} />
              </div>
            </div>
          </div>
        </div>

        {/* background botanical faint */}
        <div className="absolute top-0 right-0 opacity-10 pointer-events-none hidden lg:block" style={{ transform: "rotate(15deg) translate(40px,-20px)" }}>
          <BotanicalOrnament variant="branch-right" color="#2D5016" size={160} />
        </div>
      </section>

      {/* Divider ornament */}
      <div className="flex justify-center py-4">
        <BotanicalOrnament variant="divider" color="#6B3A2A" size={60} />
      </div>

      {/* Principles */}
      <section className="mx-auto max-w-6xl px-6 md:px-12 py-12">
        <div className="text-center mb-10">
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 600, color: "var(--foreground)", marginBottom: "0.6rem" }}>
            Почему KOYASH
          </h2>
          <p style={{ color: "var(--muted-foreground)", fontSize: "0.95rem", maxWidth: "500px", margin: "0 auto" }}>
            Мы не аптека и не магазин. Мы — ваш личный советник по уходу за кожей.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {principles.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl p-5 flex flex-col gap-3 transition-transform duration-200 hover:-translate-y-1"
              style={{ background: "var(--card)", border: "1px solid var(--border)" }}
            >
              <div>{p.icon}</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "0.95rem", color: "var(--foreground)" }}>{p.title}</div>
              <div style={{ fontSize: "0.82rem", lineHeight: 1.6, color: "var(--muted-foreground)" }}>{p.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="py-14" style={{ background: "rgba(143,168,130,0.12)" }}>
        <div className="mx-auto max-w-5xl px-6 md:px-12">
          <div className="text-center mb-10">
            <div className="flex justify-center mb-3">
              <BotanicalOrnament variant="wreath-top" color="#2D5016" size={60} />
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 600, color: "var(--foreground)" }}>
              Как это работает
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <div key={s.num} className="flex flex-col gap-3 relative">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-4 left-full w-8 h-px" style={{ background: "rgba(45,80,22,0.2)", transform: "translateX(-50%)" }} />
                )}
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
                >
                  <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "0.9rem" }}>{s.num}</span>
                </div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "1.1rem", color: "var(--foreground)" }}>{s.title}</div>
                <div style={{ fontSize: "0.88rem", lineHeight: 1.7, color: "var(--muted-foreground)" }}>{s.desc}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <button
              onClick={onStart}
              className="transition-all duration-200 hover:opacity-90 active:scale-95"
              style={{
                background: "var(--primary)",
                color: "var(--primary-foreground)",
                border: "none",
                borderRadius: "2rem",
                padding: "1rem 2.5rem",
                fontSize: "1rem",
                fontFamily: "'Lato', sans-serif",
                cursor: "pointer",
                fontWeight: 700,
              }}
            >
              Начать опрос
            </button>
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="mx-auto max-w-6xl px-6 md:px-12 pb-20">
        <div
          className="rounded-3xl px-8 py-12 md:py-16 text-center relative overflow-hidden"
          style={{ background: "var(--primary)" }}
        >
          <div className="absolute top-0 left-0 opacity-20">
            <BotanicalOrnament variant="corner-tl" color="#F0EDDF" size={80} />
          </div>
          <div className="absolute bottom-0 right-0 opacity-20 rotate-180">
            <BotanicalOrnament variant="corner-tl" color="#F0EDDF" size={80} />
          </div>
          <div className="relative z-10">
            <BotanicalOrnament variant="wreath-top" color="#F0EDDF" size={56} className="mx-auto mb-4" />
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                fontWeight: 600,
                color: "var(--primary-foreground)",
                marginBottom: "0.75rem",
              }}
            >
              Ваша кожа ждёт своего ухода
            </h2>
            <p style={{ color: "rgba(240,237,223,0.8)", fontSize: "0.95rem", marginBottom: "1.75rem", maxWidth: "460px", margin: "0 auto 1.75rem" }}>
              Пройдите короткий опрос и получите персональные рекомендации — бесплатно, без регистрации.
            </p>
            <button
              onClick={onStart}
              className="transition-all duration-200 hover:opacity-90 active:scale-95"
              style={{
                background: "var(--primary-foreground)",
                color: "var(--primary)",
                border: "none",
                borderRadius: "2rem",
                padding: "1rem 2.5rem",
                fontSize: "1rem",
                fontFamily: "'Lato', sans-serif",
                cursor: "pointer",
                fontWeight: 700,
              }}
            >
              Начать бесплатно
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
