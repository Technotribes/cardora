import { Crest } from "./ornaments";
import { Gate } from "./opening-cover";
import styles from "./jardin-eternel.module.css";

const SAMPLE_INITIALS: [string, string] = ["J", "A"];

export function CoverThumbnail() {
  return (
    <div className={styles.thumbnail}>
      <Gate side="left" />
      <Gate side="right" />
      <Crest initials={SAMPLE_INITIALS} className={styles.thumbnailCrest} />
    </div>
  );
}
