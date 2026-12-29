"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./royal-darbar.module.css";

export interface GalleryItem {
  id: string;
  label: string;
  picture: ReactNode;
}

export function Gallery({ items }: { items: GalleryItem[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const frameRef = useRef(0);
  const [active, setActive] = useState(items.length > 2 ? 1 : 0);

  const centreOn = useCallback((index: number, behavior: ScrollBehavior) => {
    const track = trackRef.current;
    const item = track?.children[index];
    if (!track || !(item instanceof HTMLElement)) return;
    track.scrollTo({
      left: item.offsetLeft + item.offsetWidth / 2 - track.clientWidth / 2,
      behavior,
    });
  }, []);

  useEffect(() => {
    centreOn(items.length > 2 ? 1 : 0, "instant");
  }, [centreOn, items.length]);

  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

  function trackCentre() {
    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      const track = trackRef.current;
      if (!track) return;
      const middle = track.scrollLeft + track.clientWidth / 2;
      let nearest = 0;
      let distance = Infinity;
      Array.from(track.children).forEach((child, index) => {
        if (!(child instanceof HTMLElement)) return;
        const gap = Math.abs(child.offsetLeft + child.offsetWidth / 2 - middle);
        if (gap < distance) {
          distance = gap;
          nearest = index;
        }
      });
      setActive(nearest);
    });
  }

  return (
    <div className={styles.gallery}>
      <ul
        ref={trackRef}
        className={styles.galleryTrack}
        onScroll={trackCentre}
        tabIndex={items.length > 1 ? 0 : undefined}
        aria-label="Gallery pictures"
      >
        {items.map((item, index) => (
          <li key={item.id} className={styles.galleryItem} data-active={index === active}>
            <figure className={styles.galleryFrame} aria-label={item.label}>
              <div>{item.picture}</div>
            </figure>
          </li>
        ))}
      </ul>
      {items.length > 1 && (
        <div className={styles.galleryControls}>
          <button
            type="button"
            onClick={() => centreOn(active - 1, "smooth")}
            disabled={active === 0}
            aria-label="Previous picture"
          >
            <ChevronLeft strokeWidth={1.5} />
          </button>
          <p aria-live="polite">
            {active + 1} of {items.length}
          </p>
          <button
            type="button"
            onClick={() => centreOn(active + 1, "smooth")}
            disabled={active === items.length - 1}
            aria-label="Next picture"
          >
            <ChevronRight strokeWidth={1.5} />
          </button>
        </div>
      )}
    </div>
  );
}
