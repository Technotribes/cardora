import { Crest, GateVine } from "./ornaments";
import styles from "./jardin-eternel.module.css";

interface OpeningCoverProps {
  initials: [string, string];
  isOpening: boolean;
  onOpen: () => void;
}

export function Gate({ side }: { side: "left" | "right" }) {
  return (
    <div
      className={`${styles.gate} ${side === "left" ? styles.gateLeft : styles.gateRight}`}
      data-gate={side}
      aria-hidden="true"
    >
      <div className={styles.gateFace}>
        <div className={styles.gateArch} />
        <GateVine className={styles.gateVine} />
      </div>
      <div className={styles.gateShade} data-gate-shade />
    </div>
  );
}

export function OpeningCover({ initials, isOpening, onOpen }: OpeningCoverProps) {
  return (
    <div className={styles.cover}>
      <Gate side="left" />
      <Gate side="right" />
      <button
        type="button"
        className={styles.coverButton}
        onClick={onOpen}
        disabled={isOpening}
        aria-label="Open invitation"
      >
        <span className={styles.crestGroup} data-crest>
          <Crest initials={initials} className={styles.crest} />
          <span className={styles.coverTag}>Open</span>
        </span>
      </button>
    </div>
  );
}
