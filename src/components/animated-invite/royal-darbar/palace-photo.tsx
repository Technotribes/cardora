const FOLDER = "/templates/royal-darbar";
const PORTRAIT_SCREEN = "(max-aspect-ratio: 3/4)";

interface PalacePhotoProps {
  name: string;
  portraitName?: string;
  className?: string;
  width: number;
  height: number;
  isLazy?: boolean;
  isBackground?: boolean;
}

export function photoSource(name: string) {
  return `${FOLDER}/${name}.webp`;
}

export function PalacePhoto({
  name,
  portraitName,
  className,
  width,
  height,
  isLazy,
  isBackground,
}: PalacePhotoProps) {
  return (
    <picture>
      {portraitName && <source media={PORTRAIT_SCREEN} srcSet={photoSource(portraitName)} />}
      <img
        src={photoSource(name)}
        alt=""
        width={width}
        height={height}
        loading={isLazy ? "lazy" : "eager"}
        fetchPriority={isBackground ? "low" : undefined}
        decoding="async"
        draggable={false}
        className={className}
      />
    </picture>
  );
}
