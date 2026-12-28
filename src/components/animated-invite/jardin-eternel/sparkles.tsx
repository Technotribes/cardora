import type { CSSProperties } from "react";
import styles from "./jardin-eternel.module.css";

type Zone = "side" | "band" | "aisle" | "foot";

interface SparkleSpot {
  zone: Zone;
  style: CSSProperties;
  shape: "star" | "dot" | "petal";
}

const LAYOUTS: Record<"section" | "hero", [Zone, number][]> = {
  section: [
    ["side", 18],
    ["band", 8],
  ],
  hero: [
    ["aisle", 16],
    ["foot", 12],
  ],
};

function createRandom(key: string) {
  let state = 7;
  for (const letter of key) state = (state * 31 + letter.charCodeAt(0)) % 233280;
  return () => {
    state = (state * 9301 + 49297) % 233280;
    return state / 233280;
  };
}

function buildSpots(key: string, layout: keyof typeof LAYOUTS): SparkleSpot[] {
  const random = createRandom(key);
  return LAYOUTS[layout].flatMap(([zone, count]) =>
    Array.from({ length: count }, (_, index): SparkleSpot => {
      const along = (index + 0.15 + random() * 0.7) / count;
      const isLeft = index % 2 === 0;
      const shape = index % 5 === 3 ? "petal" : index % 3 === 1 ? "dot" : "star";
      const size = shape === "dot" ? 3 + random() * 3 : 9 + random() * 13;
      const position: Record<Zone, CSSProperties> = {
        side: {
          [isLeft ? "left" : "right"]: `calc(${(1 + random() * 13).toFixed(1)}% * var(--spread))`,
          top: `${(along * 96).toFixed(1)}%`,
        },
        band: {
          left: `${(3 + along * 92).toFixed(1)}%`,
          [isLeft ? "top" : "bottom"]: `${(0.5 + random() * 1.8).toFixed(2)}rem`,
        },
        aisle: {
          [isLeft ? "left" : "right"]: `${(19 + random() * 13).toFixed(1)}%`,
          top: `${(20 + along * 58).toFixed(1)}%`,
        },
        foot: {
          left: `${(18 + along * 64).toFixed(1)}%`,
          bottom: `${(3 + random() * 11).toFixed(1)}%`,
        },
      };
      return {
        zone,
        shape,
        style: {
          ...position[zone],
          width: `${size.toFixed(1)}px`,
          animationDelay: `${(-random() * 6).toFixed(2)}s`,
          animationDuration: `${(3.5 + random() * 3).toFixed(2)}s`,
        },
      };
    }),
  );
}

const SHAPES = {
  star: <path d="M10 0C10.6 6.4 13.6 9.4 20 10C13.6 10.6 10.6 13.6 10 20C9.4 13.6 6.4 10.6 0 10C6.4 9.4 9.4 6.4 10 0Z" fill="#c3a05f" />,
  dot: <circle cx={10} cy={10} r={10} fill="#cdb27b" />,
  petal: <path d="M3 17C0 8 8 1 18 2C19 12 12 20 3 17Z" fill="#e2bcb4" stroke="#c99a92" strokeWidth={0.8} />,
};

export function Sparkles({
  seed,
  layout = "section",
}: {
  seed: string;
  layout?: keyof typeof LAYOUTS;
}) {
  return (
    <div className={styles.sparkles} aria-hidden="true">
      {buildSpots(seed, layout).map((spot, index) => (
        <svg
          key={index}
          viewBox="0 0 20 20"
          className={styles.sparkle}
          data-zone={spot.zone}
          style={spot.style}
          focusable="false"
        >
          {SHAPES[spot.shape]}
        </svg>
      ))}
    </div>
  );
}
