import { InitialsSeal } from "./ornaments";
import { PalacePhoto } from "./palace-photo";
import styles from "./royal-darbar.module.css";

interface PalaceCoverProps {
  initials: [string, string];
  isOpening: boolean;
  onOpen: () => void;
}

const DUST = [
  { left: 43, top: 70, size: 3, delay: 0, drift: 14 },
  { left: 46, top: 58, size: 2, delay: 0.5, drift: -10 },
  { left: 48, top: 76, size: 4, delay: 0.2, drift: 18 },
  { left: 49, top: 49, size: 2, delay: 0.9, drift: -14 },
  { left: 51, top: 66, size: 3, delay: 0.4, drift: 12 },
  { left: 52, top: 81, size: 2, delay: 0.1, drift: -16 },
  { left: 54, top: 60, size: 3, delay: 0.7, drift: 10 },
  { left: 56, top: 73, size: 2, delay: 0.3, drift: -12 },
  { left: 57, top: 52, size: 2, delay: 1, drift: 15 },
];

function DoorLeaf() {
  return (
    <>
      <PalacePhoto name="door-leaf" width={408} height={1620} className={styles.leafArt} />
      <span className={styles.leafShade} data-leaf-shade />
    </>
  );
}

export function PalaceDoorway({ isThumbnail = false }: { isThumbnail?: boolean }) {
  return (
    <>
      <div className={styles.threshold}>
        {!isThumbnail && (
          <div className={styles.beyond} data-beyond>
            <PalacePhoto name="palace-portrait" width={1200} height={1000} />
          </div>
        )}
      </div>
      <div className={styles.doors}>
        <div className={styles.leafLeft} data-leaf="left">
          <DoorLeaf />
        </div>
        <div className={styles.leafRight} data-leaf="right">
          <DoorLeaf />
        </div>
      </div>
      {isThumbnail ? (
        <PalacePhoto name="entrance-small" width={1200} height={675} className={styles.wall} isLazy />
      ) : (
        <PalacePhoto
          name="entrance"
          portraitName="entrance-portrait"
          width={2400}
          height={1350}
          className={`${styles.wall} ${styles.coverWall}`}
        />
      )}
    </>
  );
}

export function PalaceCover({ initials, isOpening, onOpen }: PalaceCoverProps) {
  return (
    <div className={styles.cover} data-cover>
      <div className={styles.stage} data-stage aria-hidden="true">
        <PalaceDoorway />
        <div className={styles.lightSpill} data-light />
        <div className={styles.doorGlow} data-light />
        {DUST.map(({ left, top, size, delay, drift }) => (
          <span
            key={`${left}-${top}`}
            className={styles.dust}
            data-dust={drift}
            data-delay={delay}
            style={{ left: `${left}%`, top: `${top}%`, width: size, height: size }}
          />
        ))}
      </div>
      <div className={styles.haze} data-haze aria-hidden="true" />
      <button
        type="button"
        className={styles.coverButton}
        onClick={onOpen}
        disabled={isOpening}
        aria-label="Open invitation"
      >
        <span className={styles.sealGroup} data-seal>
          <InitialsSeal initials={initials} className={styles.seal} />
          <span className={styles.coverTag}>Open</span>
        </span>
      </button>
    </div>
  );
}
