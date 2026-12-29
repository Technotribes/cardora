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
      .to(select("[data-seal]"), { scale: 0.95, duration: 0.14, ease: "power2.out" }, 0)
      .to(select("[data-seal]"), { autoAlpha: 0, duration: 0.4, ease: "power1.in" }, 0.12)
      .to(select("[data-leaf='left']"), { rotateY: 1.6, duration: 0.16, ease: "power3.out" }, 0.42)
      .to(select("[data-leaf='right']"), { rotateY: -1.1, duration: 0.18, ease: "power3.out" }, 0.45)
      .to(select("[data-light]"), { opacity: 1, duration: 2.2, ease: "power1.inOut" }, 0.45)
      .to(select("[data-leaf='left']"), { rotateY: 84, duration: 2.5, ease: "power2.inOut" }, 0.62)
      .to(select("[data-leaf='right']"), { rotateY: -81, duration: 2.6, ease: "power2.inOut" }, 0.76)
      .to(select("[data-leaf-shade]"), { opacity: 0.62, duration: 2.4, ease: "power2.inOut" }, 0.66)
      .to(select("[data-stage]"), { scale: 3.6, duration: 2.4, ease: "power2.in" }, 1.25)
      .to(select("[data-beyond]"), { scale: 1, duration: 2.4, ease: "power2.in" }, 1.25)
      .set(select("[data-haze]"), { scale: 0.45 }, 0)
      .to(select("[data-haze]"), { opacity: 1, scale: 3.4, duration: 1.25, ease: "power2.in" }, 2.25)
      .to(select("[data-cover]"), { opacity: 0, duration: 0.7, ease: "power1.inOut" }, 3.45)
      .fromTo(
        select("[data-bloom]"),
        { autoAlpha: 0, scale: 0.7 },
        { autoAlpha: 1, scale: 1, duration: 1.4, ease: "power2.out" },
        3.4,
      )
      .fromTo(
        select("[data-name]"),
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 1, stagger: 0.18, ease: "power2.out" },
        3.65,
      )
      .fromTo(
        select("[data-hero-scene]"),
        { autoAlpha: 0, scale: 1.05 },
        { autoAlpha: 1, scale: 1, duration: 2.2, ease: "power2.out" },
        4.2,
      )
      .fromTo(
        select("[data-hero-line]"),
        { autoAlpha: 0, y: 8 },
        { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "power2.out" },
        4.8,
      );

    select<HTMLElement>("[data-dust]").forEach((speck) => {
      const start = 1.1 + Number(speck.dataset.delay);
      timelineRef.current
        ?.to(speck, { opacity: 0.75, duration: 0.6, ease: "power1.inOut" }, start)
        .to(speck, { x: Number(speck.dataset.dust), y: -26, duration: 2.2, ease: "none" }, start);
    });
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
