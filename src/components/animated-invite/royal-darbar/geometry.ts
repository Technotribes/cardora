type Point = [number, number];

export function round(value: number) {
  return Math.round(value * 10) / 10;
}

function bezier(t: number, [a, b, c, d]: [number, number, number, number]) {
  const u = 1 - t;
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
}

function archPoints(halfWidth: number, rise: number, foils: number): Point[] {
  return Array.from({ length: foils + 1 }, (_, index): Point => {
    const t = index / foils;
    return [
      bezier(t, [-halfWidth, -halfWidth, -halfWidth * 0.52, 0]),
      bezier(t, [0, -rise * 0.62, -rise * 0.8, -rise]),
    ];
  });
}

export function foiledArch(
  centre: number,
  springY: number,
  halfWidth: number,
  rise: number,
  foils = 4,
) {
  const left = archPoints(halfWidth, rise, foils);
  const right = [...left].reverse().map(([x, y]): Point => [-x, y]);
  const points = [...left, ...right.slice(1)];
  return points
    .map(([x, y], index) => {
      const place = `${round(centre + x)} ${round(springY + y)}`;
      const previous = points[index - 1];
      if (!previous) return `L${place}`;
      const radius = round(Math.hypot(x - previous[0], y - previous[1]) * 0.6);
      return `A${radius} ${radius} 0 0 1 ${place}`;
    })
    .join("");
}

export function pointedArch(
  centre: number,
  springY: number,
  halfWidth: number,
  rise: number,
) {
  const reach = round(springY - rise * 0.62);
  const shoulder = round(springY - rise * 0.8);
  const top = round(springY - rise);
  return `L${round(centre - halfWidth)} ${round(springY)}C${round(centre - halfWidth)} ${reach} ${round(centre - halfWidth * 0.52)} ${shoulder} ${round(centre)} ${top}C${round(centre + halfWidth * 0.52)} ${shoulder} ${round(centre + halfWidth)} ${reach} ${round(centre + halfWidth)} ${round(springY)}`;
}

interface OpeningShape {
  centre: number;
  top: number;
  bottom: number;
  halfWidth: number;
  rise: number;
  foils?: number;
}

export function openingPath({ centre, top, bottom, halfWidth, rise, foils = 0 }: OpeningShape) {
  const springY = top + rise;
  const arch =
    foils > 0
      ? foiledArch(centre, springY, halfWidth, rise, foils)
      : pointedArch(centre, springY, halfWidth, rise);
  return `M${round(centre - halfWidth)} ${round(bottom)}${arch}L${round(centre + halfWidth)} ${round(bottom)}Z`;
}

export function domePath(centre: number, baseY: number, halfWidth: number, height: number) {
  const x = (factor: number) => round(centre + halfWidth * factor);
  const y = (factor: number) => round(baseY - height * factor);
  return `M${x(-0.84)} ${y(0)}C${x(-1.24)} ${y(0.3)} ${x(-0.92)} ${y(0.68)} ${x(-0.3)} ${y(0.84)}Q${x(-0.06)} ${y(0.91)} ${x(0)} ${y(1)}Q${x(0.06)} ${y(0.91)} ${x(0.3)} ${y(0.84)}C${x(0.92)} ${y(0.68)} ${x(1.24)} ${y(0.3)} ${x(0.84)} ${y(0)}Z`;
}

export function battlementPath(from: number, to: number, baseY: number, height: number, step: number) {
  const count = Math.round((to - from) / step);
  const width = (to - from) / count;
  const teeth = Array.from({ length: count }, (_, index) => {
    const x = from + index * width;
    return `L${round(x + width * 0.12)} ${round(baseY - height * 0.5)}Q${round(x + width * 0.16)} ${round(baseY - height * 0.86)} ${round(x + width * 0.5)} ${round(baseY - height)}Q${round(x + width * 0.84)} ${round(baseY - height * 0.86)} ${round(x + width * 0.88)} ${round(baseY - height * 0.5)}L${round(x + width)} ${round(baseY - height * 0.3)}`;
  }).join("");
  return `M${from} ${baseY}L${from} ${round(baseY - height * 0.3)}${teeth}L${to} ${baseY}Z`;
}

export function range(count: number) {
  return Array.from({ length: count }, (_, index) => index);
}
