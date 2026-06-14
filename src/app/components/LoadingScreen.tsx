import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { BotanicalOrnament } from "./BotanicalOrnament";

interface LoadingScreenProps {
  onDone: () => void;
}

const phrases = [
  "Читаем ваши ответы с вниманием…",
  "Изучаем особенности вашей кожи…",
  "Подбираем мягкие, проверенные решения…",
  "Составляем ваш личный уход…",
  "Почти готово — заключительный штрих…",
];

export function LoadingScreen({ onDone }: LoadingScreenProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const totalMs = 3800;
    const phraseInterval = totalMs / phrases.length;

    const phraseTimer = setInterval(() => {
      setPhraseIndex((i) => Math.min(i + 1, phrases.length - 1));
    }, phraseInterval);

    const progressTimer = setInterval(() => {
      setProgress((p) => {
        const next = p + 1;
        if (next >= 100) {
          clearInterval(progressTimer);
          setTimeout(onDone, 300);
          return 100;
        }
        return next;
      });
    }, totalMs / 100);

    return () => {
      clearInterval(phraseTimer);
      clearInterval(progressTimer);
    };
  }, [onDone]);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6"
      style={{ background: "var(--background)", fontFamily: "'Lato', sans-serif" }}
    >
      {/* Animated botanical center piece */}
      <div className="relative flex items-center justify-center mb-10" style={{ width: "160px", height: "160px" }}>
        {/* Outer rotating ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0"
        >
          <svg width="160" height="160" viewBox="0 0 160 160" fill="none" aria-hidden>
            <g opacity="0.25">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                <g key={i} transform={`rotate(${angle} 80 80)`}>
                  <ellipse cx="80" cy="20" rx="6" ry="10" fill="#2D5016" />
                </g>
              ))}
            </g>
          </svg>
        </motion.div>

        {/* Inner counter-rotating ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute"
          style={{ width: "110px", height: "110px" }}
        >
          <svg width="110" height="110" viewBox="0 0 110 110" fill="none" aria-hidden>
            <g opacity="0.3">
              {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                <g key={i} transform={`rotate(${angle} 55 55)`}>
                  <path d="M55 14 C53 18 51 22 55 26 C59 30 61 26 59 22 C57 18 55 14 55 14Z" fill="#8FA882" />
                </g>
              ))}
            </g>
          </svg>
        </motion.div>

        {/* Pulsing center flower */}
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-10"
        >
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden>
            {/* petals */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
              <g key={i} transform={`rotate(${angle} 32 32)`}>
                <ellipse cx="32" cy="16" rx="5" ry="9" fill={i % 2 === 0 ? "#2D5016" : "#8FA882"} fillOpacity="0.7" />
              </g>
            ))}
            {/* center */}
            <circle cx="32" cy="32" r="10" fill="#D8BDC2" stroke="#2D5016" strokeWidth="1.5" />
            <circle cx="32" cy="32" r="5" fill="#2D5016" fillOpacity="0.6" />
          </svg>
        </motion.div>
      </div>

      {/* Brand name */}
      <div
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "2rem",
          fontWeight: 600,
          color: "var(--foreground)",
          letterSpacing: "0.06em",
          marginBottom: "0.5rem",
        }}
      >
        KOYASH
      </div>

      {/* Animated phrase */}
      <div style={{ height: "2.5rem", overflow: "hidden", marginBottom: "2rem" }}>
        <motion.p
          key={phraseIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4 }}
          style={{
            textAlign: "center",
            fontSize: "0.95rem",
            color: "var(--muted-foreground)",
            fontStyle: "italic",
          }}
        >
          {phrases[phraseIndex]}
        </motion.p>
      </div>

      {/* Progress bar */}
      <div
        className="rounded-full overflow-hidden"
        style={{ width: "260px", height: "4px", background: "rgba(58,31,15,0.15)" }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{ background: "var(--primary)", width: `${progress}%` }}
          transition={{ duration: 0.2 }}
        />
      </div>

      {/* Divider ornament at bottom */}
      <div className="absolute bottom-10">
        <BotanicalOrnament variant="divider" color="#6B3A2A" size={50} />
      </div>
    </div>
  );
}
