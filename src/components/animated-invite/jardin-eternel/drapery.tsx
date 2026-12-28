"use client";

import { useEffect, useRef } from "react";
import { paintDrapes, paintValance } from "./cloth-painter";
import { SwagRosette } from "./ornaments";
import styles from "./jardin-eternel.module.css";

export function Drapery() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const swagRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const swags = swagRef.current;
    if (!scene || !swags) return;
    const observer = new ResizeObserver(() => {
      const drape = scene.querySelector<HTMLCanvasElement>("[data-drape='left']");
      paintDrapes(scene, Number(drape?.dataset.progress ?? 1));
      paintValance(swags);
    });
    observer.observe(scene);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sceneRef} className={styles.drapery} data-drapery aria-hidden="true">
      <canvas className={styles.drapeLeft} data-drape="left" />
      <canvas className={styles.drapeRight} data-drape="right" />
      <div className={styles.valance} data-valance>
        <canvas ref={swagRef} />
        <SwagRosette className={styles.rosetteLeft} />
        <SwagRosette className={styles.rosetteRight} />
      </div>
    </div>
  );
}
