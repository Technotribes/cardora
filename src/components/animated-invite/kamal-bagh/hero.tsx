"use client";

import { useEffect, useState, type AnimationEvent } from "react";
import type { DarbarContent } from "../royal-darbar/invite-content";
import { GardenArt } from "./garden-art";
import { GoldDivider } from "./ornaments";
import styles from "./kamal-bagh.module.css";

export type OpeningPhase = "waiting" | "opening" | "settled";

export function nameSize({ partnerOne, partnerTwo }: DarbarContent) {
  const words = `${partnerOne} ${partnerTwo}`.split(/\s+/);
  const longestWord = Math.max(...words.map((word) => word.length));
  const longestName = Math.max(partnerOne.length, partnerTwo.length);
  if (longestWord > 12 || longestName > 24) return "small";
  return longestWord > 9 || longestName > 14 ? "medium" : "large";
}

export function useOpening() {
  const [phase, setPhase] = useState<OpeningPhase>("waiting");
  const [run, setRun] = useState(0);

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    setPhase((current) => (current === "waiting" ? "opening" : current));
    return () => {
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  return {
    phase,
    run,
    settle: () => setPhase("settled"),
    replay: () => {
      window.scrollTo({ top: 0, behavior: "instant" });
      setRun((previous) => previous + 1);
      setPhase("opening");
    },
  };
}

function FallingPetals() {
  return (
    <div className={styles.petals} aria-hidden="true">
      {Array.from({ length: 16 }, (_, index) => (
        <span key={index}>
          <svg viewBox="0 0 20 28">
            <path d="M10 1C18 9 18 20 10 27C2 20 2 9 10 1Z" />
          </svg>
        </span>
      ))}
    </div>
  );
}

interface HeroProps {
  content: DarbarContent;
  phase: OpeningPhase;
  onSettle: () => void;
}

export function Hero({ content, phase, onSettle }: HeroProps) {
  function settleAfterLastStep(event: AnimationEvent) {
    if (event.target === event.currentTarget) onSettle();
  }

  return (
    <section className={styles.hero} data-phase={phase}>
      <div className={styles.garlandLeft}>
        <GardenArt name="garland" />
      </div>
      <div className={styles.garlandRight}>
        <GardenArt name="garland" />
      </div>
      <FallingPetals />
      <div className={styles.heroCopy}>
        <p className={styles.heroHeading}>{content.heading}</p>
        <h1 className={styles.names} data-size={nameSize(content)}>
          <span className={styles.firstName}>{content.partnerOne}</span>{" "}
          <span className={styles.ampersand}>&amp;</span>{" "}
          <span className={styles.secondName}>{content.partnerTwo}</span>
        </h1>
        <div className={styles.heroClose} onAnimationEnd={settleAfterLastStep}>
          <GoldDivider className={styles.divider} />
          {content.dateText && <p className={styles.heroDate}>{content.dateText}</p>}
        </div>
      </div>
      <div className={styles.heroScene} aria-hidden="true">
        <div className={styles.palace}>
          <GardenArt name="palace" />
        </div>
      </div>
      <div className={styles.templeStage} aria-hidden="true">
        <div className={styles.temple}>
          <GardenArt name="temple" />
        </div>
      </div>
      {phase !== "settled" && (
        <button type="button" className={styles.skip} onClick={onSettle}>
          Skip intro
        </button>
      )}
    </section>
  );
}
