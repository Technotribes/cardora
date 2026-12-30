import styles from "./kamal-bagh.module.css";

const ARTWORK = {
  palace: { width: 2400, height: 867, hasPortrait: true },
  garden: { width: 2200, height: 825, hasPortrait: true },
  elephant: { width: 2200, height: 894, hasPortrait: true },
  temple: { width: 900, height: 949, hasPortrait: false },
  aisle: { width: 1200, height: 1136, hasPortrait: false },
  mandap: { width: 1200, height: 1050, hasPortrait: false },
  garland: { width: 720, height: 667, hasPortrait: false },
  sprig: { width: 480, height: 188, hasPortrait: false },
} as const;

export type ArtworkName = keyof typeof ARTWORK;

export function artworkSource(name: string) {
  return `/templates/kamal-bagh/${name}.webp`;
}

interface GardenArtProps {
  name: ArtworkName;
  className?: string;
  isLazy?: boolean;
}

export function GardenArt({ name, className, isLazy }: GardenArtProps) {
  const { width, height, hasPortrait } = ARTWORK[name];
  return (
    <picture className={styles.picture}>
      {hasPortrait && (
        <source media="(max-width: 599px)" srcSet={artworkSource(`${name}-portrait`)} />
      )}
      <img
        src={artworkSource(name)}
        alt=""
        width={width}
        height={height}
        loading={isLazy ? "lazy" : "eager"}
        decoding="async"
        draggable={false}
        className={className}
      />
    </picture>
  );
}
