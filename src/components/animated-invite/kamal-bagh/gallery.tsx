import Image from "next/image";
import type { DarbarContent } from "../royal-darbar/invite-content";
import { artworkSource } from "./garden-art";
import { GoldDivider } from "./ornaments";
import { Reveal, StaggeredItem } from "./reveal";
import styles from "./kamal-bagh.module.css";

interface Photograph {
  source: string;
  label: string;
}

const SAMPLE_PICTURES: Photograph[] = [
  { source: artworkSource("elephant"), label: "Illustration of an elephant beside a lotus pond" },
  { source: artworkSource("palace-portrait"), label: "Illustration of the garden palace" },
  { source: artworkSource("aisle"), label: "Illustration of the flower-lined wedding aisle" },
  { source: artworkSource("garden-portrait"), label: "Illustration of a bridge between two pavilions" },
];

function choosePictures(content: DarbarContent, isDemo: boolean): Photograph[] {
  if (content.gallery.length === 0) return isDemo ? SAMPLE_PICTURES : [];
  return content.gallery.map((source, index) => ({
    source,
    label: `Photograph ${index + 1} of ${content.partnerOne} and ${content.partnerTwo}`,
  }));
}

function Print({ picture, sizes }: { picture: Photograph; sizes: string }) {
  return (
    <div className={styles.print}>
      <div>
        <Image src={picture.source} alt={picture.label} fill unoptimized sizes={sizes} />
      </div>
    </div>
  );
}

export function GardenGallery({ content, isDemo }: { content: DarbarContent; isDemo: boolean }) {
  const [featured, ...supporting] = choosePictures(content, isDemo);
  if (!featured) return null;
  return (
    <section className={`${styles.section} ${styles.cream}`}>
      <Reveal className={styles.wide}>
        <h2 className={styles.heading}>Moments together</h2>
        <GoldDivider className={styles.divider} />
        <div className={styles.featured}>
          <Print picture={featured} sizes="(min-width: 768px) 860px, 90vw" />
        </div>
        {supporting.length > 0 && (
          <ul className={styles.prints} data-count={Math.min(supporting.length, 4)}>
            {supporting.map((picture, index) => (
              <StaggeredItem key={`${index}-${picture.source}`} index={index}>
                <Print picture={picture} sizes="(min-width: 768px) 280px, 45vw" />
              </StaggeredItem>
            ))}
          </ul>
        )}
      </Reveal>
    </section>
  );
}
