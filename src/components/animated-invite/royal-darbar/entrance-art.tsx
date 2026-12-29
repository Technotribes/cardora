import { Battlement, Dome, Jharokha, Pavilion, type StoneTone } from "./architecture";
import { openingPath, range, round } from "./geometry";

const STONE: StoneTone = {
  light: "#ecdcbd",
  mid: "#dcc497",
  shade: "#b6905c",
  dome: "#e6d1a8",
  trim: "#b58a45",
  glass: "#4a3527",
};

const DOORWAY = { centre: 800, top: 290, bottom: 820, halfWidth: 130, rise: 168, foils: 5 };

function Rosette({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={size} fill="#172d62" stroke="#d9b877" strokeWidth="1.6" />
      {range(8).map((index) => (
        <path
          key={index}
          d={`M0 0Q${round(size * 0.3)} ${round(-size * 0.42)} 0 ${round(-size * 0.8)}Q${round(-size * 0.3)} ${round(-size * 0.42)} 0 0Z`}
          transform={`rotate(${index * 45})`}
          fill={index % 2 ? "#d9b877" : "#e9dcc8"}
        />
      ))}
      <circle r={round(size * 0.18)} fill="#6d1f2a" />
    </g>
  );
}

function SpandrelVine() {
  return (
    <g fill="none" stroke="#d9b877" strokeWidth="2" strokeLinecap="round">
      <path d="M684 446C684 384 700 330 776 286" strokeOpacity="0.35" />
      <path d="M680 420C676 380 690 352 704 336M690 376c-14-6-14-24 0-26 12 0 14 16 4 18" />
      <path d="M704 336c2-20 22-34 44-40M722 312c-10-14 0-28 14-24 10 4 8 18-2 18M748 296c12-4 20-10 28-16" />
      <g fill="#d9b877" stroke="none">
        <path d="M681 404c-10-3-12-12-10-20 9 3 13 11 10 20ZM694 350c9 1 15-4 18-12-9-2-16 3-18 12ZM712 322c-2-10-10-14-18-13 1 9 8 15 18 13ZM742 299c6 7 14 8 21 4-5-8-14-9-21-4Z" />
      </g>
    </g>
  );
}

function SideWing() {
  return (
    <g>
      <Pavilion x={150} y={262} width={104} tone={STONE} />
      <Pavilion x={430} y={262} width={104} tone={STONE} />
      <Dome x={290} y={262} halfWidth={62} height={98} tone={STONE} />
      <Battlement from={-20} to={600} y={290} height={34} step={31} tone={STONE} />
      <rect x="-20" y="298" width="620" height="524" fill="url(#darbar-wall)" />
      <rect x="-20" y="312" width="620" height="26" fill="url(#darbar-frieze)" />
      {[70, 290, 510].map((x) => (
        <Jharokha key={x} x={x} y={414} width={116} tone={STONE} />
      ))}
      <rect x="-20" y="590" width="620" height="9" fill="#b58a45" />
      <rect x="-20" y="599" width="620" height="4" fill="#b6905c" />
      {[70, 180, 290, 400, 510].map((x, index) => (
        <g key={x}>
          <rect x={x - 46} y="618" width="92" height="188" fill="#ecdcbd" stroke="#b58a45" strokeWidth="1.6" />
          <path
            d={openingPath({ centre: x, top: 634, bottom: 806, halfWidth: 34, rise: 50, foils: 4 })}
            fill={index % 2 ? "#6d1f2a" : "#1d3f6b"}
            stroke="#b58a45"
            strokeWidth="2"
          />
          <path
            d={openingPath({ centre: x, top: 646, bottom: 800, halfWidth: 26, rise: 40 })}
            fill="url(#darbar-jaali)"
          />
        </g>
      ))}
    </g>
  );
}

function Pilaster({ x }: { x: number }) {
  return (
    <g>
      <rect x={x} y="116" width="22" height="706" fill="#e4cfa5" />
      <rect x={x + 3} y="116" width="4" height="706" fill="#f3e6cb" />
      <rect x={x + 17} y="116" width="5" height="706" fill="#c5a26b" />
      {[232, 430, 628, 792].map((y) => (
        <g key={y}>
          <rect x={x - 4} y={y} width="30" height="7" fill="#b58a45" />
          <rect x={x - 2} y={y + 9} width="26" height="12" fill="#1d3f6b" />
          <rect x={x - 4} y={y + 23} width="30" height="5" fill="#b58a45" />
        </g>
      ))}
    </g>
  );
}

function EntranceDefs() {
  return (
    <defs>
      <linearGradient id="darbar-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f3dcc0" />
        <stop offset="1" stopColor="#f7ecd9" />
      </linearGradient>
      <linearGradient id="darbar-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#e3cda2" />
        <stop offset="1" stopColor="#d3b684" />
      </linearGradient>
      <linearGradient id="darbar-gate" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ecdab6" />
        <stop offset="1" stopColor="#dcc296" />
      </linearGradient>
      <pattern id="darbar-jaali" width="18" height="18" patternUnits="userSpaceOnUse">
        <path
          d="M9 0L12 6L18 9L12 12L9 18L6 12L0 9L6 6ZM0 0L6 6M18 0L12 6M0 18L6 12M18 18L12 12"
          fill="none"
          stroke="#d9b877"
          strokeWidth="1.4"
        />
      </pattern>
      <pattern id="darbar-frieze" width="26" height="26" patternUnits="userSpaceOnUse">
        <rect width="26" height="26" fill="#1d3f6b" />
        <path d="M0 1H26M0 25H26" stroke="#d9b877" strokeWidth="2" />
        <path d="M13 5Q19 13 13 21Q7 13 13 5Z" fill="#d9b877" />
        <path d="M0 13Q4 8 7 13Q4 18 0 13ZM26 13Q22 8 19 13Q22 18 26 13Z" fill="#e9dcc8" />
      </pattern>
      <pattern id="darbar-border" width="24" height="34" patternUnits="userSpaceOnUse">
        <rect width="24" height="34" fill="#172d62" />
        <path d="M12 3Q20 11 12 19Q4 11 12 3Z" fill="#d9b877" />
        <path d="M12 7Q16 11 12 15Q8 11 12 7Z" fill="#6d1f2a" />
        <path d="M12 19V34M12 26Q5 25 4 20M12 26Q19 25 20 20" fill="none" stroke="#d9b877" strokeWidth="1.4" />
      </pattern>
    </defs>
  );
}

export function EntranceWall({ className }: { className?: string }) {
  const opening = openingPath(DOORWAY);
  return (
    <svg className={className} viewBox="0 0 1600 900" aria-hidden="true" focusable="false">
      <EntranceDefs />
      <mask id="darbar-doorway" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="900">
        <rect width="1600" height="900" fill="#fff" />
        <path d={opening} fill="#000" />
      </mask>
      <g mask="url(#darbar-doorway)">
        <rect width="1600" height="900" fill="url(#darbar-sky)" />
        <circle cx="800" cy="70" r="150" fill="#f8e3bd" />
        <SideWing />
        <g transform="translate(1600 0) scale(-1 1)">
          <SideWing />
        </g>
        <Dome x={800} y={74} halfWidth={56} height={72} tone={STONE} />
        <Pavilion x={672} y={76} width={62} tone={STONE} />
        <Pavilion x={928} y={76} width={62} tone={STONE} />
        <rect x="586" y="100" width="428" height="722" fill="url(#darbar-gate)" />
        <Battlement from={582} to={1018} y={100} height={30} step={27.25} tone={STONE} />
        <Pilaster x={596} />
        <Pilaster x={982} />
        {range(7).map((index) => {
          const centre = 650 + index * 50;
          return (
            <g key={centre}>
              <path
                d={openingPath({ centre, top: 126, bottom: 200, halfWidth: 19, rise: 26, foils: 3 })}
                fill={index % 2 ? "#6d1f2a" : "#1d3f6b"}
                stroke="#b58a45"
                strokeWidth="2"
              />
              <path d={openingPath({ centre, top: 136, bottom: 196, halfWidth: 13, rise: 18 })} fill="url(#darbar-jaali)" />
            </g>
          );
        })}
        <path d="M612 226L626 206H974L988 226Z" fill="#b6905c" />
        <rect x="612" y="226" width="376" height="6" fill="#8f6b3d" />
        <path d={range(18).map((index) => `M${626 + index * 20.5} 232v9`).join("")} stroke="#8f6b3d" strokeWidth="7" />
        <path d="M624 246H976V822H948V274H652V822H624Z" fill="url(#darbar-border)" />
        <path d="M624 246H976V822M624 246V822M652 822V274H948V822" fill="none" stroke="#d9b877" strokeWidth="2.4" />
        <rect x="654" y="276" width="292" height="546" fill="#6d1f2a" />
        <SpandrelVine />
        <g transform="translate(1600 0) scale(-1 1)">
          <SpandrelVine />
        </g>
        <Rosette x={680} y={302} size={16} />
        <Rosette x={920} y={302} size={16} />
        <path d={opening} fill="none" stroke="#e9cf98" strokeWidth="15" />
        <path d={opening} fill="none" stroke="#8f6b3d" strokeWidth="5" />
        <rect x="0" y="820" width="1600" height="80" fill="#c5a26b" />
        <path d="M0 820H1600M0 846H1600M0 874H1600" stroke="#ecdab6" strokeWidth="5" />
        <path d="M0 825H1600M0 851H1600M0 879H1600" stroke="#8f6b3d" strokeOpacity="0.55" strokeWidth="3" />
        <path d="M712 820H888L930 900H670Z" fill="#6d1f2a" />
        <path d="M722 820L684 900M878 820L916 900" stroke="#d9b877" strokeWidth="3" />
      </g>
    </svg>
  );
}

export function DoorLeaf({ className }: { className?: string }) {
  const panels = [186, 292, 398];
  return (
    <svg className={className} viewBox="0 0 130 530" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="darbar-wood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3c2016" />
          <stop offset="0.5" stopColor="#5b3222" />
          <stop offset="1" stopColor="#4a281b" />
        </linearGradient>
        <pattern id="darbar-lattice" width="20" height="20" patternUnits="userSpaceOnUse">
          <rect width="20" height="20" fill="#1f4a57" />
          <path
            d="M10 1L13 7L19 10L13 13L10 19L7 13L1 10L7 7ZM0 0L7 7M20 0L13 7M0 20L7 13M20 20L13 13"
            fill="none"
            stroke="#c99f58"
            strokeWidth="1.5"
          />
        </pattern>
      </defs>
      <rect width="130" height="530" fill="url(#darbar-wood)" />
      <path d="M32 0V530M65 0V530M98 0V530" stroke="#2a150e" strokeOpacity="0.55" strokeWidth="1.5" />
      <path d="M20 172V126C20 78 58 42 112 26V172Z" fill="url(#darbar-lattice)" stroke="#c99f58" strokeWidth="3" />
      {panels.map((y) => (
        <g key={y}>
          <rect x="18" y={y} width="94" height="88" fill="#3a1f15" stroke="#c99f58" strokeWidth="2.4" />
          <rect x="24" y={y + 6} width="82" height="76" fill="none" stroke="#7d5232" strokeWidth="2" />
          <path
            d={`M65 ${y + 12}C78 ${y + 24} 96 ${y + 30} 98 ${y + 44}C96 ${y + 58} 78 ${y + 64} 65 ${y + 76}C52 ${y + 64} 34 ${y + 58} 32 ${y + 44}C34 ${y + 30} 52 ${y + 24} 65 ${y + 12}Z`}
            fill="#6d1f2a"
            stroke="#c99f58"
            strokeWidth="1.8"
          />
          {range(4).map((index) => (
            <path
              key={index}
              d={`M65 ${y + 44}Q72 ${y + 33} 65 ${y + 22}Q58 ${y + 33} 65 ${y + 44}Z`}
              transform={`rotate(${index * 90} 65 ${y + 44})`}
              fill="#d9b877"
            />
          ))}
        </g>
      ))}
      {[176, 282, 388, 496].map((y) => (
        <g key={y}>
          <rect y={y - 2} width="130" height="9" fill="#a77c3c" />
          {range(8).map((index) => (
            <circle key={index} cx={9 + index * 16} cy={y + 2.5} r="3" fill="#ecd29b" />
          ))}
        </g>
      ))}
      <rect y="506" width="130" height="24" fill="#2f1810" />
      <rect x="124" width="6" height="530" fill="#a77c3c" />
      <circle cx="112" cy="332" r="6" fill="#ecd29b" />
      <circle cx="112" cy="346" r="11" fill="none" stroke="#ecd29b" strokeWidth="3" />
    </svg>
  );
}
