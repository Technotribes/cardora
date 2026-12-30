interface OrnamentProps {
  className?: string;
}

const PETAL = "M0 0C-7 -7 -6 -18 0 -25C6 -18 7 -7 0 0Z";

export function LotusMark({ className }: OrnamentProps) {
  return (
    <svg viewBox="-34 -30 68 36" className={className} aria-hidden="true">
      <g fill="#fbe9df" stroke="#b98d4c" strokeWidth="1.1" strokeLinejoin="round">
        {[-72, 72, -46, 46, -22, 22, 0].map((angle) => (
          <path key={angle} d={PETAL} transform={`rotate(${angle})`} />
        ))}
      </g>
      <path d="M-22 3Q0 9 22 3" fill="none" stroke="#b98d4c" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export function GoldDivider({ className }: OrnamentProps) {
  return (
    <svg viewBox="0 0 240 34" className={className} aria-hidden="true">
      <g fill="none" stroke="#b98d4c" strokeWidth="1.1" strokeLinecap="round">
        <path d="M6 24H84Q93 24 95 18Q96 12 90 12Q86 12 86 16" />
        <path d="M234 24H156Q147 24 145 18Q144 12 150 12Q154 12 154 16" />
      </g>
      <g fill="#fbe9df" stroke="#b98d4c" strokeWidth="1.1" strokeLinejoin="round">
        {[-68, 68, -36, 36, 0].map((angle) => (
          <path key={angle} d={PETAL} transform={`translate(120 28) rotate(${angle}) scale(0.92)`} />
        ))}
      </g>
      <g fill="#b98d4c">
        <circle cx="4" cy="24" r="2" />
        <circle cx="236" cy="24" r="2" />
      </g>
    </svg>
  );
}

function MapTree({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M0 0V-12" stroke="#a07d60" strokeWidth="2.4" />
      <circle cy="-20" r="11" fill="#a3b592" />
      <circle cx="-4" cy="-23" r="6" fill="#bccaa8" />
    </g>
  );
}

export function LocationSketch({ className }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 420 340"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <rect width="420" height="340" fill="#f3e4d2" />
      <path d="M0 0H138Q150 70 96 112T0 150Z" fill="#d3dbbf" />
      <path d="M420 206Q340 210 318 262T330 340H420Z" fill="#d3dbbf" />
      <path d="M-10 262Q80 226 150 262T300 286T430 180" fill="none" stroke="#c5d6d1" strokeWidth="26" />
      <g fill="none" stroke="#fffaf1" strokeWidth="13" strokeLinecap="round">
        <path d="M-10 186Q90 170 170 186T430 120" />
        <path d="M210 -10V178Q206 260 236 350" />
        <path d="M322 -10Q306 70 334 142" />
        <path d="M84 350Q98 260 70 178" />
      </g>
      <g fill="#e8cdb4">
        <path d="M232 24H286V60H232ZM232 78H270V112H232ZM352 30H396V74H352ZM148 212H188V238H148ZM252 210H292V238H252ZM20 212H52V240H20Z" />
      </g>
      <MapTree x={34} y={70} size={1.2} />
      <MapTree x={72} y={104} size={1} />
      <MapTree x={96} y={56} size={1.1} />
      <MapTree x={374} y={282} size={1.2} />
      <MapTree x={402} y={316} size={1} />
      <path d="M78 300Q92 236 72 186Q140 168 206 184" fill="none" stroke="#b5665c" strokeWidth="3" strokeDasharray="1 8" strokeLinecap="round" />
      <g transform="translate(210 180)">
        <ellipse rx="18" ry="5" fill="#59463b" fillOpacity="0.2" />
        <path d="M0 0C-8 -18 -26 -30 -26 -52A26 26 0 0 1 26 -52C26 -30 8 -18 0 0Z" fill="#b5665c" stroke="#fffaf1" strokeWidth="2.5" />
        <g fill="#fff3e4" transform="translate(0 -40) scale(0.86)">
          {[-60, 60, -28, 28, 0].map((angle) => (
            <path key={angle} d={PETAL} transform={`rotate(${angle})`} stroke="#b5665c" strokeWidth="1" />
          ))}
        </g>
      </g>
    </svg>
  );
}
