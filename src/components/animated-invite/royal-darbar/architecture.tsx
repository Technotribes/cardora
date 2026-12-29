import { battlementPath, domePath, openingPath, range, round } from "./geometry";

export interface StoneTone {
  light: string;
  mid: string;
  shade: string;
  dome: string;
  trim: string;
  glass: string;
}

export function Finial({ x, y, size, colour }: { x: number; y: number; size: number; colour: string }) {
  return (
    <g fill={colour}>
      <rect x={round(x - size * 0.05)} y={round(y - size)} width={round(size * 0.1)} height={size} />
      <circle cx={x} cy={round(y - size * 0.22)} r={round(size * 0.17)} />
      <circle cx={x} cy={round(y - size * 0.56)} r={round(size * 0.1)} />
    </g>
  );
}

export function Dome({
  x,
  y,
  halfWidth,
  height,
  tone,
}: {
  x: number;
  y: number;
  halfWidth: number;
  height: number;
  tone: StoneTone;
}) {
  const ribs = [-0.5, 0, 0.5];
  return (
    <g>
      <Finial x={x} y={round(y - height * 0.97)} size={round(height * 0.38)} colour={tone.trim} />
      <path d={domePath(x, y, halfWidth, height)} fill={tone.dome} />
      <g fill="none" stroke={tone.trim} strokeOpacity="0.55" strokeWidth={round(Math.max(0.6, halfWidth * 0.025))}>
        {ribs.map((rib) => (
          <path
            key={rib}
            d={`M${round(x + halfWidth * rib)} ${y}Q${round(x + halfWidth * rib * 1.7)} ${round(y - height * 0.5)} ${x} ${round(y - height * 0.94)}`}
          />
        ))}
      </g>
      <rect
        x={round(x - halfWidth * 0.94)}
        y={round(y - height * 0.06)}
        width={round(halfWidth * 1.88)}
        height={round(height * 0.12)}
        fill={tone.trim}
      />
    </g>
  );
}

export function Pavilion({
  x,
  y,
  width,
  tone,
}: {
  x: number;
  y: number;
  width: number;
  tone: StoneTone;
}) {
  const half = width / 2;
  const columnHeight = width * 0.62;
  const eaveY = y - columnHeight;
  return (
    <g>
      <rect x={round(x - half * 0.82)} y={round(eaveY)} width={round(half * 1.64)} height={round(columnHeight)} fill={tone.glass} />
      {[-0.86, -0.32, 0.2, 0.74].map((place) => (
        <rect
          key={place}
          x={round(x + half * place)}
          y={round(eaveY)}
          width={round(half * 0.13)}
          height={round(columnHeight)}
          fill={tone.mid}
        />
      ))}
      <rect x={round(x - half * 0.9)} y={round(y - width * 0.14)} width={round(half * 1.8)} height={round(width * 0.14)} fill={tone.light} />
      <path
        d={`M${round(x - half * 1.2)} ${round(eaveY + width * 0.04)}L${round(x - half * 0.84)} ${round(eaveY - width * 0.07)}H${round(x + half * 0.84)}L${round(x + half * 1.2)} ${round(eaveY + width * 0.04)}Z`}
        fill={tone.shade}
      />
      <Dome x={x} y={round(eaveY - width * 0.07)} halfWidth={round(half * 0.76)} height={round(width * 0.62)} tone={tone} />
    </g>
  );
}

export function ArchedWindow({
  x,
  y,
  width,
  height,
  tone,
  foils = 0,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  tone: StoneTone;
  foils?: number;
}) {
  const half = width / 2;
  const shape = { centre: x, top: y, bottom: y + height, halfWidth: half, rise: width * 0.56, foils };
  return (
    <g>
      <rect
        x={round(x - half * 1.28)}
        y={round(y - width * 0.16)}
        width={round(width * 1.28)}
        height={round(height + width * 0.16)}
        fill={tone.light}
        stroke={tone.trim}
        strokeOpacity="0.7"
        strokeWidth={round(Math.max(0.7, width * 0.022))}
      />
      <path
        d={openingPath(shape)}
        fill={tone.glass}
        stroke={tone.trim}
        strokeWidth={round(Math.max(0.8, width * 0.035))}
      />
    </g>
  );
}

export function Jharokha({ x, y, width, tone }: { x: number; y: number; width: number; tone: StoneTone }) {
  const half = width / 2;
  const height = width * 1.05;
  const railY = y + height * 0.7;
  return (
    <g>
      <Dome x={x} y={round(y - width * 0.08)} halfWidth={round(half * 0.72)} height={round(width * 0.42)} tone={tone} />
      <path
        d={`M${round(x - half * 1.16)} ${round(y + width * 0.05)}L${round(x - half * 0.86)} ${round(y - width * 0.1)}H${round(x + half * 0.86)}L${round(x + half * 1.16)} ${round(y + width * 0.05)}Z`}
        fill={tone.shade}
      />
      <rect x={round(x - half)} y={round(y + width * 0.05)} width={width} height={round(height)} fill={tone.light} />
      {[-0.62, 0, 0.62].map((place) => (
        <path
          key={place}
          d={openingPath({
            centre: x + half * place,
            top: y + width * 0.14,
            bottom: railY,
            halfWidth: width * 0.125,
            rise: width * 0.15,
          })}
          fill={tone.glass}
        />
      ))}
      <rect x={round(x - half * 1.08)} y={round(railY)} width={round(width * 1.08)} height={round(width * 0.05)} fill={tone.trim} />
      <g stroke={tone.shade} strokeWidth={round(width * 0.022)}>
        {range(9).map((index) => (
          <path key={index} d={`M${round(x - half * 0.92 + (index * width * 0.92) / 8)} ${round(railY + width * 0.05)}v${round(width * 0.26)}`} />
        ))}
      </g>
      <path
        d={`M${round(x - half * 1.08)} ${round(y + height + width * 0.05)}H${round(x + half * 1.08)}Q${round(x + half * 0.7)} ${round(y + height + width * 0.18)} ${round(x + half * 0.34)} ${round(y + height + width * 0.22)}L${x} ${round(y + height + width * 0.36)}L${round(x - half * 0.34)} ${round(y + height + width * 0.22)}Q${round(x - half * 0.7)} ${round(y + height + width * 0.18)} ${round(x - half * 1.08)} ${round(y + height + width * 0.05)}Z`}
        fill={tone.shade}
      />
    </g>
  );
}

export function Battlement({
  from,
  to,
  y,
  height,
  step,
  tone,
}: {
  from: number;
  to: number;
  y: number;
  height: number;
  step: number;
  tone: StoneTone;
}) {
  return (
    <g>
      <path d={battlementPath(from, to, y, height, step)} fill={tone.light} stroke={tone.shade} strokeOpacity="0.5" />
      <rect x={from} y={y} width={round(to - from)} height={round(height * 0.24)} fill={tone.trim} />
    </g>
  );
}

export function Cypress({ x, y, height, colour }: { x: number; y: number; height: number; colour: string }) {
  const half = height * 0.13;
  return (
    <path
      d={`M${x} ${round(y - height)}C${round(x + half)} ${round(y - height * 0.7)} ${round(x + half * 1.5)} ${round(y - height * 0.26)} ${round(x + half * 0.5)} ${y}H${round(x - half * 0.5)}C${round(x - half * 1.5)} ${round(y - height * 0.26)} ${round(x - half)} ${round(y - height * 0.7)} ${x} ${round(y - height)}Z`}
      fill={colour}
    />
  );
}

export function Palm({ x, y, height, colour }: { x: number; y: number; height: number; colour: string }) {
  const top = y - height;
  const reach = height * 0.36;
  const fronds: [number, number][] = [
    [-1, 0.42],
    [-0.98, 0.02],
    [-0.62, -0.42],
    [-0.12, -0.62],
    [0.46, -0.5],
    [0.92, -0.1],
    [1, 0.36],
  ];
  return (
    <g>
      <path
        d={`M${round(x - height * 0.03)} ${y}Q${round(x + height * 0.03)} ${round(y - height * 0.5)} ${round(x - height * 0.012)} ${round(top)}h${round(height * 0.026)}Q${round(x + height * 0.07)} ${round(y - height * 0.5)} ${round(x + height * 0.03)} ${y}Z`}
        fill={colour}
      />
      {fronds.map(([dx, dy]) => (
        <path
          key={dx}
          d={`M${x} ${round(top)}Q${round(x + reach * dx * 0.55)} ${round(top + reach * (dy - 0.42))} ${round(x + reach * dx)} ${round(top + reach * dy)}Q${round(x + reach * dx * 0.5)} ${round(top + reach * (dy - 0.12))} ${x} ${round(top + height * 0.02)}Z`}
          fill={colour}
        />
      ))}
    </g>
  );
}
