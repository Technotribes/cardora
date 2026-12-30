"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";

const EASE = [0.22, 0.7, 0.25, 1] as const;

const MOVEMENTS = {
  rise: {
    hidden: { opacity: 0, y: 56 },
    shown: { opacity: 1, y: 0, transition: { duration: 1.1, ease: EASE } },
  },
  unfold: {
    hidden: { opacity: 0, clipPath: "inset(46% -4% 46% -4%)" },
    shown: {
      opacity: 1,
      clipPath: "inset(-4% -4% -4% -4%)",
      transition: { duration: 1.5, ease: EASE },
    },
  },
  fromLeft: {
    hidden: { opacity: 0, x: -48 },
    shown: { opacity: 1, x: 0, transition: { duration: 1.1, ease: EASE } },
  },
  fromRight: {
    hidden: { opacity: 0, x: 48 },
    shown: { opacity: 1, x: 0, transition: { duration: 1.1, ease: EASE } },
  },
} satisfies Record<string, Variants>;

type Movement = keyof typeof MOVEMENTS;

interface RevealProps {
  children: ReactNode;
  className?: string;
  movement?: Movement;
}

export function Reveal({ children, className, movement = "rise" }: RevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0, margin: "0px 0px -18% 0px" }}
    >
      <motion.div data-reveal className={className} variants={MOVEMENTS[movement]}>
        {children}
      </motion.div>
    </motion.div>
  );
}

export function StaggeredItem({ children, className, index }: {
  children: ReactNode;
  className?: string;
  index: number;
}) {
  return (
    <motion.li
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 64, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.95, delay: (index % 4) * 0.16, ease: EASE }}
    >
      {children}
    </motion.li>
  );
}

const CAMERA = {
  approach: { scale: [0.74, 1], y: [70, 0], opacity: [0, 1] },
  arise: { scale: [1, 1], y: [110, 0], opacity: [0, 1] },
  settle: { scale: [1.22, 1], y: [0, 0], opacity: [0.25, 1] },
};

export function ScrollScene({ children, className, camera }: {
  children: ReactNode;
  className?: string;
  camera: keyof typeof CAMERA;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end 0.98"] });
  const path = CAMERA[camera];
  const scale = useTransform(scrollYProgress, [0, 1], path.scale);
  const y = useTransform(scrollYProgress, [0, 1], path.y);
  const opacity = useTransform(scrollYProgress, [0, 0.5], path.opacity);

  return (
    <div ref={ref} className={className}>
      <motion.div data-reveal style={{ scale, y, opacity, transformOrigin: "50% 100%" }}>
        {children}
      </motion.div>
    </div>
  );
}
