import { openingPath, range, round } from "./geometry";
import { ArchedWindow, Cypress, Dome, Jharokha, Palm, Pavilion, type StoneTone } from "./architecture";

export function LotusDivider({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 260 34" aria-hidden="true" focusable="false">
      <g fill="none" stroke="#b58a45" strokeWidth="1.4" strokeLinecap="round">
        <path d="M6 20H92M168 20H254M92 20q8-10 14 0M168 20q-8-10-14 0" />
      </g>
      <g fill="#b58a45">
        <path d="M6 20l6-4 6 4-6 4ZM254 20l-6-4-6 4 6 4Z" />
        <path d="M130 2Q141 15 130 28Q119 15 130 2Z" fill="#6d1f2a" />
        <path d="M126 28Q110 26 111 10Q124 14 126 28ZM134 28Q150 26 149 10Q136 14 134 28Z" />
        <path d="M121 29Q104 31 99 19Q114 17 121 29ZM139 29Q156 31 161 19Q146 17 139 29Z" fill="#172d62" />
      </g>
    </svg>
  );
}

export function PlaqueCap({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 62" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M0 62V40Q20 40 24 26Q46 30 58 16Q82 18 100 1Q118 18 142 16Q154 30 176 26Q180 40 200 40V62Z" fill="#6d1f2a" />
      <path d="M7 62V46Q26 45 30 33Q50 36 61 23Q84 24 100 10Q116 24 139 23Q150 36 170 33Q174 45 193 46V62" fill="none" stroke="#cfa65f" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function FrameCorner({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 72 72" aria-hidden="true" focusable="false">
      <path d="M0 0H72Q62 14 46 14Q46 30 30 30Q30 46 14 46Q14 62 0 72Z" fill="#172d62" />
      <path d="M66 4Q58 10 42 10Q42 26 26 26Q26 42 10 42Q10 58 4 66" fill="none" stroke="#d9b877" strokeWidth="1.6" />
      <path d="M8 8Q24 8 26 22Q12 24 8 8Z" fill="#d9b877" />
      <circle cx="34" cy="9" r="2.4" fill="#e9dcc8" />
      <circle cx="9" cy="34" r="2.4" fill="#e9dcc8" />
    </svg>
  );
}

export function StandingLamp({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 90 240" aria-hidden="true" focusable="false">
      <g fill="#b58a45">
        <path d="M45 34Q55 48 45 62Q35 48 45 34Z" />
        <rect x="42" y="58" width="6" height="150" />
        <path d="M14 82H76Q70 100 45 100Q20 100 14 82ZM22 132H68Q63 146 45 146Q27 146 22 132Z" />
        <circle cx="45" cy="116" r="7" />
        <circle cx="45" cy="164" r="8" />
        <path d="M20 228Q24 206 45 204Q66 206 70 228ZM12 228H78V236H12Z" />
      </g>
      <g fill="#8f6b3d">
        <path d="M14 82H76V86H14ZM22 132H68V136H22Z" />
      </g>
      {[
        [16, 80],
        [30, 80],
        [60, 80],
        [74, 80],
        [24, 130],
        [66, 130],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <path d={`M${x} ${y}q7-9 0-21q-7 12 0 21Z`} fill="#e0913b" />
          <path d={`M${x} ${y! - 2}q3-5 0-11q-3 6 0 11Z`} fill="#fbe3b2" />
        </g>
      ))}
    </svg>
  );
}

export function Tassel({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 74" aria-hidden="true" focusable="false">
      <path d="M12 0V18" stroke="#b58a45" strokeWidth="2.4" />
      <circle cx="12" cy="21" r="6" fill="#cfa65f" />
      <path d="M6 28H18L21 70H3Z" fill="#b58a45" />
      <path d="M8 32L6 70M12 32V70M16 32L18 70" stroke="#6d1f2a" strokeOpacity="0.6" />
      <rect x="5" y="27" width="14" height="5" fill="#172d62" />
    </svg>
  );
}

export function InitialsSeal({ initials, className }: { initials: [string, string]; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 160" aria-hidden="true" focusable="false">
      {range(16).map((index) => (
        <path
          key={index}
          d="M80 80L68 14Q80 -4 92 14Z"
          transform={`rotate(${index * 22.5} 80 80)`}
          fill={index % 2 ? "#a77c3c" : "#cfa65f"}
        />
      ))}
      <circle cx="80" cy="80" r="60" fill="#6d1f2a" stroke="#ecd29b" strokeWidth="3" />
      <circle cx="80" cy="80" r="52" fill="none" stroke="#cfa65f" strokeDasharray="1 6" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M80 34Q86 41 80 48Q74 41 80 34ZM80 112Q86 119 80 126Q74 119 80 112Z" fill="#ecd29b" />
      <path d="M80 56V104" stroke="#cfa65f" strokeWidth="1.4" />
      <g fill="#f7ecd9" fontFamily="var(--font-playfair), Georgia, serif" fontSize="34" textAnchor="middle">
        <text x="58" y="92">{initials[0]}</text>
        <text x="102" y="92">{initials[1]}</text>
      </g>
    </svg>
  );
}

export function VenueMap({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 420 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="420" height="340" fill="#efe2c8" />
      <path d="M-10 262Q70 226 130 262T268 270T430 232V350H-10Z" fill="#a9bfc8" />
      <path d="M-10 274Q70 240 130 274T268 282T430 246" fill="none" stroke="#f7f0e5" strokeWidth="2" />
      <g fill="#c9cda2">
        <path d="M24 24H112V92H24ZM318 40H404V120H318Z" />
      </g>
      <g fill="none" stroke="#fbf6ec" strokeWidth="13">
        <path d="M-10 128H430M140 -10V244M290 -10V262M-10 196Q90 176 140 190T300 196T430 172M210 128V-10" />
      </g>
      <g fill="none" stroke="#c9ad7c" strokeWidth="1.2" strokeDasharray="6 5">
        <path d="M-10 128H430M140 -10V244M290 -10V262" />
      </g>
      <g fill="#dcc296">
        <path d="M154 20H196V64H154ZM154 76H196V114H154ZM226 20H276V52H226ZM304 140H344V170H304ZM30 142H72V172H30ZM86 142H124V170H86ZM354 140H396V164H354Z" />
      </g>
      <Cypress x={46} y={84} height={44} colour="#5d7263" />
      <Cypress x={70} y={74} height={36} colour="#5d7263" />
      <Cypress x={92} y={86} height={46} colour="#5d7263" />
      <Cypress x={344} y={108} height={48} colour="#5d7263" />
      <Cypress x={376} y={100} height={40} colour="#5d7263" />
      <path d="M0 196Q90 176 140 190Q180 200 212 174" fill="none" stroke="#6d1f2a" strokeWidth="3.4" strokeDasharray="1 8" strokeLinecap="round" />
      <g transform="translate(214 172)">
        <ellipse rx="22" ry="6" fill="#3b2b25" fillOpacity="0.2" />
        <path d="M0 0C-10 -20 -30 -34 -30 -58A30 30 0 0 1 30 -58C30 -34 10 -20 0 0Z" fill="#6d1f2a" stroke="#cfa65f" strokeWidth="2.4" />
        <path d="M-15-44V-58Q-15-68 0-76Q15-68 15-58V-44Z" fill="#f1dfbd" />
        <path d="M-6-44V-54Q-6-60 0-63Q6-60 6-54V-44Z" fill="#172d62" />
      </g>
      <g transform="translate(374 292)" fill="none" stroke="#3b2b25" strokeWidth="1.3">
        <circle r="24" fill="#f7f0e5" />
        <path d="M0-19L5 0L0 19L-5 0Z" fill="#6d1f2a" stroke="none" />
        <path d="M-19 0L0-5L19 0L0 5Z" fill="#b58a45" stroke="none" />
      </g>
    </svg>
  );
}

export type MiniatureScene = "courtyard" | "balcony" | "garden";

const MINIATURES: Record<MiniatureScene, { sky: string; ground: string; sun: string; tone: StoneTone }> = {
  courtyard: {
    sky: "#f0c08f",
    ground: "#b65d3c",
    sun: "#fbe3b2",
    tone: { light: "#f6e6c6", mid: "#e3c794", shade: "#b18a58", dome: "#f0dcb4", trim: "#b58a45", glass: "#6d1f2a" },
  },
  balcony: {
    sky: "#2b4a7c",
    ground: "#1f3a5f",
    sun: "#f7ecd0",
    tone: { light: "#e9d3b0", mid: "#cfae82", shade: "#8d6a4a", dome: "#dcc09a", trim: "#d9b877", glass: "#f4c87a" },
  },
  garden: {
    sky: "#efe0c4",
    ground: "#7d8f63",
    sun: "#e8a078",
    tone: { light: "#dca688", mid: "#c78364", shade: "#8f4a38", dome: "#d3937a", trim: "#e3c07c", glass: "#172d62" },
  },
};

export function Miniature({ scene, className }: { scene: MiniatureScene; className?: string }) {
  const { sky, ground, sun, tone } = MINIATURES[scene];
  return (
    <svg className={className} viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="300" height="400" fill={sky} />
      <circle cx={scene === "balcony" ? 222 : 150} cy={scene === "balcony" ? 78 : 118} r={scene === "balcony" ? 24 : 62} fill={sun} />
      {scene === "balcony" && (
        <g fill="#f7ecd0">
          {range(14).map((index) => (
            <circle key={index} cx={18 + ((index * 67) % 268)} cy={22 + ((index * 43) % 118)} r={index % 3 === 0 ? 2 : 1.2} />
          ))}
        </g>
      )}
      <rect y="300" width="300" height="100" fill={ground} />
      {scene === "courtyard" && (
        <g>
          <Cypress x={36} y={318} height={150} colour="#4d6a56" />
          <Cypress x={264} y={318} height={150} colour="#4d6a56" />
          <Pavilion x={84} y={178} width={42} tone={tone} />
          <Pavilion x={216} y={178} width={42} tone={tone} />
          <Dome x={150} y={176} halfWidth={42} height={66} tone={tone} />
          <rect x="60" y="176" width="180" height="130" fill={tone.light} />
          <rect x="60" y="176" width="180" height="7" fill={tone.trim} />
          <ArchedWindow x={88} y={212} width={28} height={94} tone={tone} foils={3} />
          <ArchedWindow x={212} y={212} width={28} height={94} tone={tone} foils={3} />
          <path d={openingPath({ centre: 150, top: 200, bottom: 306, halfWidth: 34, rise: 48, foils: 4 })} fill={tone.glass} stroke={tone.trim} strokeWidth="3" />
          <path d="M128 306H172L206 400H94Z" fill="#8fb0b8" stroke={tone.light} strokeWidth="4" />
          <path d="M136 326h22M130 346h34M124 368h26M150 386h34" stroke="#f7f0e5" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {scene === "balcony" && (
        <g>
          <path d="M0 400V214H46V196H92V214H300V400Z" fill="#17305a" />
          <path d="M46 198q23-40 46 0ZM206 214q20-34 40 0Z" fill="#17305a" />
          <rect x="70" y="176" width="160" height="224" fill={tone.mid} />
          <Jharokha x={150} y={212} width={118} tone={tone} />
        </g>
      )}
      {scene === "garden" && (
        <g>
          <Palm x={52} y={332} height={190} colour="#4d6a56" />
          <Palm x={252} y={332} height={168} colour="#4d6a56" />
          <Pavilion x={150} y={322} width={150} tone={tone} />
          <rect x="66" y="320" width="168" height="12" fill={tone.shade} />
          {range(9).map((index) => {
            const x = 18 + index * 33;
            const y = 352 + ((index * 13) % 24);
            return (
              <g key={index}>
                <path d={`M${x} ${y}v40`} stroke="#4d6a56" strokeWidth="2" />
                {range(5).map((petal) => (
                  <ellipse
                    key={petal}
                    cx={x}
                    cy={round(y - 6)}
                    rx="3.6"
                    ry="6.4"
                    transform={`rotate(${petal * 72} ${x} ${y})`}
                    fill={index % 2 ? "#6d1f2a" : "#f0c46c"}
                  />
                ))}
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
}
