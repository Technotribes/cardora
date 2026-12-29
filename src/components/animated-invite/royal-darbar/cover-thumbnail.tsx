import { InitialsSeal } from "./ornaments";
import { PalaceDoorway } from "./palace-cover";
import styles from "./royal-darbar.module.css";

const SAMPLE_INITIALS: [string, string] = ["A", "M"];

export function RoyalDarbarThumbnail() {
  return (
    <div className={styles.thumbnail}>
      <div className={styles.thumbnailStage}>
        <PalaceDoorway isThumbnail />
      </div>
      <InitialsSeal initials={SAMPLE_INITIALS} className={styles.thumbnailSeal} />
    </div>
  );
}
