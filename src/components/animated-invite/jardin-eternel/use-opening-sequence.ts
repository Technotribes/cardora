"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { gsap } from "@/lib/gsap-setup";
import { paintDrapes } from "./cloth-painter";

type OpeningPhase = "closed" | "opening" | "settled";

function setDrapeProgress(root: HTMLElement, progress: number) {
  const scene = root.querySelector<HTMLElement>("[data-drapery]");
  if (scene) paintDrapes(scene, progress);
}

export function useOpeningSequence(
  rootRef: RefObject<HTMLDivElement | null>,
  contentRef: RefObject<HTMLElement | null>,
) {
  const [phase, setPhase] = useState<OpeningPhase>("closed");
  const [isReady, setIsReady] = useState(false);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const settle = useCallback(() => {
    timelineRef.current?.kill();
    timelineRef.current = null;
    const root = rootRef.current;
    if (root) {
      setDrapeProgress(root, 1);
      gsap.set(root.querySelectorAll("[data-hero-item], [data-valance]"), {
        clearProps: "opacity,visibility,transform",
      });
    }
    setPhase("settled");
  }, [rootRef]);

  const finish = useCallback(() => {
    settle();
    requestAnimationFrame(() => contentRef.current?.focus({ preventScroll: true }));
  }, [contentRef, settle]);

  const open = useCallback(() => {
    const root = rootRef.current;
    if (!root || timelineRef.current) return;
    if (prefersReducedMotion) {
      finish();
      return;
    }

    window.scrollTo({ top: 0, behavior: "instant" });
    setPhase("opening");
    setDrapeProgress(root, 0);

    const select = gsap.utils.selector(root);
    const drape = { progress: 0 };
    gsap.set(select("[data-hero-item]"), { autoAlpha: 0 });

    timelineRef.current = gsap
      .timeline({ onComplete: finish })
      .to(select("[data-crest]"), { autoAlpha: 0, scale: 0.94, duration: 0.6, ease: "power2.in" }, 0)
      .to(select("[data-gate-shade]"), { opacity: 0.55, duration: 1.9, ease: "power1.in" }, 0.45)
      .to(select("[data-gate='left']"), { rotateY: 82, xPercent: -16, duration: 2, ease: "power2.inOut" }, 0.45)
      .to(select("[data-gate='right']"), { rotateY: -82, xPercent: 16, duration: 2, ease: "power2.inOut" }, 0.45)
      .to(select("[data-gate]"), { autoAlpha: 0, duration: 0.25 }, 2.3)
      .fromTo(select("[data-valance]"), { scaleY: 1.4 }, { scaleY: 1, duration: 2.1, ease: "power2.inOut" }, 2)
      .to(
        drape,
        {
          progress: 1,
          duration: 2.3,
          ease: "none",
          onUpdate: () => setDrapeProgress(root, drape.progress),
        },
        2,
      )
      .fromTo(
        select("[data-hero-item]"),
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.14, ease: "power2.out" },
        3.7,
      );
  }, [finish, prefersReducedMotion, rootRef]);

  const replay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setPhase("closed");
  }, []);

  useEffect(() => {
    setIsReady(true);
    return () => {
      timelineRef.current?.kill();
      timelineRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) settle();
  }, [prefersReducedMotion, settle]);

  useEffect(() => {
    if (phase === "settled") return;
    const { style } = document.documentElement;
    const previousOverflow = style.overflow;
    style.overflow = "hidden";
    return () => {
      style.overflow = previousOverflow;
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "opening") return;
    const settleWhenHidden = () => {
      if (document.hidden) settle();
    };
    document.addEventListener("visibilitychange", settleWhenHidden);
    return () => document.removeEventListener("visibilitychange", settleWhenHidden);
  }, [phase, settle]);

  return {
    phase,
    isBlocked: isReady && phase !== "settled",
    canReplay: !prefersReducedMotion,
    open,
    replay,
  };
}
