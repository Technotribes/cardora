import {
  ArchedWindow,
  Battlement,
  Cypress,
  Dome,
  Jharokha,
  Palm,
  Pavilion,
  type StoneTone,
} from "./architecture";
import { openingPath, range, round } from "./geometry";

const DUSK: StoneTone = {
  light: "#f0c79c",
  mid: "#dda074",
  shade: "#a85f45",
  dome: "#e9b184",
  trim: "#b98238",
  glass: "#7a3a36",
};

const LIT: StoneTone = { ...DUSK, glass: "#fbdf9a" };

const DAY: StoneTone = {
  light: "#f1dfbd",
  mid: "#dfc492",
  shade: "#b18a58",
  dome: "#ecd7ae",
  trim: "#b58a45",
  glass: "#23406f",
};

const DAY_WINE: StoneTone = { ...DAY, glass: "#6d1f2a" };

function DistantFort() {
  return (
    <g fill="#c79aa0" fillOpacity="0.62">
      <path d="M-20 640V500H60V470H120V500H210V452H300V500H420V480H520V640ZM1080 640V480H1180V500H1300V452H1390V500H1480V470H1540V500H1620V640Z" />
      <path d="M210 456q45-74 90 0ZM60 474q30-50 60 0ZM1300 456q45-74 90 0ZM1480 474q30-50 60 0ZM440 484q30-44 60 0ZM1100 484q30-44 60 0Z" />
    </g>
  );
}

function PalaceWing() {
  return (
    <g>
      <Pavilion x={452} y={422} width={74} tone={LIT} />
      <Pavilion x={560} y={422} width={74} tone={LIT} />
      <Battlement from={400} to={620} y={440} height={22} step={20} tone={DUSK} />
      <rect x="400" y="445" width="220" height="245" fill="url(#darbar-dusk-wall)" />
      <rect x="400" y="552" width="220" height="5" fill="#b98238" />
      {[437, 510, 583].map((x) => (
        <g key={x}>
          <ArchedWindow x={x} y={474} width={38} height={66} tone={LIT} />
          <ArchedWindow x={x} y={584} width={46} height={106} tone={x === 510 ? LIT : DUSK} foils={4} />
        </g>
      ))}
      <Pavilion x={344} y={378} width={92} tone={LIT} />
      <rect x="306" y="378" width="76" height="312" fill="#dda074" />
      <rect x="306" y="378" width="14" height="312" fill="#f0c79c" />
      <rect x="298" y="376" width="92" height="9" fill="#b98238" />
      <ArchedWindow x={344} y={420} width={30} height={56} tone={LIT} />
      <ArchedWindow x={344} y={516} width={30} height={56} tone={DUSK} />
      <rect x="306" y="596" width="76" height="6" fill="#b98238" />
    </g>
  );
}

function GardenWall() {
  return (
    <g>
      <Battlement from={-1000} to={306} y={596} height={18} step={20} tone={DUSK} />
      <rect x="-1000" y="600" width="1306" height="90" fill="#dda074" />
      {range(18).map((index) => (
        <path
          key={index}
          d={openingPath({ centre: -962 + index * 72, top: 616, bottom: 690, halfWidth: 22, rise: 30 })}
          fill={index % 3 === 0 ? "#fbdf9a" : "#a85f45"}
        />
      ))}
      <Pavilion x={-60} y={580} width={84} tone={LIT} />
      <Pavilion x={-420} y={580} width={84} tone={LIT} />
    </g>
  );
}

export function SunsetPalace({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1600 900"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="darbar-dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7f0e5" stopOpacity="0" />
          <stop offset="0.2" stopColor="#f3dcc6" />
          <stop offset="0.46" stopColor="#eeb48c" />
          <stop offset="0.72" stopColor="#f6cf90" />
        </linearGradient>
        <linearGradient id="darbar-dusk-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ecbd90" />
          <stop offset="1" stopColor="#d2906a" />
        </linearGradient>
        <linearGradient id="darbar-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4c78f" />
          <stop offset="1" stopColor="#5c7fa0" />
        </linearGradient>
      </defs>
      <rect x="-1600" width="4800" height="900" fill="url(#darbar-dusk)" />
      <circle cx="800" cy="330" r="214" fill="#fbe3b2" fillOpacity="0.45" />
      <circle cx="800" cy="330" r="158" fill="#fcecc4" fillOpacity="0.75" />
      <g fill="#fbeedd" fillOpacity="0.7">
        <path d="M120 330q70-22 130-6q50-24 104 2q56-6 84 10q-160 14-318-6ZM1130 270q60-20 118-4q60-20 116 6q40 0 70 12q-150 12-304-14Z" />
      </g>
      <DistantFort />
      <g transform="translate(-1600 0)">
        <DistantFort />
      </g>
      <g transform="translate(1600 0)">
        <DistantFort />
      </g>
      <GardenWall />
      <g transform="translate(1600 0) scale(-1 1)">
        <GardenWall />
      </g>
      <PalaceWing />
      <g transform="translate(1600 0) scale(-1 1)">
        <PalaceWing />
      </g>
      <Dome x={800} y={300} halfWidth={84} height={134} tone={DUSK} />
      <rect x="722" y="296" width="156" height="50" fill="#e4ac7f" />
      {range(5).map((index) => (
        <path
          key={index}
          d={openingPath({ centre: 744 + index * 28, top: 306, bottom: 344, halfWidth: 8, rise: 11 })}
          fill="#fbdf9a"
        />
      ))}
      <Pavilion x={660} y={344} width={70} tone={LIT} />
      <Pavilion x={940} y={344} width={70} tone={LIT} />
      <Battlement from={612} to={988} y={364} height={24} step={21} tone={DUSK} />
      <rect x="612" y="370" width="376" height="320" fill="#efc498" />
      <rect x="612" y="370" width="22" height="320" fill="#dda074" />
      <rect x="966" y="370" width="22" height="320" fill="#dda074" />
      <Jharokha x={682} y={420} width={62} tone={LIT} />
      <Jharokha x={918} y={420} width={62} tone={LIT} />
      <ArchedWindow x={682} y={584} width={44} height={106} tone={LIT} foils={4} />
      <ArchedWindow x={918} y={584} width={44} height={106} tone={LIT} foils={4} />
      <rect x="726" y="392" width="148" height="298" fill="#172d62" stroke="#b98238" strokeWidth="4" />
      <path
        d={openingPath({ centre: 800, top: 416, bottom: 690, halfWidth: 58, rise: 86, foils: 5 })}
        fill="#fbdf9a"
        stroke="#f0c79c"
        strokeWidth="7"
      />
      <path
        d={openingPath({ centre: 800, top: 470, bottom: 690, halfWidth: 34, rise: 50 })}
        fill="#e8a078"
      />
      <path d="M-1600 688H3200V900H-1600Z" fill="#5d7263" />
      <path d="M260 688H1340L1380 712H220Z" fill="#e2b185" />
      <path d="M220 712H1380V720H220Z" fill="#a85f45" />
      <path d="M716 720H884L1010 900H590Z" fill="url(#darbar-water)" />
      <path d="M716 720L590 900M884 720L1010 900" stroke="#f0d3a6" strokeWidth="9" />
      <g stroke="#fbeedd" strokeOpacity="0.75" strokeWidth="3" strokeLinecap="round">
        <path d="M752 748h60M790 776h72M716 804h54M812 830h88M690 858h70M770 882h96" />
      </g>
      {[
        [560, 772, 176],
        [470, 800, 210],
        [350, 840, 262],
        [210, 880, 310],
      ].map(([x, y, height]) => (
        <g key={x}>
          <Cypress x={x!} y={y!} height={height!} colour="#2f4f4c" />
          <Cypress x={1600 - x!} y={y!} height={height!} colour="#2f4f4c" />
        </g>
      ))}
      {[90, -210, -560].map((x, index) => (
        <g key={x}>
          <Palm x={x} y={900 - index * 30} height={420 - index * 60} colour="#27433f" />
          <Palm x={1600 - x} y={900 - index * 30} height={420 - index * 60} colour="#27433f" />
        </g>
      ))}
      <g fill="#36574f">
        <path d="M0 900H-1600V850q90-26 190 0t190 0t190 0t190 0t190 0t190 0t190 0t230 0V850ZM1600 900H3200V850q-90-26-190 0t-190 0t-190 0t-190 0t-190 0t-190 0t-190 0t-230 0V850Z" />
        <path d="M0 900V842q50-34 96 2q40-30 86 4q52-28 96 8q50-22 92 14q56-14 96 30ZM1600 900V842q-50-34-96 2q-40-30-86 4q-52-28-96 8q-50-22-92 14q-56-14-96 30Z" />
      </g>
      <g fill="none" stroke="#7a4a4a" strokeWidth="3" strokeLinecap="round">
        <path d="M604 214q9-10 17 0q9-10 17 0M654 190q7-8 13 0q7-8 13 0M960 226q8-9 15 0q8-9 15 0" />
      </g>
    </svg>
  );
}

function FacadeBay({ x, wine }: { x: number; wine: boolean }) {
  const tone = wine ? DAY_WINE : DAY;
  return (
    <g>
      <Jharokha x={x} y={252} width={88} tone={tone} />
      <rect x={x - 62} y="386" width="124" height="6" fill="#b58a45" />
      <ArchedWindow x={x} y={432} width={76} height={188} tone={tone} foils={4} />
      <path
        d={openingPath({ centre: x, top: 446, bottom: 616, halfWidth: 28, rise: 42 })}
        fill="url(#darbar-screen)"
      />
    </g>
  );
}

export function PalaceFacade({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1600 640"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id="darbar-screen" width="14" height="14" patternUnits="userSpaceOnUse">
          <path d="M7 0L14 7L7 14L0 7ZM7 0V14M0 7H14" fill="none" stroke="#d9b877" strokeWidth="1.1" />
        </pattern>
        <pattern id="darbar-band" width="30" height="20" patternUnits="userSpaceOnUse">
          <rect width="30" height="20" fill="#172d62" />
          <path d="M15 3Q22 10 15 17Q8 10 15 3Z" fill="#d9b877" />
          <circle cx="0" cy="10" r="3.4" fill="#e9dcc8" />
          <circle cx="30" cy="10" r="3.4" fill="#e9dcc8" />
        </pattern>
      </defs>
      {[160, 400, 1200, 1440].map((x) => (
        <Pavilion key={x} x={x} y={132} width={82} tone={DAY} />
      ))}
      {[40, 280, 1320, 1560].map((x) => (
        <Dome key={x} x={x} y={132} halfWidth={44} height={70} tone={DAY} />
      ))}
      <Battlement from={-20} to={1620} y={150} height={24} step={24} tone={DAY} />
      <rect x="-20" y="156" width="1640" height="484" fill="#e8d3a9" />
      <rect x="-20" y="166" width="1640" height="20" fill="url(#darbar-band)" />
      {[88, 224, 360, 496, 1104, 1240, 1376, 1512].map((x, index) => (
        <FacadeBay key={x} x={x} wine={index % 2 === 1} />
      ))}
      {[156, 292, 428, 1172, 1308, 1444].map((x) => (
        <rect key={x} x={x - 5} y="190" width="10" height="450" fill="#d3b27c" />
      ))}
      <Pavilion x={606} y={98} width={78} tone={DAY} />
      <Pavilion x={994} y={98} width={78} tone={DAY} />
      <Dome x={800} y={96} halfWidth={64} height={78} tone={DAY} />
      <rect x="562" y="118" width="476" height="522" fill="#f1dfbd" />
      <Battlement from={562} to={1038} y={118} height={24} step={24} tone={DAY} />
      <rect x="562" y="118" width="14" height="522" fill="#dfc492" />
      <rect x="1024" y="118" width="14" height="522" fill="#c9a66e" />
      {[620, 980].map((x) => (
        <g key={x}>
          <Jharokha x={x} y={214} width={72} tone={DAY_WINE} />
          <ArchedWindow x={x} y={400} width={58} height={84} tone={DAY} foils={3} />
          <ArchedWindow x={x} y={524} width={58} height={116} tone={DAY_WINE} foils={3} />
        </g>
      ))}
      <rect x="672" y="146" width="256" height="494" fill="url(#darbar-band)" stroke="#b58a45" strokeWidth="4" />
      <rect x="694" y="168" width="212" height="472" fill="#6d1f2a" stroke="#d9b877" strokeWidth="3" />
      <path
        d={openingPath({ centre: 800, top: 190, bottom: 640, halfWidth: 94, rise: 130, foils: 5 })}
        fill="#f1dfbd"
        stroke="#d9b877"
        strokeWidth="6"
      />
      <Jharokha x={800} y={278} width={84} tone={DAY} />
      <path
        d={openingPath({ centre: 800, top: 446, bottom: 640, halfWidth: 52, rise: 76, foils: 4 })}
        fill="#23406f"
        stroke="#b58a45"
        strokeWidth="5"
      />
      <path d={openingPath({ centre: 800, top: 474, bottom: 640, halfWidth: 38, rise: 56 })} fill="#f6cf90" />
    </svg>
  );
}

function Tent({ x, y, width, flip }: { x: number; y: number; width: number; flip?: boolean }) {
  const half = width / 2;
  const height = width * 0.5;
  const main = flip ? "#172d62" : "#6d1f2a";
  return (
    <g>
      <path d={`M${x} ${round(y - height * 1.5)}V${round(y - height * 1.8)}l${round(width * 0.14)} ${round(height * 0.09)}l${round(-width * 0.14)} ${round(height * 0.09)}`} fill="#b65d3c" stroke="#8f6b3d" strokeWidth="2" />
      <path d={`M${round(x - half)} ${round(y - height * 0.8)}Q${round(x - half * 0.28)} ${round(y - height)} ${x} ${round(y - height * 1.5)}Q${round(x + half * 0.28)} ${round(y - height)} ${round(x + half)} ${round(y - height * 0.8)}Z`} fill={main} />
      <path d={`M${round(x - half * 0.36)} ${round(y - height * 0.8)}Q${round(x - half * 0.1)} ${round(y - height)} ${x} ${round(y - height * 1.5)}Q${round(x + half * 0.1)} ${round(y - height)} ${round(x + half * 0.36)} ${round(y - height * 0.8)}Z`} fill="#e9dcc8" />
      <rect x={round(x - half * 0.94)} y={round(y - height * 0.8)} width={round(width * 0.94)} height={round(height * 0.8)} fill="#f1dfbd" />
      <path d={`M${round(x - half * 0.94)} ${round(y - height * 0.8)}h${round(width * 0.3)}Q${round(x - half * 0.5)} ${round(y - height * 0.3)} ${round(x - half * 0.78)} ${y}h${round(-width * 0.08)}ZM${round(x + half * 0.94)} ${round(y - height * 0.8)}h${round(-width * 0.3)}Q${round(x + half * 0.5)} ${round(y - height * 0.3)} ${round(x + half * 0.78)} ${y}h${round(width * 0.08)}Z`} fill={main} />
      <path d={range(9).map((index) => `M${round(x - half + (index * width) / 9)} ${round(y - height * 0.82)}q${round(width / 18)} ${round(height * 0.24)} ${round(width / 9)} 0Z`).join("")} fill="#b58a45" />
    </g>
  );
}

function Bunting({ from, to, dip }: { from: [number, number]; to: [number, number]; dip: number }) {
  const count = 13;
  const colours = ["#b58a45", "#6d1f2a", "#2455a0", "#b65d3c"];
  const point = (t: number): [number, number] => [
    from[0] + (to[0] - from[0]) * t,
    from[1] + (to[1] - from[1]) * t + 4 * dip * t * (1 - t),
  ];
  return (
    <g>
      <path
        d={`M${from.join(" ")}Q${(from[0] + to[0]) / 2} ${(from[1] + to[1]) / 2 + dip * 2} ${to.join(" ")}`}
        fill="none"
        stroke="#8f6b3d"
        strokeWidth="2"
      />
      {range(count).map((index) => {
        const [x, y] = point((index + 0.5) / count);
        return (
          <path key={index} d={`M${round(x - 9)} ${round(y)}h18l-9 22Z`} fill={colours[index % colours.length]} />
        );
      })}
    </g>
  );
}

function Firework({ x, y, size, colour }: { x: number; y: number; size: number; colour: string }) {
  return (
    <g transform={`translate(${x} ${y})`} fill={colour} stroke={colour} strokeWidth="2" strokeLinecap="round">
      {range(12).map((index) => (
        <g key={index} transform={`rotate(${index * 30})`}>
          <path d={`M0 ${round(-size * 0.42)}V${round(-size * (index % 2 ? 0.72 : 0.86))}`} />
          <circle cy={round(-size * (index % 2 ? 0.84 : 1))} r="2.6" stroke="none" />
        </g>
      ))}
    </g>
  );
}

export function CelebrationLandscape({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1600 720"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="darbar-evening" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7f0e5" stopOpacity="0" />
          <stop offset="0.55" stopColor="#f4d8b6" />
          <stop offset="1" stopColor="#eeb98d" />
        </linearGradient>
      </defs>
      <rect width="1600" height="620" fill="url(#darbar-evening)" />
      <Firework x={480} y={150} size={62} colour="#b58a45" />
      <Firework x={1130} y={120} size={74} colour="#b65d3c" />
      <Firework x={250} y={230} size={44} colour="#6d1f2a" />
      <Firework x={1380} y={240} size={46} colour="#b58a45" />
      <path d="M0 470Q180 372 380 440T760 420T1120 432T1600 380V720H0Z" fill="#dba987" />
      <path d="M0 520Q240 430 520 500T1040 486T1600 470V720H0Z" fill="#d08f68" />
      <Pavilion x={700} y={352} width={72} tone={DAY_WINE} />
      <Pavilion x={900} y={352} width={72} tone={DAY_WINE} />
      <Dome x={800} y={330} halfWidth={56} height={88} tone={DAY} />
      <Battlement from={652} to={948} y={366} height={20} step={20} tone={DAY} />
      <rect x="652" y="370" width="296" height="190" fill="#f1dfbd" />
      <rect x="652" y="378" width="296" height="12" fill="#172d62" />
      <Jharokha x={706} y={420} width={52} tone={DAY_WINE} />
      <Jharokha x={894} y={420} width={52} tone={DAY_WINE} />
      <path
        d={openingPath({ centre: 800, top: 408, bottom: 560, halfWidth: 44, rise: 60, foils: 4 })}
        fill="#6d1f2a"
        stroke="#b58a45"
        strokeWidth="5"
      />
      <path d={openingPath({ centre: 800, top: 438, bottom: 560, halfWidth: 28, rise: 40 })} fill="#f6cf90" />
      <path d="M756 418q22 34 44 0q22 34 44 0" fill="none" stroke="#e0913b" strokeWidth="6" strokeDasharray="2 6" strokeLinecap="round" />
      <Bunting from={[470, 380]} to={[652, 372]} dip={26} />
      <Bunting from={[948, 372]} to={[1130, 380]} dip={26} />
      <path d="M470 372V570M1130 372V570" stroke="#8f6b3d" strokeWidth="6" />
      <Palm x={560} y={572} height={190} colour="#4d6a56" />
      <Palm x={1046} y={572} height={210} colour="#4d6a56" />
      <Tent x={340} y={604} width={190} />
      <Tent x={1260} y={604} width={190} />
      <Tent x={120} y={586} width={140} flip />
      <Tent x={1480} y={586} width={140} flip />
      <path d="M0 590Q300 530 640 566T1120 562T1600 574V720H0Z" fill="#8f9a68" />
      <path d="M760 560H840Q850 630 960 720H640Q750 630 760 560Z" fill="#f1dfbd" />
      <path d="M0 640Q260 590 560 640T1080 640T1600 624V720H0Z" fill="#647a58" fillOpacity="0.85" />
      <path d="M752 634Q720 676 640 720H960Q880 676 848 634Z" fill="#f1dfbd" />
      <g>
        {range(34).map((index) => {
          const x = 14 + index * 48;
          if (x > 640 && x < 960) return null;
          const y = 668 + ((index * 17) % 34);
          return (
            <g key={index}>
              <path d={`M${x} ${y}V${y + 60}`} stroke="#3f5a45" strokeWidth="3" />
              <circle cx={x} cy={y} r="10" fill={index % 3 === 0 ? "#6d1f2a" : index % 3 === 1 ? "#e0913b" : "#f0c46c"} />
              <circle cx={x} cy={y} r="4" fill="#f7e3b0" />
            </g>
          );
        })}
      </g>
      {[676, 732, 868, 924].map((x, index) => (
        <g key={x} transform={`translate(${x} ${index === 0 || index === 3 ? 694 : 640})`}>
          <path d="M-13 0Q0 13 13 0Z" fill="#b65d3c" stroke="#8f6b3d" />
          <path d="M0-1Q7-9 0-20Q-7-9 0-1Z" fill="#f2b04a" />
        </g>
      ))}
    </svg>
  );
}
