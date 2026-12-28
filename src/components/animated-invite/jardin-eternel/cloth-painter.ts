type Rgb = [number, number, number];

const SHADE: Rgb = [157, 126, 111];
const BODY: Rgb = [218, 197, 184];
const LIGHT: Rgb = [249, 240, 232];
const SHADOW: Rgb = [84, 62, 50];

const TEXTURE_WIDTH = 512;
const TEXTURE_HEIGHT = 128;
const CLOTH_SHARE = 0.95;
const FOLD_COUNT = 8;
const TIE_HEIGHT = 0.64;
const CLOSED_WIDTH = 1.01;
const OPEN_WIDTH = { top: 0.36, tie: 0.115, hem: 0.21 };

const clamp = (value: number) => Math.min(Math.max(value, 0), 1);
const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;
const smooth = (value: number) => value * value * (3 - 2 * value);

function clothColour(light: number): Rgb {
  const level = clamp(light);
  const [from, to, amount] =
    level < 0.5 ? [SHADE, BODY, level * 2] : [BODY, LIGHT, level * 2 - 1];
  return [
    mix(from[0], to[0], amount),
    mix(from[1], to[1], amount),
    mix(from[2], to[2], amount),
  ];
}

function paintTexture(
  width: number,
  height: number,
  colourAt: (x: number, y: number) => [...Rgb, number],
) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return canvas;
  const image = context.createImageData(width, height);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const [red, green, blue, alpha] = colourAt(x / (width - 1), y / (height - 1));
      image.data.set([red, green, blue, alpha * 255], (y * width + x) * 4);
    }
  }
  context.putImageData(image, 0, 0);
  return canvas;
}

function drapeColour(x: number, y: number): [...Rgb, number] {
  const across = x / CLOTH_SHARE;
  if (across > 1) {
    const fade = 1 - (x - CLOTH_SHARE) / (1 - CLOTH_SHARE);
    return [...SHADOW, 0.15 * fade * fade];
  }
  const phase =
    across * FOLD_COUNT +
    0.3 * Math.sin(across * 8 + 0.6) +
    0.13 * Math.sin(across * 19) +
    0.07 * Math.sin(y * 5 + across * 11);
  const angle = phase * Math.PI * 2;
  const crest = 0.5 + 0.5 * Math.cos(angle);
  const depth = 0.82 + 0.18 * Math.sin(across * 13 + 2);
  const gathered = Math.exp(-(((y - TIE_HEIGHT) / 0.13) ** 2));
  const crease = 0.07 * (0.35 + gathered) * Math.cos(angle * 2.5 + across * 6);
  const light =
    0.2 + 0.66 * depth * crest ** 0.85 + 0.12 * Math.sin(angle) + crease - 0.1 * gathered;
  const hem = across > 0.975 ? 0.16 : 0;
  return [...clothColour(light - hem), 1];
}

function swagColour(x: number, y: number): [...Rgb, number] {
  const down = y / CLOTH_SHARE;
  if (down > 1) {
    const fade = 1 - (y - CLOTH_SHARE) / (1 - CLOTH_SHARE);
    return [...SHADOW, 0.24 * fade * fade];
  }
  const middle = Math.sin(x * Math.PI);
  const phase = 5 * down ** 0.88 + 0.16 * Math.sin(x * 6 + down * 5);
  const angle = phase * Math.PI * 2;
  const crest = 0.5 - 0.5 * Math.cos(angle);
  const light =
    0.36 + (0.28 + 0.1 * middle) * crest - 0.12 * Math.sin(angle) + 0.1 * middle + 0.08 * down;
  return [...clothColour(light - (down > 0.97 ? 0.14 : 0)), 1];
}

let drapeTexture: HTMLCanvasElement | null = null;
let swagTexture: HTMLCanvasElement | null = null;

function prepare(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.round(canvas.clientWidth * scale);
  const height = Math.round(canvas.clientHeight * scale);
  if (!context || !width || !height) return null;
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  } else {
    context.clearRect(0, 0, width, height);
  }
  return { context, scale, width, height };
}

function openWidthAt(y: number) {
  const { top, tie, hem } = OPEN_WIDTH;
  if (y < TIE_HEIGHT) return mix(tie, top, 1 - smooth(y / TIE_HEIGHT) ** 1.25);
  const below = (y - TIE_HEIGHT) / (1 - TIE_HEIGHT);
  return mix(tie, hem, 1 - Math.exp(-3.2 * below * below - 0.9 * below));
}

function drapeWidthAt(y: number, progress: number) {
  const lag = 0.22 * y;
  const drawn = smooth(smooth(clamp((progress - lag) / 0.78)));
  const sway = 0.022 * y * Math.sin(y * 6 - progress * 11) * Math.sin(progress * Math.PI);
  return mix(CLOSED_WIDTH, openWidthAt(y), drawn) + sway;
}

function paintTieback(
  context: CanvasRenderingContext2D,
  clothWidth: number,
  centre: number,
  scale: number,
) {
  const thickness = Math.min(Math.max(clothWidth * 0.17, 7 * scale), 15 * scale);
  const band = context.createLinearGradient(0, 0, clothWidth, 0);
  band.addColorStop(0, "#7d6238");
  band.addColorStop(0.55, "#c9aa72");
  band.addColorStop(0.8, "#b2915a");
  band.addColorStop(1, "#80643a");
  const trace = (offset: number) => {
    context.beginPath();
    context.moveTo(-thickness, centre - clothWidth * 0.2 + offset);
    context.quadraticCurveTo(
      clothWidth * 0.55,
      centre + clothWidth * 0.2 + offset,
      clothWidth + scale,
      centre - clothWidth * 0.04 + offset,
    );
    context.stroke();
  };
  context.lineCap = "round";
  context.lineWidth = thickness;
  context.strokeStyle = "rgb(84 62 50 / 28%)";
  trace(thickness * 0.35);
  context.strokeStyle = band;
  trace(0);
  context.lineWidth = Math.max(scale * 0.8, 1);
  context.strokeStyle = "rgb(250 236 205 / 55%)";
  trace(-thickness * 0.27);
  context.strokeStyle = "rgb(84 62 50 / 35%)";
  trace(thickness * 0.27);
}

export function paintDrapes(root: HTMLElement, progress: number) {
  const left = root.querySelector<HTMLCanvasElement>("[data-drape='left']");
  const right = root.querySelector<HTMLCanvasElement>("[data-drape='right']");
  if (!left || !right) return;
  left.dataset.progress = String(progress);
  const surface = prepare(left);
  const mirror = prepare(right);
  if (!surface || !mirror) return;
  drapeTexture ??= paintTexture(TEXTURE_WIDTH, TEXTURE_HEIGHT, drapeColour);

  const { context, scale, width, height } = surface;
  const half = root.clientWidth * 0.5 * scale;
  const step = Math.max(1, Math.round(scale));
  for (let row = 0; row < height; row += step) {
    const y = row / height;
    const clothWidth = drapeWidthAt(y, progress) * half;
    context.drawImage(
      drapeTexture,
      0,
      Math.min(y * TEXTURE_HEIGHT, TEXTURE_HEIGHT - 1),
      TEXTURE_WIDTH,
      1,
      0,
      row,
      clothWidth / CLOTH_SHARE,
      step,
    );
  }
  const tied = clamp((progress - 0.82) / 0.18);
  if (tied > 0) {
    context.globalAlpha = tied;
    paintTieback(context, drapeWidthAt(TIE_HEIGHT, progress) * half, TIE_HEIGHT * height, scale);
    context.globalAlpha = 1;
  }
  mirror.context.drawImage(left, 0, 0, width, height, 0, 0, mirror.width, mirror.height);
}

const SWAGS = [
  { from: -0.09, to: 0.31, depth: 0.96 },
  { from: 0.69, to: 1.09, depth: 0.96 },
  { from: 0.29, to: 0.71, depth: 0.86 },
];

export function paintValance(canvas: HTMLCanvasElement) {
  const surface = prepare(canvas);
  if (!surface) return;
  swagTexture ??= paintTexture(TEXTURE_WIDTH, TEXTURE_HEIGHT * 2, swagColour);
  const { context, width, height } = surface;
  for (const { from, to, depth } of SWAGS) {
    const start = Math.round(from * width);
    const end = Math.round(to * width);
    for (let column = Math.max(start, 0); column < Math.min(end, width); column += 1) {
      const across = (column - start) / (end - start);
      const hang = 0.14 + 0.86 * (4 * across * (1 - across)) ** 0.92;
      context.drawImage(
        swagTexture,
        Math.min(across * TEXTURE_WIDTH, TEXTURE_WIDTH - 1),
        0,
        1,
        TEXTURE_HEIGHT * 2,
        column,
        0,
        1,
        hang * depth * height,
      );
    }
  }
}
