import { GardenArt } from "./garden-art";
import { GoldDivider } from "./ornaments";
import styles from "./kamal-bagh.module.css";

export function KamalBaghThumbnail() {
  return (
    <div className={styles.thumbnail}>
      <div className={styles.thumbnailGarland}>
        <GardenArt name="garland" isLazy />
      </div>
      <div className={styles.thumbnailGarlandRight}>
        <GardenArt name="garland" isLazy />
      </div>
      <div className={styles.thumbnailTemple}>
        <GardenArt name="temple" isLazy />
      </div>
      <p className={styles.thumbnailNames}>
        Kabir <span>&amp;</span> Ananya
      </p>
      <GoldDivider className={styles.thumbnailDivider} />
    </div>
  );
}
