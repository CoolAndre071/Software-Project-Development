interface BotanicalOrnamentProps {
  variant?: "branch-left" | "branch-right" | "sprig" | "divider" | "corner-tl" | "corner-tr" | "wreath-top";
  color?: string;
  size?: number;
  className?: string;
}

export function BotanicalOrnament({
  variant = "sprig",
  color = "#2D5016",
  size = 80,
  className = "",
}: BotanicalOrnamentProps) {
  const opacity = 0.45;

  if (variant === "branch-left") {
    return (
      <svg width={size} height={size * 1.2} viewBox="0 0 80 96" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
        <g opacity={opacity} stroke={color} strokeLinecap="round" strokeLinejoin="round">
          <path d="M40 90 C40 70 38 50 35 30" strokeWidth="1.5"/>
          <path d="M35 30 C30 20 18 14 10 16" strokeWidth="1.2"/>
          <path d="M35 30 C40 22 52 18 58 22" strokeWidth="1.2"/>
          <path d="M37 50 C30 42 20 40 14 44" strokeWidth="1.2"/>
          <path d="M37 50 C44 44 54 44 58 50" strokeWidth="1.2"/>
          <path d="M38 68 C32 62 24 62 20 66" strokeWidth="1.2"/>
          <ellipse cx="10" cy="15" rx="7" ry="4" transform="rotate(-20 10 15)" fill={color} fillOpacity="0.25" strokeWidth="0.8"/>
          <ellipse cx="58" cy="21" rx="7" ry="4" transform="rotate(15 58 21)" fill={color} fillOpacity="0.25" strokeWidth="0.8"/>
          <ellipse cx="14" cy="43" rx="6" ry="3.5" transform="rotate(-30 14 43)" fill={color} fillOpacity="0.2" strokeWidth="0.8"/>
          <ellipse cx="58" cy="49" rx="6" ry="3.5" transform="rotate(25 58 49)" fill={color} fillOpacity="0.2" strokeWidth="0.8"/>
          <ellipse cx="20" cy="65" rx="5" ry="3" transform="rotate(-15 20 65)" fill={color} fillOpacity="0.2" strokeWidth="0.8"/>
          <circle cx="35" cy="28" r="2.5" fill={color} fillOpacity="0.3" strokeWidth="0"/>
          <circle cx="37" cy="48" r="2" fill={color} fillOpacity="0.25" strokeWidth="0"/>
        </g>
      </svg>
    );
  }

  if (variant === "branch-right") {
    return (
      <svg width={size} height={size * 1.2} viewBox="0 0 80 96" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ transform: "scaleX(-1)" }} aria-hidden>
        <g opacity={opacity} stroke={color} strokeLinecap="round" strokeLinejoin="round">
          <path d="M40 90 C40 70 38 50 35 30" strokeWidth="1.5"/>
          <path d="M35 30 C30 20 18 14 10 16" strokeWidth="1.2"/>
          <path d="M35 30 C40 22 52 18 58 22" strokeWidth="1.2"/>
          <path d="M37 50 C30 42 20 40 14 44" strokeWidth="1.2"/>
          <path d="M37 50 C44 44 54 44 58 50" strokeWidth="1.2"/>
          <path d="M38 68 C32 62 24 62 20 66" strokeWidth="1.2"/>
          <ellipse cx="10" cy="15" rx="7" ry="4" transform="rotate(-20 10 15)" fill={color} fillOpacity="0.25" strokeWidth="0.8"/>
          <ellipse cx="58" cy="21" rx="7" ry="4" transform="rotate(15 58 21)" fill={color} fillOpacity="0.25" strokeWidth="0.8"/>
          <ellipse cx="14" cy="43" rx="6" ry="3.5" transform="rotate(-30 14 43)" fill={color} fillOpacity="0.2" strokeWidth="0.8"/>
          <ellipse cx="58" cy="49" rx="6" ry="3.5" transform="rotate(25 58 49)" fill={color} fillOpacity="0.2" strokeWidth="0.8"/>
          <ellipse cx="20" cy="65" rx="5" ry="3" transform="rotate(-15 20 65)" fill={color} fillOpacity="0.2" strokeWidth="0.8"/>
          <circle cx="35" cy="28" r="2.5" fill={color} fillOpacity="0.3" strokeWidth="0"/>
          <circle cx="37" cy="48" r="2" fill={color} fillOpacity="0.25" strokeWidth="0"/>
        </g>
      </svg>
    );
  }

  if (variant === "sprig") {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
        <g opacity={opacity} stroke={color} strokeLinecap="round">
          <path d="M32 58 C32 44 32 30 32 16" strokeWidth="1.4"/>
          <path d="M32 40 C26 34 18 32 12 36" strokeWidth="1.1"/>
          <path d="M32 40 C38 34 46 32 52 36" strokeWidth="1.1"/>
          <path d="M32 26 C27 20 20 18 15 22" strokeWidth="1.1"/>
          <path d="M32 26 C37 20 44 18 49 22" strokeWidth="1.1"/>
          <ellipse cx="12" cy="35" rx="6" ry="3.5" transform="rotate(-20 12 35)" fill={color} fillOpacity="0.22" strokeWidth="0.7"/>
          <ellipse cx="52" cy="35" rx="6" ry="3.5" transform="rotate(20 52 35)" fill={color} fillOpacity="0.22" strokeWidth="0.7"/>
          <ellipse cx="15" cy="21" rx="5" ry="3" transform="rotate(-30 15 21)" fill={color} fillOpacity="0.2" strokeWidth="0.7"/>
          <ellipse cx="49" cy="21" rx="5" ry="3" transform="rotate(30 49 21)" fill={color} fillOpacity="0.2" strokeWidth="0.7"/>
          <path d="M32 16 C29 10 26 7 32 4 C38 7 35 10 32 16Z" fill={color} fillOpacity="0.28" strokeWidth="0.7"/>
        </g>
      </svg>
    );
  }

  if (variant === "divider") {
    return (
      <svg width={size * 3} height={24} viewBox="0 0 240 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
        <g opacity={opacity}>
          <line x1="0" y1="12" x2="92" y2="12" stroke={color} strokeWidth="0.8"/>
          <line x1="148" y1="12" x2="240" y2="12" stroke={color} strokeWidth="0.8"/>
          <path d="M110 4 C108 8 106 12 110 16 C114 20 118 12 116 8 C114 4 112 4 110 4Z" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="0.6"/>
          <path d="M120 6 C118 9 120 14 124 14 C128 14 130 9 128 6 C126 3 122 4 120 6Z" fill={color} fillOpacity="0.25" stroke={color} strokeWidth="0.6"/>
          <path d="M130 4 C128 8 130 16 134 12 C138 8 136 4 133 4 C131 4 130 4 130 4Z" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="0.6"/>
          <circle cx="96" cy="12" r="2" fill={color} fillOpacity="0.35"/>
          <circle cx="144" cy="12" r="2" fill={color} fillOpacity="0.35"/>
          <circle cx="120" cy="12" r="1.5" fill={color} fillOpacity="0.5"/>
        </g>
      </svg>
    );
  }

  if (variant === "corner-tl") {
    return (
      <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
        <g opacity={opacity} stroke={color} strokeLinecap="round">
          <path d="M8 72 C8 50 20 28 42 12" strokeWidth="1.4"/>
          <path d="M42 12 C36 8 28 8 22 12" strokeWidth="1"/>
          <path d="M42 12 C46 6 50 4 56 8" strokeWidth="1"/>
          <path d="M28 34 C22 30 14 30 10 34" strokeWidth="1"/>
          <path d="M28 34 C32 28 38 28 42 32" strokeWidth="1"/>
          <path d="M16 54 C12 50 8 50 6 54" strokeWidth="1"/>
          <path d="M16 54 C20 48 26 50 28 54" strokeWidth="1"/>
          <ellipse cx="22" cy="11" rx="7" ry="4" transform="rotate(-30 22 11)" fill={color} fillOpacity="0.22"/>
          <ellipse cx="56" cy="7" rx="6" ry="3.5" transform="rotate(20 56 7)" fill={color} fillOpacity="0.22"/>
          <ellipse cx="10" cy="33" rx="5.5" ry="3" transform="rotate(-15 10 33)" fill={color} fillOpacity="0.18"/>
          <ellipse cx="42" cy="31" rx="5" ry="3" transform="rotate(25 42 31)" fill={color} fillOpacity="0.18"/>
        </g>
      </svg>
    );
  }

  if (variant === "wreath-top") {
    return (
      <svg width={size * 2.5} height={size * 0.8} viewBox="0 0 200 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
        <g opacity={opacity} stroke={color} strokeLinecap="round">
          {/* left arch */}
          <path d="M20 60 C24 44 30 32 50 20" strokeWidth="1.3"/>
          <path d="M50 20 C44 16 36 16 30 20" strokeWidth="1"/>
          <path d="M50 20 C54 14 60 12 64 16" strokeWidth="1"/>
          <path d="M34 38 C28 34 22 36 20 40" strokeWidth="1"/>
          <path d="M34 38 C38 32 44 32 46 36" strokeWidth="1"/>
          {/* right arch mirror */}
          <path d="M180 60 C176 44 170 32 150 20" strokeWidth="1.3"/>
          <path d="M150 20 C156 16 164 16 170 20" strokeWidth="1"/>
          <path d="M150 20 C146 14 140 12 136 16" strokeWidth="1"/>
          <path d="M166 38 C172 34 178 36 180 40" strokeWidth="1"/>
          <path d="M166 38 C162 32 156 32 154 36" strokeWidth="1"/>
          {/* center flower */}
          <circle cx="100" cy="12" r="5" fill={color} fillOpacity="0.25" strokeWidth="0.8"/>
          <path d="M100 4 C98 7 96 10 100 12 C104 14 106 10 104 7 C102 4 100 4 100 4Z" fill={color} fillOpacity="0.25" strokeWidth="0.6"/>
          <path d="M92 12 C95 10 98 8 100 12 C102 16 98 18 95 16 C92 14 92 12 92 12Z" fill={color} fillOpacity="0.2" strokeWidth="0.6"/>
          <path d="M108 12 C105 10 102 8 100 12 C98 16 102 18 105 16 C108 14 108 12 108 12Z" fill={color} fillOpacity="0.2" strokeWidth="0.6"/>
          <path d="M100 20 C98 17 96 14 100 12 C104 10 106 14 104 17 C102 20 100 20 100 20Z" fill={color} fillOpacity="0.25" strokeWidth="0.6"/>
          <ellipse cx="30" cy="19" rx="6" ry="3.5" transform="rotate(-30 30 19)" fill={color} fillOpacity="0.2"/>
          <ellipse cx="64" cy="15" rx="5.5" ry="3" transform="rotate(20 64 15)" fill={color} fillOpacity="0.2"/>
          <ellipse cx="136" cy="15" rx="5.5" ry="3" transform="rotate(-20 136 15)" fill={color} fillOpacity="0.2"/>
          <ellipse cx="170" cy="19" rx="6" ry="3.5" transform="rotate(30 170 19)" fill={color} fillOpacity="0.2"/>
          {/* connecting tendrils */}
          <path d="M68 18 C80 12 90 10 100 8" strokeWidth="0.9"/>
          <path d="M132 18 C120 12 110 10 100 8" strokeWidth="0.9"/>
        </g>
      </svg>
    );
  }

  return null;
}
