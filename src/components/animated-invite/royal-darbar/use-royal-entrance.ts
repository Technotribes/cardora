"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { gsap } from "@/lib/gsap-setup";

type EntrancePhase = "closed" | "opening" | "settled";

const REVEALED_PARTS = "[data-bloom], [data-name], [data-hero-line], [data-hero-scene]";

export function useRoyalEntrance(
  rootRef: RefObject<HTMLDivElement | null>,
  contentRef: RefObject<HTMLElement | null>,
) {
  const [phase, setPhase] = useState<EntrancePhase>("closed");
  const [isReady, setIsReady] = useState(false);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const settle = useCallback(() => {
    timelineRef.current?.kill();
    timelineRef.current = null;
    const root = rootRef.current;
    if (root) {
      gsap.set(root.querySelectorAll(REVEALED_PARTS), {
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

    const select = gsap.utils.selector(root);
    gsap.set(select(REVEALED_PARTS), { autoAlpha: 0 });

    timelineRef.current = gsap
      .timeline({ onComplete: finish })
      .to(select("[data-seal]"), { autoAlpha: 0, scale: 0.92, duration: 0.45, ease: "power2.in" }, 0)
      .to(select("[data-leaf='left']"), { rotateY: 80, duration: 1.7, ease: "power2.inOut" }, 0.3)
      .to(select("[data-leaf='right']"), { rotateY: -80, duration: 1.7, ease: "power2.inOut" }, 0.3)
      .to(select("[data-stage]"), { scale: 2.5, duration: 1.9, ease: "power2.in" }, 1)
      .to(select("[data-cover]"), { opacity: 0, duration: 0.9, ease: "power1.inOut" }, 1.95)
      .fromTo(
        select("[data-bloom]"),
        { autoAlpha: 0, scale: 0.6 },
        { autoAlpha: 1, scale: 1, duration: 1.4, ease: "power2.out" },
        2.4,
      )
      .fromTo(
        select("[data-name]"),
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.2, ease: "power2.out" },
        2.6,
      )
      .fromTo(
        select("[data-hero-scene]"),
        { autoAlpha: 0, yPercent: 9 },
        { autoAlpha: 1, yPercent: 0, duration: 1.8, ease: "power2.out" },
        3.6,
      )
      .fromTo(
        select("[data-hero-line]"),
        { autoAlpha: 0, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power2.out" },
        4.3,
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
    skip: finish,
    replay,
  };
}
