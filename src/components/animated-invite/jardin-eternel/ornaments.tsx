type Curve = [number, number, number, number, number, number, number, number];

const round = (value: number) => Math.round(value * 10) / 10;

function pointOnCurve(curve: Curve, t: number) {
  const [x0, y0, x1, y1, x2, y2, x3, y3] = curve;
  const u = 1 - t;
  const x = u ** 3 * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t ** 3 * x3;
  const y = u ** 3 * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t ** 3 * y3;
  const dx =
    3 * u * u * (x1 - x0) + 6 * u * t * (x2 - x1) + 3 * t * t * (x3 - x2);
  const dy =
    3 * u * u * (y1 - y0) + 6 * u * t * (y2 - y1) + 3 * t * t * (y3 - y2);
  return {
    x: round(x),
    y: round(y),
    angle: round((Math.atan2(dy, dx) * 180) / Math.PI),
  };
}

function leafOutline(length: number, width: number) {
  const l = (ratio: number) => round(length * ratio);
  const w = (ratio: number) => round(width * ratio);
  return `M0 0C${l(0.22)} ${w(-0.9)} ${l(0.68)} ${w(-1)} ${l(1)} 0C${l(0.7)} ${w(0.8)} ${l(0.25)} ${w(0.85)} 0 0Z`;
}

interface SprigProps {
  curve: Curve;
  leaves: number;
  length: number;
  width: number;
  start?: number;
  fill?: string;
  stroke: string;
  fillOpacity?: number;
}

function Sprig({
  curve,
  leaves,
  length,
  width,
  start = 0.12,
  fill = "none",
  stroke,
  fillOpacity = 1,
}: SprigProps) {
  const [x0, y0, x1, y1, x2, y2, x3, y3] = curve;
  return (
    <g stroke={stroke} strokeWidth={0.9} strokeLinecap="round" fill="none">
      <path d={`M${x0} ${y0}C${x1} ${y1} ${x2} ${y2} ${x3} ${y3}`} />
      {Array.from({ length: leaves }, (_, index) => {
        const t = start + ((1 - start) * index) / Math.max(leaves - 1, 1);
        const { x, y, angle } = pointOnCurve(curve, t);
        const isTip = index === leaves - 1;
        const side = index % 2 === 0 ? -1 : 1;
        const scale = 1 - t * 0.45;
        const lean = isTip ? 0 : side * (52 - t * 14 + (index % 3) * 5);
        const size = round(length * scale);
        return (
          <g key={index} transform={`translate(${x} ${y}) rotate(${round(angle + lean)})`}>
            <path
              d={leafOutline(size, round(width * scale))}
              fill={fill}
              fillOpacity={fillOpacity}
            />
            <path d={`M0 0L${round(size * 0.78)} 0`} strokeWidth={0.5} />
          </g>
        );
      })}
    </g>
  );
}

interface BlossomShapeProps {
  x: number;
  y: number;
  scale: number;
  turn?: number;
  petal: string;
  stroke: string;
  heart: string;
}

function BlossomShape({ x, y, scale, turn = 0, petal, stroke, heart }: BlossomShapeProps) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${scale})`}>
      {[0, 72, 144, 216, 288].map((rotation) => (
        <g key={rotation} transform={`rotate(${rotation})`} stroke={stroke} strokeWidth={0.8}>
          <path
            d="M0 0C-10 -5 -14 -18 -5 -23C-3 -24 -1 -23 0 -21C1 -23 4 -24 6 -22C13 -17 10 -5 0 0Z"
            fill={petal}
          />
          <path d="M0 -5L0 -13M-3 -6L-4 -11M3 -6L4 -11" fill="none" strokeWidth={0.45} />
        </g>
      ))}
      {[20, 92, 164, 236, 308].map((rotation) => (
        <circle key={rotation} cy={-4.4} r={1.1} fill={heart} transform={`rotate(${rotation})`} />
      ))}
      <circle r={1.9} fill={heart} />
    </g>
  );
}

function Bud({ x, y, turn, scale = 1 }: { x: number; y: number; turn: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${scale})`} stroke="#9d6a65" strokeWidth={0.7}>
      <path d="M0 0C-7 -4 -6 -14 0 -17C6 -14 7 -4 0 0Z" fill="#d6a7a0" />
      <path d="M0 -1C-2 -6 -1 -11 0 -17" fill="none" />
      <path d="M0 1C-5 0 -7 -4 -6 -7C-3 -6 -1 -3 0 1C1 -3 3 -6 6 -7C7 -4 5 0 0 1Z" fill="#718071" stroke="#4a5e52" />
    </g>
  );
}

const PINE = { fill: "#5f7566", stroke: "#3c5145" };
const SAGE = { fill: "#9aa894", stroke: "#64766a" };
const PALE = { fill: "#c3cab8", stroke: "#7d8b7b" };
const ROSE = { petal: "#e2bcb4", stroke: "#a87770", heart: "#a98a58" };
const BLUSH = { petal: "#f1ddd3", stroke: "#b98f86", heart: "#a98a58" };

export function FloraLeft({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 340" className={className} aria-hidden="true" focusable="false">
      <Sprig curve={[-6, 330, 20, 230, 14, 120, 66, 14]} leaves={15} length={44} width={11} {...SAGE} />
      <Sprig curve={[0, 336, 70, 262, 118, 196, 206, 150]} leaves={13} length={42} width={12} {...PINE} />
      <Sprig curve={[-4, 334, 92, 292, 190, 268, 330, 298]} leaves={15} length={38} width={9} {...PALE} />
      <Sprig curve={[8, 340, 60, 318, 126, 306, 214, 326]} leaves={10} length={34} width={10} {...SAGE} />
      <BlossomShape x={48} y={270} scale={1.55} turn={-12} {...ROSE} />
      <BlossomShape x={106} y={300} scale={1.15} turn={24} {...BLUSH} />
      <BlossomShape x={22} y={214} scale={0.95} turn={40} {...BLUSH} />
      <Bud x={150} y={250} turn={38} scale={0.95} />
      <Bud x={92} y={222} turn={12} scale={0.8} />
      <Bud x={196} y={292} turn={66} scale={0.75} />
    </svg>
  );
}

export function FloraRight({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 260" className={className} aria-hidden="true" focusable="false">
      <Sprig curve={[366, 254, 318, 180, 300, 108, 312, 20]} leaves={12} length={38} width={10} {...PINE} />
      <Sprig curve={[366, 256, 286, 214, 214, 176, 128, 172]} leaves={14} length={40} width={9} {...PALE} />
      <Sprig curve={[364, 258, 268, 238, 160, 226, 44, 250]} leaves={15} length={36} width={10} {...SAGE} />
      <BlossomShape x={316} y={216} scale={1.3} turn={18} {...BLUSH} />
      <BlossomShape x={262} y={238} scale={0.95} turn={-20} {...ROSE} />
      <Bud x={222} y={200} turn={-48} scale={0.85} />
      <Bud x={334} y={148} turn={-8} scale={0.85} />
    </svg>
  );
}

export function MarginSprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 420" className={className} aria-hidden="true" focusable="false">
      <Sprig curve={[16, 412, 70, 300, 20, 170, 104, 20]} leaves={19} length={46} width={11} {...PALE} fillOpacity={0.6} />
      <Bud x={58} y={250} turn={42} scale={0.9} />
      <Bud x={62} y={120} turn={-30} scale={0.8} />
    </svg>
  );
}

export function SprigDivider({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 34" className={className} aria-hidden="true" focusable="false">
      <path d="M0 17H58M162 17H220" stroke="#ad9367" strokeWidth={0.8} />
      <Sprig curve={[106, 18, 96, 12, 82, 12, 66, 18]} leaves={6} length={13} width={3.6} {...SAGE} />
      <Sprig curve={[114, 18, 124, 12, 138, 12, 154, 18]} leaves={6} length={13} width={3.6} {...SAGE} />
      <BlossomShape x={110} y={18} scale={0.44} {...ROSE} />
    </svg>
  );
}

export function SwagRosette({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 110" className={className} aria-hidden="true" focusable="false">
      <path d="M26 22C20 50 14 70 10 100L24 92L31 103C33 74 33 48 31 22Z" fill="#cdb3a3" stroke="#a88b7c" strokeWidth={0.7} />
      <path d="M31 22C36 44 42 60 50 80L38 78L33 88C31 62 29 44 29 22Z" fill="#e4d0c3" stroke="#a88b7c" strokeWidth={0.7} />
      <BlossomShape x={30} y={24} scale={0.88} turn={10} {...BLUSH} />
    </svg>
  );
}

const VINE_LEAVES = Array.from({ length: 34 }, (_, index) => {
  const t = 0.02 + index * 0.0285;
  const phase = t * 11;
  const side = index % 2 === 0 ? -1 : 1;
  const slope = (Math.cos(phase) * 30 * 11) / -860;
  const heading = (Math.atan2(-1, -slope) * 180) / Math.PI;
  return {
    x: round(122 + Math.sin(phase) * 30),
    y: round(884 - t * 860),
    turn: round(heading + side * (54 + (index % 3) * 6)),
    size: round(44 - t * 14 + (index % 4) * 2),
  };
});

const VINE_STEM = `M${Array.from({ length: 61 }, (_, index) => {
  const t = index / 60;
  return `${round(122 + Math.sin(t * 11) * 30)} ${round(884 - t * 860)}`;
}).join("L")}`;

export function GateVine({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 900"
      preserveAspectRatio="xMaxYMid meet"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="#c9b68d" strokeWidth={0.9} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={VINE_STEM} strokeWidth={1.3} />
        {VINE_LEAVES.map(({ x, y, turn, size }) => (
          <g key={y} transform={`translate(${x} ${y}) rotate(${turn})`}>
            <path d={leafOutline(size, round(size * 0.27))} fill="#41594c" />
            <path
              d={`M2 0L${round(size * 0.84)} 0M${round(size * 0.3)} 0L${round(size * 0.45)} ${round(size * -0.13)}M${round(size * 0.3)} 0L${round(size * 0.45)} ${round(size * 0.12)}M${round(size * 0.52)} 0L${round(size * 0.66)} ${round(size * -0.1)}M${round(size * 0.52)} 0L${round(size * 0.66)} ${round(size * 0.09)}`}
              strokeWidth={0.5}
            />
          </g>
        ))}
      </g>
      {[
        [160, 706, 1.1],
        [84, 560, 0.95],
        [158, 262, 1.05],
        [86, 128, 0.85],
      ].map(([x, y, scale]) => (
        <BlossomShape
          key={y}
          x={x!}
          y={y!}
          scale={scale!}
          turn={y! % 60}
          petal="#4b6456"
          stroke="#d3c199"
          heart="#d3c199"
        />
      ))}
    </svg>
  );
}

const SCALLOP = `M${Array.from({ length: 145 }, (_, index) => {
  const angle = (index / 144) * Math.PI * 2;
  const radius = 88 + 5 * Math.abs(Math.sin(angle * 8));
  return `${round(100 + Math.cos(angle) * radius)} ${round(100 + Math.sin(angle) * radius)}`;
}).join("L")}Z`;

export function Crest({ initials, className }: { initials: [string, string]; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <path d={SCALLOP} fill="#f3ebdd" stroke="#ad9367" strokeWidth={1} />
      <circle cx={100} cy={100} r={80} fill="none" stroke="#ad9367" strokeWidth={0.8} />
      <circle cx={100} cy={100} r={76.5} fill="none" stroke="#ad9367" strokeWidth={0.4} />
      <Sprig curve={[96, 164, 52, 160, 28, 110, 46, 58]} leaves={12} length={19} width={5} {...SAGE} />
      <Sprig curve={[104, 164, 148, 160, 172, 110, 154, 58]} leaves={12} length={19} width={5} {...SAGE} />
      <BlossomShape x={100} y={163} scale={0.5} {...ROSE} />
      <g fill="#354a40" textAnchor="middle" fontFamily="var(--font-cormorant), Georgia, serif">
        <text x={78} y={112} fontSize={44}>{initials[0]}</text>
        <text x={123} y={112} fontSize={44}>{initials[1]}</text>
      </g>
      <path d="M100 74V122" stroke="#ad9367" strokeWidth={0.9} />
    </svg>
  );
}

export function LocationPanel({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 260" className={className} aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      <rect width={400} height={260} fill="#e4dccb" />
      <g fill="none" stroke="#a9ae98" strokeWidth={0.9}>
        {[0, 1, 2, 3, 4, 5].map((ring) => (
          <ellipse key={ring} cx={104} cy={86} rx={26 + ring * 25} ry={15 + ring * 18} transform="rotate(-18 104 86)" />
        ))}
      </g>
      <path d="M-10 214C80 176 128 226 214 172S330 96 412 118" fill="none" stroke="#f6f1e8" strokeWidth={13} />
      <path d="M-10 214C80 176 128 226 214 172S330 96 412 118" fill="none" stroke="#ad9367" strokeWidth={0.8} strokeDasharray="5 6" />
      <Sprig curve={[326, 252, 330, 222, 344, 196, 372, 174]} leaves={9} length={24} width={6} {...SAGE} />
      <Sprig curve={[28, 252, 34, 238, 52, 226, 78, 226]} leaves={7} length={20} width={5} {...SAGE} />
      <ellipse cx={222} cy={169} rx={13} ry={4} fill="#8a7a5f" opacity={0.35} />
      <path d="M222 168C204 142 196 130 196 116A26 26 0 0 1 248 116C248 130 240 142 222 168Z" fill="#354a40" />
      <BlossomShape x={222} y={116} scale={0.6} petal="#f1ddd3" stroke="#a87770" heart="#a98a58" />
    </svg>
  );
}

function CoupleFigure() {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={196} cy={443} rx={92} ry={8} fill="#8f9b84" opacity={0.55} />
      <g stroke="#263a31" strokeWidth={0.8}>
        <path d="M207 338L209 440Q219 445 228 440L231 362L236 440Q246 445 255 439L253 338Z" fill="#3c5145" />
        <path d="M225 243V258H238V243Z" fill="#dcb59c" stroke="#a87770" />
        <path d="M223 254Q204 259 199 274L203 350Q230 358 257 350L262 274Q257 259 240 254Q231 259 223 254Z" fill="#4b6256" />
        <path d="M223 254Q231 261 240 254L239 249Q231 254 224 249Z" fill="#f8f3e9" />
        <path d="M259 268Q271 296 266 344Q261 349 256 345L252 288Z" fill="#445a4e" />
        <path d="M231 262V318M231 318L230 353" fill="none" opacity={0.6} />
        <path d="M217 231Q216 211 231 210Q247 211 245 231Q243 249 231 250Q219 249 217 231Z" fill="#5b4438" stroke="#40302a" />
        <path d="M223 218Q230 213 239 218M221 227Q230 221 242 228" fill="none" stroke="#7d6152" />
      </g>
      <g stroke="#b98f86" strokeWidth={0.8}>
        <path d="M172 252V270H184V252Z" fill="#e6c4ae" />
        <path d="M157 276Q166 268 178 268Q191 268 198 276L193 316H163Z" fill="#e6c4ae" />
        <path d="M158 277Q147 296 149 316L163 322L168 296Z" fill="#e6c4ae" />
        <path d="M160 284Q178 304 197 283L193 318H163Z" fill="#fbf7ee" />
        <path d="M163 316Q178 322 193 316Q202 372 222 440Q170 454 112 441Q152 384 163 316Z" fill="#fbf7ee" />
        <path d="M169 322Q164 384 140 440M177 324Q178 388 172 444M186 322Q194 384 204 440" fill="none" stroke="#d9c4b6" />
      </g>
      <path d="M203 268Q190 284 170 294Q165 301 172 306Q196 302 212 290Z" fill="#4b6256" stroke="#263a31" strokeWidth={0.8} />
      <path d="M171 295Q161 296 160 302Q164 308 172 306Z" fill="#dcb59c" stroke="#a87770" strokeWidth={0.8} />
      <path d="M165 240Q165 224 179 223Q194 224 193 241Q191 257 179 258Q167 256 165 240Z" fill="#7b5746" stroke="#573d32" strokeWidth={0.8} />
      <ellipse cx={179} cy={249} rx={9} ry={7.5} fill="#8a6552" stroke="#573d32" strokeWidth={0.8} />
      <path d="M173 249Q179 243 185 249M174 253Q179 249 184 253" fill="none" stroke="#573d32" strokeWidth={0.6} />
      <path d="M169 240Q179 247 190 240Q200 300 204 372Q208 412 214 436Q166 450 122 437Q152 380 158 312Q161 272 169 240Z" fill="#fffdf8" fillOpacity={0.5} stroke="#cdb5a7" strokeWidth={0.8} />
      <path d="M174 245Q168 330 146 438M184 245Q190 330 190 440" fill="none" stroke="#d9c4b6" strokeWidth={0.6} />
      <BlossomShape x={171} y={237} scale={0.17} {...ROSE} />
      <BlossomShape x={179} y={239} scale={0.2} {...BLUSH} />
      <BlossomShape x={188} y={237} scale={0.17} {...ROSE} />
      <Sprig curve={[148, 322, 142, 334, 136, 344, 128, 352]} leaves={6} length={14} width={4} {...PINE} />
      <BlossomShape x={150} y={326} scale={0.36} {...ROSE} />
      <BlossomShape x={140} y={320} scale={0.32} turn={20} {...BLUSH} />
      <BlossomShape x={139} y={332} scale={0.32} turn={40} {...ROSE} />
    </g>
  );
}

export function PhotoPlaceholder({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 500"
      className={className}
      role="img"
      aria-label="Sample illustration where your wedding photograph will appear"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width={400} height={500} fill="#dfd9c9" />
      <path d="M92 500V214A108 108 0 0 1 308 214V500Z" fill="#f3ecdf" stroke="#ad9367" />
      <path d="M106 500V216A94 94 0 0 1 294 216V500Z" fill="none" stroke="#ad9367" strokeWidth={0.6} />
      <path d="M0 440C110 404 286 410 400 446V500H0Z" fill="#b5bda7" />
      <CoupleFigure />
      <Sprig curve={[72, 470, 60, 340, 78, 190, 196, 104]} leaves={24} length={42} width={11} {...PINE} />
      <Sprig curve={[328, 470, 344, 350, 326, 210, 214, 110]} leaves={22} length={40} width={10} {...SAGE} />
      <BlossomShape x={176} y={116} scale={1.25} {...ROSE} />
      <BlossomShape x={222} y={104} scale={1.5} turn={20} {...BLUSH} />
      <BlossomShape x={262} y={134} scale={0.95} turn={-14} {...ROSE} />
      <BlossomShape x={84} y={424} scale={1.35} {...BLUSH} />
      <BlossomShape x={320} y={432} scale={1.15} turn={32} {...ROSE} />
      <Bud x={120} y={196} turn={-40} />
      <Bud x={308} y={222} turn={44} />
    </svg>
  );
}
