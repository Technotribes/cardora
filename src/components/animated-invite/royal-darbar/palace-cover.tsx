import { DoorLeaf, EntranceWall } from "./entrance-art";
import { InitialsSeal } from "./ornaments";
import styles from "./royal-darbar.module.css";

interface PalaceCoverProps {
  initials: [string, string];
  isOpening: boolean;
  onOpen: () => void;
  onSkip: () => void;
}

export function PalaceDoorway() {
  return (
    <>
      <div className={styles.threshold} />
      <div className={styles.leafLeft} data-leaf="left">
        <DoorLeaf className={styles.leafArt} />
      </div>
      <div className={styles.leafRight} data-leaf="right">
        <DoorLeaf className={styles.leafArt} />
      </div>
      <EntranceWall className={styles.wall} />
    </>
  );
}

export function PalaceCover({ initials, isOpening, onOpen, onSkip }: PalaceCoverProps) {
  return (
    <div className={styles.cover} data-cover>
      <div className={styles.stage} data-stage aria-hidden="true">
        <PalaceDoorway />
      </div>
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
      {isOpening && (
        <button type="button" className={styles.skipButton} onClick={onSkip}>
          Skip intro
        </button>
      )}
    </div>
  );
}
