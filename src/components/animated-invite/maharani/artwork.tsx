"use client";

export const INJECTED_CSS = `
@keyframes maharani-float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-12px) rotate(2deg); }
}
@keyframes maharani-drift {
  0% { transform: translateY(0) translateX(0) rotate(0deg); opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { transform: translateY(calc(100vh + 40px)) translateX(30px) rotate(45deg); opacity: 0; }
}
@keyframes maharani-shimmer {
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
}
@keyframes maharani-glow-pulse {
  0%, 100% { opacity: 0.5; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.05); }
}
@keyframes maharani-elephant-walk {
  0%, 100% { transform: translateX(0); }
  50% { transform: translateX(8px); }
}
@keyframes maharani-envelope-glow {
  0%, 100% { box-shadow: 0 0 20px rgba(180,150,10,0.08); }
  50% { box-shadow: 0 0 40px rgba(180,150,10,0.15); }
}
@keyframes maharani-bride-sway {
  0%, 100% { transform: rotate(0deg); }
  50% { transform: rotate(0.8deg); }
}
@keyframes maharani-groom-sway {
  0%, 100% { transform: rotate(0deg); }
  50% { transform: rotate(-0.6deg); }
}
@keyframes maharani-dupatta-flow {
  0%, 100% { d: path("M130 58 Q155 50 162 88 Q152 75 130 68"); }
  50% { d: path("M130 58 Q160 48 168 85 Q155 72 130 68"); }
}
@keyframes maharani-varmala-sway {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(2px); }
}
@keyframes maharani-sparkle {
  0%, 100% { opacity: 0; transform: scale(0.5); }
  50% { opacity: 1; transform: scale(1); }
}
.maharani-shimmer-text {
  background: linear-gradient(90deg, #9A7A1A 0%, #C8A830 30%, #9A7A1A 50%, #C8A830 70%, #9A7A1A 100%);
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: maharani-shimmer 12s linear infinite;
}
.maharani-shimmer-line {
  background: linear-gradient(90deg, transparent 0%, #9A7A1A 30%, #C8A830 50%, #9A7A1A 70%, transparent 100%);
  background-size: 200% 100%;
  animation: maharani-shimmer 10s ease-in-out infinite;
}
`;

const PETAL_CONFIGS = [
  { delay: 0, duration: 12, left: 8, size: 12, color: "#FF9BAA" },
  { delay: 2, duration: 15, left: 22, size: 10, color: "#FFB0A0" },
  { delay: 4, duration: 11, left: 45, size: 14, color: "#FFCCC0" },
  { delay: 1, duration: 14, left: 65, size: 11, color: "#FF9BAA" },
  { delay: 3, duration: 13, left: 80, size: 9, color: "#FFB347" },
  { delay: 5, duration: 16, left: 35, size: 10, color: "#E88090" },
  { delay: 7, duration: 12, left: 92, size: 12, color: "#FFCCC0" },
  { delay: 6, duration: 14, left: 55, size: 8, color: "#FF9BAA" },
];

export function FloatingPetals() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      {PETAL_CONFIGS.map((p, i) => (
        <div
          key={i}
          className="absolute -top-5"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 1.3,
            animation: `maharani-drift ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        >
          <svg viewBox="0 0 12 16" width={p.size} height={p.size * 1.3}>
            <path
              d="M6 0 Q10 4 10 10 Q8 14 6 16 Q4 14 2 10 Q2 4 6 0Z"
              fill={p.color}
              fillOpacity="0.5"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}

export function SparkleField() {
  const sparkles = [
    { l: 10, t: 15, d: 3, s: 0 },
    { l: 30, t: 25, d: 4, s: 1 },
    { l: 55, t: 10, d: 3.5, s: 0.5 },
    { l: 75, t: 20, d: 3, s: 1.5 },
    { l: 90, t: 30, d: 4.5, s: 2 },
    { l: 20, t: 70, d: 3, s: 0.8 },
    { l: 45, t: 80, d: 4, s: 1.2 },
    { l: 70, t: 75, d: 3.5, s: 0.3 },
    { l: 85, t: 60, d: 3, s: 1.8 },
    { l: 15, t: 50, d: 4, s: 2.5 },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 z-[5]">
      {sparkles.map((s, i) => (
        <div
          key={i}
          className="absolute h-1 w-1 rounded-full bg-[#D4AF37]"
          style={{
            left: `${s.l}%`,
            top: `${s.t}%`,
            animation: `maharani-sparkle ${s.d}s ease-in-out ${s.s}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

export function FloralArch({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 340"
      preserveAspectRatio="xMidYMid meet"
      className={className}
      fill="none"
    >
      <path
        d="M28 330 L28 130 Q28 38 200 18 Q372 38 372 130 L372 330"
        stroke="#D4AF37"
        strokeWidth="1.5"
        strokeOpacity="0.22"
      />
      <path
        d="M42 330 L42 135 Q42 52 200 32 Q358 52 358 135 L358 330"
        stroke="#D4AF37"
        strokeWidth="0.8"
        strokeOpacity="0.14"
      />
      <circle cx="200" cy="14" r="5" fill="#D4AF37" fillOpacity="0.18" />
      <path d="M196 16 L200 4 L204 16" fill="#D4AF37" fillOpacity="0.14" />

      <circle cx="200" cy="28" r="16" fill="#E88090" fillOpacity="0.35" />
      <circle cx="200" cy="28" r="10" fill="#FF9BAA" fillOpacity="0.25" />
      <circle cx="200" cy="28" r="5" fill="#FFCCC0" fillOpacity="0.20" />
      <circle cx="180" cy="36" r="12" fill="#FFB0A0" fillOpacity="0.30" />
      <circle cx="180" cy="36" r="7" fill="#FFC8B8" fillOpacity="0.20" />
      <circle cx="165" cy="44" r="10" fill="#FF8C6A" fillOpacity="0.25" />
      <circle cx="165" cy="44" r="5" fill="#FFCBA4" fillOpacity="0.18" />
      <circle cx="152" cy="52" r="7" fill="#E88090" fillOpacity="0.20" />
      <circle cx="220" cy="36" r="12" fill="#FF8C6A" fillOpacity="0.28" />
      <circle cx="220" cy="36" r="7" fill="#FFD0B0" fillOpacity="0.20" />
      <circle cx="235" cy="44" r="10" fill="#E88090" fillOpacity="0.25" />
      <circle cx="235" cy="44" r="5" fill="#FFCCC0" fillOpacity="0.18" />
      <circle cx="248" cy="52" r="7" fill="#FFB0A0" fillOpacity="0.20" />
      <circle cx="190" cy="20" r="4" fill="#FFF5EA" fillOpacity="0.30" />
      <circle cx="210" cy="20" r="3.5" fill="#FFF0E0" fillOpacity="0.28" />
      <circle cx="170" cy="30" r="3" fill="#FFF5EA" fillOpacity="0.22" />
      <circle cx="230" cy="30" r="3" fill="#FFF0E0" fillOpacity="0.22" />
      <path
        d="M142 56 Q132 48 145 42 Q148 50 142 56Z"
        fill="#5A8A50"
        fillOpacity="0.25"
      />
      <path
        d="M258 56 Q268 48 255 42 Q252 50 258 56Z"
        fill="#5A8A50"
        fillOpacity="0.25"
      />
      <path
        d="M168 26 Q158 20 170 16 Q172 24 168 26Z"
        fill="#6B9A5E"
        fillOpacity="0.18"
      />
      <path
        d="M232 26 Q242 20 230 16 Q228 24 232 26Z"
        fill="#6B9A5E"
        fillOpacity="0.18"
      />
      <path
        d="M148 40 Q138 34 150 30 Q152 38 148 40Z"
        fill="#5A8A50"
        fillOpacity="0.15"
      />
      <path
        d="M252 40 Q262 34 250 30 Q248 38 252 40Z"
        fill="#5A8A50"
        fillOpacity="0.15"
      />

      <circle cx="48" cy="90" r="12" fill="#E88090" fillOpacity="0.28" />
      <circle cx="48" cy="90" r="7" fill="#FF9BAA" fillOpacity="0.18" />
      <circle cx="38" cy="105" r="9" fill="#FFB0A0" fillOpacity="0.22" />
      <circle cx="55" cy="108" r="7" fill="#FFCCC0" fillOpacity="0.18" />
      <circle cx="32" cy="125" r="6" fill="#FF8C6A" fillOpacity="0.15" />
      <circle cx="42" cy="140" r="5" fill="#FFF5EA" fillOpacity="0.18" />
      <circle cx="35" cy="160" r="6" fill="#E88090" fillOpacity="0.12" />
      <circle cx="38" cy="180" r="4" fill="#FFCCC0" fillOpacity="0.10" />
      <circle cx="32" cy="200" r="5" fill="#FFB0A0" fillOpacity="0.08" />
      <path
        d="M62 85 Q72 78 68 95 Q60 90 62 85Z"
        fill="#5A8A50"
        fillOpacity="0.20"
      />
      <path
        d="M28 118 Q18 112 30 106 Q34 114 28 118Z"
        fill="#6B9A5E"
        fillOpacity="0.15"
      />
      <path
        d="M50 130 Q58 122 60 138 Q52 134 50 130Z"
        fill="#5A8A50"
        fillOpacity="0.12"
      />

      <circle cx="352" cy="90" r="12" fill="#FF8C6A" fillOpacity="0.28" />
      <circle cx="352" cy="90" r="7" fill="#FFD0B0" fillOpacity="0.18" />
      <circle cx="362" cy="105" r="9" fill="#E88090" fillOpacity="0.22" />
      <circle cx="345" cy="108" r="7" fill="#FFCCC0" fillOpacity="0.18" />
      <circle cx="368" cy="125" r="6" fill="#FFB0A0" fillOpacity="0.15" />
      <circle cx="358" cy="140" r="5" fill="#FFF5EA" fillOpacity="0.18" />
      <circle cx="365" cy="160" r="6" fill="#FF8C6A" fillOpacity="0.12" />
      <circle cx="362" cy="180" r="4" fill="#E88090" fillOpacity="0.10" />
      <circle cx="368" cy="200" r="5" fill="#FFCCC0" fillOpacity="0.08" />
      <path
        d="M338 85 Q328 78 332 95 Q340 90 338 85Z"
        fill="#5A8A50"
        fillOpacity="0.20"
      />
      <path
        d="M372 118 Q382 112 370 106 Q366 114 372 118Z"
        fill="#6B9A5E"
        fillOpacity="0.15"
      />

      <line
        x1="110"
        y1="48"
        x2="110"
        y2="78"
        stroke="#D4AF37"
        strokeWidth="0.6"
        strokeOpacity="0.25"
      />
      <path
        d="M96 82 Q96 75 110 75 Q124 75 124 82 L120 96 Q110 102 100 96Z"
        fill="#D4AF37"
        fillOpacity="0.10"
        stroke="#D4AF37"
        strokeWidth="0.4"
        strokeOpacity="0.18"
      />
      <line
        x1="102"
        y1="96"
        x2="102"
        y2="104"
        stroke="#D4AF37"
        strokeWidth="0.3"
        strokeOpacity="0.15"
      />
      <circle cx="102" cy="105" r="1.5" fill="#FFD700" fillOpacity="0.20" />
      <line
        x1="110"
        y1="100"
        x2="110"
        y2="108"
        stroke="#D4AF37"
        strokeWidth="0.3"
        strokeOpacity="0.15"
      />
      <circle cx="110" cy="109" r="1.5" fill="#FFD700" fillOpacity="0.20" />
      <line
        x1="118"
        y1="96"
        x2="118"
        y2="104"
        stroke="#D4AF37"
        strokeWidth="0.3"
        strokeOpacity="0.15"
      />
      <circle cx="118" cy="105" r="1.5" fill="#FFD700" fillOpacity="0.20" />
      <circle cx="110" cy="85" r="4" fill="#FFD700" fillOpacity="0.12" />
      <circle cx="110" cy="85" r="10" fill="#FFD700" fillOpacity="0.04" />

      <line
        x1="290"
        y1="48"
        x2="290"
        y2="78"
        stroke="#D4AF37"
        strokeWidth="0.6"
        strokeOpacity="0.25"
      />
      <path
        d="M276 82 Q276 75 290 75 Q304 75 304 82 L300 96 Q290 102 280 96Z"
        fill="#D4AF37"
        fillOpacity="0.10"
        stroke="#D4AF37"
        strokeWidth="0.4"
        strokeOpacity="0.18"
      />
      <line
        x1="282"
        y1="96"
        x2="282"
        y2="104"
        stroke="#D4AF37"
        strokeWidth="0.3"
        strokeOpacity="0.15"
      />
      <circle cx="282" cy="105" r="1.5" fill="#FFD700" fillOpacity="0.20" />
      <line
        x1="290"
        y1="100"
        x2="290"
        y2="108"
        stroke="#D4AF37"
        strokeWidth="0.3"
        strokeOpacity="0.15"
      />
      <circle cx="290" cy="109" r="1.5" fill="#FFD700" fillOpacity="0.20" />
      <line
        x1="298"
        y1="96"
        x2="298"
        y2="104"
        stroke="#D4AF37"
        strokeWidth="0.3"
        strokeOpacity="0.15"
      />
      <circle cx="298" cy="105" r="1.5" fill="#FFD700" fillOpacity="0.20" />
      <circle cx="290" cy="85" r="4" fill="#FFD700" fillOpacity="0.12" />
      <circle cx="290" cy="85" r="10" fill="#FFD700" fillOpacity="0.04" />

      <line
        x1="200"
        y1="42"
        x2="200"
        y2="60"
        stroke="#D4AF37"
        strokeWidth="0.5"
        strokeOpacity="0.20"
      />
      <path
        d="M190 64 Q190 58 200 58 Q210 58 210 64 L207 72 Q200 76 193 72Z"
        fill="#D4AF37"
        fillOpacity="0.08"
        stroke="#D4AF37"
        strokeWidth="0.3"
        strokeOpacity="0.14"
      />
      <circle cx="200" cy="66" r="2.5" fill="#FFD700" fillOpacity="0.15" />
      <circle cx="200" cy="66" r="8" fill="#FFD700" fillOpacity="0.03" />

      <path
        d="M70 58 Q72 70 70 82"
        stroke="#E88090"
        strokeWidth="0.4"
        strokeOpacity="0.18"
      />
      <circle cx="70" cy="68" r="2" fill="#FF9BAA" fillOpacity="0.18" />
      <circle cx="70" cy="78" r="2.5" fill="#FFCCC0" fillOpacity="0.15" />
      <circle cx="70" cy="85" r="2" fill="#FFF5EA" fillOpacity="0.12" />
      <path
        d="M85"
        y1="52"
        x2="85"
        y2="70"
        stroke="#FFB0A0"
        strokeWidth="0.3"
        strokeOpacity="0.12"
      />
      <path
        d="M330 58 Q328 70 330 82"
        stroke="#E88090"
        strokeWidth="0.4"
        strokeOpacity="0.18"
      />
      <circle cx="330" cy="68" r="2" fill="#FFB0A0" fillOpacity="0.18" />
      <circle cx="330" cy="78" r="2.5" fill="#FF9BAA" fillOpacity="0.15" />
      <circle cx="330" cy="85" r="2" fill="#FFF5EA" fillOpacity="0.12" />

      <circle cx="32" cy="280" r="8" fill="#E88090" fillOpacity="0.12" />
      <circle cx="40" cy="295" r="6" fill="#FFB0A0" fillOpacity="0.10" />
      <circle cx="25" cy="300" r="5" fill="#FFCCC0" fillOpacity="0.08" />
      <circle cx="368" cy="280" r="8" fill="#FFB0A0" fillOpacity="0.12" />
      <circle cx="360" cy="295" r="6" fill="#E88090" fillOpacity="0.10" />
      <circle cx="375" cy="300" r="5" fill="#FFCCC0" fillOpacity="0.08" />
    </svg>
  );
}

export function AnimatedCouple({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 260" className={className}>
      <defs>
        <radialGradient id="groomSkin" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#D4A878" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#B88858" stopOpacity="0.6" />
        </radialGradient>
        <radialGradient id="brideSkin" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#D4A878" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#C09060" stopOpacity="0.55" />
        </radialGradient>
        <linearGradient id="groomSherwani" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F8F0E0" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#E8D8C0" stopOpacity="0.70" />
        </linearGradient>
        <linearGradient id="brideLehenga" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C83838" stopOpacity="0.80" />
          <stop offset="50%" stopColor="#A82828" stopOpacity="0.70" />
          <stop offset="100%" stopColor="#882020" stopOpacity="0.60" />
        </linearGradient>
        <linearGradient id="turbanGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D44040" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#A02020" stopOpacity="0.75" />
        </linearGradient>
        <filter id="softShadow" x="-20%" y="-10%" width="140%" height="130%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
          <feOffset dy="4" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.08" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <ellipse
        cx="100"
        cy="256"
        rx="65"
        ry="3"
        fill="#8B6040"
        fillOpacity="0.05"
      />

      <g
        style={{
          animation: "maharani-groom-sway 5s ease-in-out infinite",
          transformOrigin: "70px 252px",
        }}
        filter="url(#softShadow)"
      >
        <path
          d="M48 252 L56 92 Q56 75 70 75 Q84 75 84 92 L92 252"
          fill="url(#groomSherwani)"
        />
        <path
          d="M56 92 Q70 85 84 92"
          fill="#F0E4D0"
          stroke="#D4AF37"
          strokeWidth="0.3"
          strokeOpacity="0.20"
        />
        <line
          x1="70"
          y1="92"
          x2="70"
          y2="210"
          stroke="#D4AF37"
          strokeWidth="0.5"
          strokeOpacity="0.12"
        />
        <circle cx="70" cy="110" r="1.8" fill="#D4AF37" fillOpacity="0.30" />
        <circle cx="70" cy="128" r="1.8" fill="#D4AF37" fillOpacity="0.25" />
        <circle cx="70" cy="146" r="1.8" fill="#D4AF37" fillOpacity="0.20" />
        <path
          d="M61 98 L79 98 L77 120 L63 120Z"
          fill="#D4AF37"
          fillOpacity="0.08"
        />
        <circle cx="70" cy="58" r="17" fill="url(#groomSkin)" />
        <path
          d="M53 52 Q70 28 87 52 Q89 62 70 66 Q51 62 53 52Z"
          fill="url(#turbanGrad)"
        />
        <path d="M57 48 Q70 34 83 48" fill="#D4AF37" fillOpacity="0.28" />
        <circle cx="70" cy="40" r="4" fill="#D4AF37" fillOpacity="0.55" />
        <circle cx="70" cy="40" r="2" fill="#FFF0C0" fillOpacity="0.45" />
        <path
          d="M85 44 Q93 30 91 46"
          stroke="#D4AF37"
          strokeWidth="0.8"
          strokeOpacity="0.35"
          fill="none"
        />
      </g>

      <g
        style={{
          animation: "maharani-bride-sway 5.5s ease-in-out 0.5s infinite",
          transformOrigin: "130px 252px",
        }}
        filter="url(#softShadow)"
      >
        <path
          d="M106 252 L116 90 Q116 75 130 75 Q144 75 144 90 L156 252 Q130 240 106 252Z"
          fill="url(#brideLehenga)"
        />
        <path
          d="M109 222 Q130 212 153 222"
          stroke="#D4AF37"
          strokeWidth="0.8"
          strokeOpacity="0.25"
          fill="none"
        />
        <path
          d="M111 232 Q130 222 151 232"
          stroke="#D4AF37"
          strokeWidth="0.6"
          strokeOpacity="0.20"
          fill="none"
        />
        <path
          d="M113 242 Q130 233 149 242"
          stroke="#D4AF37"
          strokeWidth="0.5"
          strokeOpacity="0.15"
          fill="none"
        />
        <path
          d="M122 82 L138 82 L136 95 L124 95Z"
          fill="#D4AF37"
          fillOpacity="0.12"
        />
        <circle cx="130" cy="58" r="17" fill="url(#brideSkin)" />
        <path
          d="M115 52 Q130 38 145 52 Q147 60 130 64 Q113 60 115 52Z"
          fill="#1A0808"
          fillOpacity="0.55"
        />
        <circle cx="130" cy="42" r="3" fill="#D4AF37" fillOpacity="0.55" />
        <circle cx="130" cy="42" r="1.5" fill="#FFF0C0" fillOpacity="0.40" />
        <line
          x1="130"
          y1="39"
          x2="130"
          y2="34"
          stroke="#D4AF37"
          strokeWidth="0.5"
          strokeOpacity="0.30"
        />
        <circle cx="113" cy="60" r="2.5" fill="#D4AF37" fillOpacity="0.35" />
        <circle cx="113" cy="65" r="1.5" fill="#D4AF37" fillOpacity="0.25" />
        <circle cx="147" cy="60" r="2.5" fill="#D4AF37" fillOpacity="0.35" />
        <circle cx="147" cy="65" r="1.5" fill="#D4AF37" fillOpacity="0.25" />
        <path
          d="M130 50 Q158 42 162 88 Q152 72 130 62"
          fill="#E88060"
          fillOpacity="0.22"
        />
        <path
          d="M130 50 Q152 40 160 80"
          stroke="#D4AF37"
          strokeWidth="0.4"
          strokeOpacity="0.12"
          fill="none"
        />
        <circle
          cx="112"
          cy="148"
          r="3.5"
          stroke="#D4AF37"
          strokeWidth="0.7"
          strokeOpacity="0.28"
          fill="none"
        />
        <circle
          cx="112"
          cy="154"
          r="3.5"
          stroke="#D4AF37"
          strokeWidth="0.6"
          strokeOpacity="0.22"
          fill="none"
        />
        <circle
          cx="112"
          cy="160"
          r="3.5"
          stroke="#A03030"
          strokeWidth="0.5"
          strokeOpacity="0.18"
          fill="none"
        />
      </g>

      <g
        style={{ animation: "maharani-varmala-sway 3.5s ease-in-out infinite" }}
      >
        <path
          d="M84 102 Q107 122 130 102"
          stroke="#D4A070"
          strokeOpacity="0.40"
          strokeWidth="1.8"
          fill="none"
        />
        <path
          d="M88 106 Q107 118 126 106"
          stroke="#D4AF37"
          strokeOpacity="0.20"
          strokeWidth="0.8"
          fill="none"
        />
        <circle cx="90" cy="108" r="3.5" fill="#D4A070" fillOpacity="0.40" />
        <circle cx="97" cy="114" r="4" fill="#C89060" fillOpacity="0.35" />
        <circle cx="107" cy="118" r="3.5" fill="#D4A070" fillOpacity="0.38" />
        <circle cx="117" cy="114" r="4" fill="#C89060" fillOpacity="0.35" />
        <circle cx="124" cy="108" r="3.5" fill="#D4A070" fillOpacity="0.40" />
      </g>
    </svg>
  );
}
