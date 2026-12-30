"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  MapPin,
  Calendar,
  Clock,
  Heart,
  ChevronDown,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { RsvpModal } from "@/components/rsvp/rsvp-modal";
import { useCountdown } from "@/hooks/use-countdown";
import { getStoryWording } from "@/lib/templates/story-wording";
import { buildStoryContent, noteIcon } from "../../story-invite/invite-content";
import { CouplePhoto } from "../../story-invite/couple-photo";
import { useInviteMusic } from "../../story-invite/use-invite-music";
import { CardoraWatermark } from "../../shared/cardora-watermark";
import type { TemplateProps } from "../../types";
import {
  AnimatedCouple,
  FloatingPetals,
  FloralArch,
  INJECTED_CSS,
  SparkleField,
} from "../../maharani/artwork";

const WORDING = getStoryWording("the-maharani")!;

function GoldDivider() {
  return (
    <div className="flex items-center justify-center gap-3 py-1">
      <div className="maharani-shimmer-line h-px w-14" />
      <span
        className="text-[11px] text-[#B8960A]/55"
        style={{ animation: "maharani-glow-pulse 3s ease-in-out infinite" }}
      >
        ✦
      </span>
      <div className="maharani-shimmer-line h-px w-14" />
    </div>
  );
}

function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-12 text-center">
      <p
        className="text-[11px] font-medium tracking-[0.4em] text-[#B8960A]/65 uppercase"
        style={{ fontFamily: "var(--font-cinzel)" }}
      >
        {label}
      </p>
      <GoldDivider />
      <h2
        className="maharani-shimmer-text mt-3 inline-block text-3xl md:text-4xl"
        style={{ fontFamily: "var(--font-great-vibes)" }}
      >
        {title}
      </h2>
    </div>
  );
}

function ParallaxSection({
  children,
  className,
  speed = 0.1,
}: {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [30 * speed * 100, -30 * speed * 100],
  );

  return (
    <motion.section ref={ref} className={className} style={{ y }}>
      {children}
    </motion.section>
  );
}

const EVENT_STYLES = [
  {
    pattern: /haldi|turmeric/i,
    accent: "#C8960A",
    iconBg: "from-[#FFF8E0] to-[#FFEFB8]",
    icon: "M12 3 Q14 7 12 11 Q10 7 12 3Z M8 6 Q10 4 12 8 Q10 10 8 6Z M16 6 Q14 4 12 8 Q14 10 16 6Z M10 11 L10 18 M14 11 L14 18 M8 18 L16 18",
  },
  {
    pattern: /mehendi|mehndi|henna/i,
    accent: "#4A7A35",
    iconBg: "from-[#EEF6E8] to-[#D8EAD0]",
    icon: "M12 2 Q16 5 16 10 Q14 14 12 16 Q10 14 8 10 Q8 5 12 2Z M12 5 L12 14 M10 7 L8 5 M14 7 L16 5 M10 10 L7 9 M14 10 L17 9",
  },
  {
    pattern: /sangeet|music|dance|garba|dholki/i,
    accent: "#B07060",
    iconBg: "from-[#FFF0EC] to-[#FFE0D8]",
    icon: "M6 4 L6 14 Q6 18 10 18 Q12 18 12 16 L12 8 M12 8 Q12 6 14 6 Q16 6 16 8 L16 16 Q16 18 18 18 M4 8 L8 8 M14 12 L18 12",
  },
  {
    pattern: /reception|dinner|party|walima/i,
    accent: "#8B7355",
    iconBg: "from-[#F8F2EA] to-[#EDE4D8]",
    icon: "M12 2 L14 8 L20 8 L15 12 L17 18 L12 14 L7 18 L9 12 L4 8 L10 8Z",
  },
];
const DEFAULT_EVENT_STYLE = {
  accent: "#D4AF37",
  iconBg: "from-[#FFF8EA] to-[#FFEFC8]",
  icon: "M12 6 Q12 2 8 2 Q4 2 4 6 Q4 12 12 18 Q20 12 20 6 Q20 2 16 2 Q12 2 12 6Z",
};

function eventStyle(name: string) {
  return (
    EVENT_STYLES.find(({ pattern }) => pattern.test(name)) ??
    DEFAULT_EVENT_STYLE
  );
}

const SHERWANI_ICON =
  "M8 4 L12 2 L16 4 L16 10 Q16 14 12 16 Q8 14 8 10Z M8 10 L4 28 L12 24 L20 28 L16 10 M10 6 L14 6";
const LEHENGA_ICON =
  "M8 6 Q12 2 16 6 L18 12 Q18 16 12 18 Q6 16 6 12Z M6 12 L2 28 Q12 26 22 28 L18 12 M4 22 Q12 20 20 22";

const MILESTONE_ICONS = [
  "M8 2 Q8 0 10 0 L14 0 Q16 0 16 2 L16 3 L8 3Z M6 4 L18 4 L18 6 Q18 14 12 18 Q6 14 6 6Z M11 14 L11 18 M9 18 L15 18",
  "M12 2 L13.5 8 L20 8 L15 12 L17 18 L12 14 L7 18 L9 12 L4 8 L10.5 8Z",
  "M12 6 Q12 2 8 2 Q4 2 4 6 Q4 12 12 18 Q20 12 20 6 Q20 2 16 2 Q12 2 12 6Z",
];

export default function MaharaniTemplate({ invite }: TemplateProps) {
  const content = useMemo(() => buildStoryContent(invite, WORDING), [invite]);
  const { chapters, events, gallery } = content;
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);
  const countdown = useCountdown(content.countdownTarget);
  const hasCountdown =
    countdown.days + countdown.hours + countdown.minutes + countdown.seconds >
    0;
  const milestones = [
    ...chapters
      .filter((step) => step.title && step.year)
      .slice(0, 2)
      .map((step) => ({ label: step.title, detail: step.year })),
    ...(content.dateLabel
      ? [{ label: "Forever", detail: content.dateLabel }]
      : []),
  ];
  const { scrollYProgress } = useScroll();
  const heroScale = useTransform(scrollYProgress, [0, 0.08], [1, 1.05]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [expandedEvent, setExpandedEvent] = useState<number | null>(null);
  const [isStoryRevealed, setIsStoryRevealed] = useState(false);
  const [isVenueRevealed, setIsVenueRevealed] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const {
    isPlaying: isMusicPlaying,
    toggle: toggleMusic,
    playUploadedTrack,
  } = useInviteMusic("warm", invite.musicUrl);
  const timersRef = useRef<number[]>([]);

  useEffect(() => () => timersRef.current.forEach(window.clearTimeout), []);

  const openEnvelope = () => {
    if (showConfetti) return;
    playUploadedTrack();
    setShowConfetti(true);
    timersRef.current = [
      window.setTimeout(() => setIsEnvelopeOpen(true), 600),
      window.setTimeout(() => setShowConfetti(false), 2500),
    ];
  };
  const toggleEvent = useCallback((index: number) => {
    setExpandedEvent((prev) => (prev === index ? null : index));
  }, []);

  if (!isEnvelopeOpen) {
    return (
      <>
        <style dangerouslySetInnerHTML={{ __html: INJECTED_CSS }} />
        <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#FFF8F0] via-[#FFF2E4] to-[#FFE8D0]">
          <AnimatePresence>
            {showConfetti && (
              <div className="pointer-events-none absolute inset-0 z-[100]">
                {Array.from({ length: 18 }).map((_, i) => {
                  const angle = (i / 18) * 360;
                  const rad = (angle * Math.PI) / 180;
                  const dist = 120 + (i % 3) * 40;
                  const colors = [
                    "#FF9BAA",
                    "#FFB0A0",
                    "#FFCCC0",
                    "#D4AF37",
                    "#FFB347",
                    "#E88090",
                  ];
                  return (
                    <motion.div
                      key={i}
                      className="absolute top-1/2 left-1/2 h-2 w-2 rounded-full"
                      style={{ background: colors[i % colors.length] }}
                      initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                      animate={{
                        x: Math.cos(rad) * dist,
                        y: Math.sin(rad) * dist + 40,
                        scale: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 1.2,
                        ease: "easeOut",
                        delay: i * 0.03,
                      }}
                    />
                  );
                })}
              </div>
            )}
          </AnimatePresence>

          <div className="absolute top-[25%] left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#D4AF37]/[0.05] blur-[80px]" />
          <div className="absolute top-[15%] left-[25%] h-32 w-32 rounded-full bg-[#FF9BAA]/[0.06] blur-[40px]" />
          <div className="absolute top-[20%] right-[25%] h-32 w-32 rounded-full bg-[#FFB347]/[0.04] blur-[35px]" />

          {[
            { l: 12, d: 15, delay: 0, c: "#FF9BAA" },
            { l: 55, d: 18, delay: 2, c: "#FFCCC0" },
            { l: 85, d: 14, delay: 4, c: "#FFB0A0" },
          ].map((p, i) => (
            <div
              key={i}
              className="absolute -top-3"
              style={{
                left: `${p.l}%`,
                animation: `maharani-drift ${p.d}s ease-in-out ${p.delay}s infinite`,
              }}
            >
              <svg viewBox="0 0 12 16" width={10} height={13}>
                <path
                  d="M6 0 Q10 4 10 10 Q8 14 6 16 Q4 14 2 10 Q2 4 6 0Z"
                  fill={p.c}
                  fillOpacity="0.4"
                />
              </svg>
            </div>
          ))}

          <motion.button
            onClick={openEnvelope}
            className="group relative cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <div
              className="relative"
              style={{
                animation: "maharani-envelope-glow 3s ease-in-out infinite",
              }}
            >
              <svg
                viewBox="0 0 200 150"
                className="h-[140px] w-auto md:h-[180px]"
                fill="none"
              >
                <rect
                  x="10"
                  y="40"
                  width="180"
                  height="105"
                  rx="6"
                  fill="#F5ECD4"
                  stroke="#B8960A"
                  strokeWidth="0.8"
                  strokeOpacity="0.20"
                />
                <path
                  d="M10 40 L100 95 L190 40"
                  fill="#F0E4C8"
                  stroke="#B8960A"
                  strokeWidth="0.6"
                  strokeOpacity="0.18"
                />
                <path
                  d="M10 40 L100 85 L190 40"
                  fill="#E8D8B8"
                  fillOpacity="0.30"
                />
                <circle
                  cx="100"
                  cy="95"
                  r="14"
                  fill="#9A3030"
                  fillOpacity="0.30"
                  stroke="#B8960A"
                  strokeWidth="0.5"
                  strokeOpacity="0.20"
                />
                <circle
                  cx="100"
                  cy="95"
                  r="9"
                  fill="#A04040"
                  fillOpacity="0.25"
                />
                <text
                  x="100"
                  y="99"
                  textAnchor="middle"
                  fill="#F0E4D0"
                  fillOpacity="0.50"
                  fontSize="8"
                  fontWeight="bold"
                  style={{ fontFamily: "serif" }}
                >
                  {content.monogram}
                </text>
                <line
                  x1="30"
                  y1="130"
                  x2="170"
                  y2="130"
                  stroke="#B8960A"
                  strokeWidth="0.3"
                  strokeOpacity="0.12"
                />
                <circle
                  cx="20"
                  cy="50"
                  r="2"
                  fill="#B8960A"
                  fillOpacity="0.10"
                />
                <circle
                  cx="180"
                  cy="50"
                  r="2"
                  fill="#B8960A"
                  fillOpacity="0.10"
                />
              </svg>
            </div>

            <motion.div
              className="mt-6 text-center"
              animate={{ y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <p
                className="text-[11px] font-medium tracking-[0.4em] text-[#6B4A28]/60 uppercase"
                style={{ fontFamily: "var(--font-cinzel)" }}
              >
                Tap to Open
              </p>
              <ChevronDown className="mx-auto mt-1 h-4 w-4 text-[#B8960A]/40" />
            </motion.div>
          </motion.button>

          <motion.div
            className="mt-8 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <p
              className="text-[11px] tracking-[0.5em] text-[#6B4A28]/40 uppercase"
              style={{ fontFamily: "var(--font-cinzel)" }}
            >
              The Wedding of
            </p>
            <p
              className="mt-2 max-w-[88vw] text-2xl break-words text-[#3A1A10]/60"
              style={{ fontFamily: "var(--font-great-vibes)" }}
            >
              {content.names}
            </p>
          </motion.div>
        </div>
      </>
    );
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: INJECTED_CSS }} />
      <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-b from-[#FFF8F0] via-[#FFF5EA] to-[#FFF0E0]">
        <FloatingPetals />

        <motion.div
          className="fixed top-0 right-0 left-0 z-[102] h-[2px] origin-left bg-gradient-to-r from-[#B8960A] to-[#D4AF37]"
          style={{ scaleX: scrollYProgress }}
        />

        <motion.section
          className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden"
          style={{ scale: heroScale }}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFF5EA] via-[#FFECD8] to-[#FFE0C8]" />
          <div className="absolute top-[25%] left-1/2 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-[#D4AF37]/[0.06] blur-[100px]" />
          <div className="absolute top-[15%] left-[20%] h-48 w-48 rounded-full bg-[#FF9BAA]/[0.08] blur-[60px]" />
          <div className="absolute top-[20%] right-[20%] h-48 w-48 rounded-full bg-[#FFB347]/[0.06] blur-[50px]" />
          <div className="absolute top-[20%] left-1/2 h-[300px] w-[2px] -translate-x-1/2 rotate-[15deg] bg-gradient-to-b from-[#D4AF37]/[0.08] to-transparent blur-[3px]" />
          <div className="absolute top-[18%] left-1/2 h-[320px] w-[2px] -translate-x-[calc(50%+40px)] rotate-[-12deg] bg-gradient-to-b from-[#D4AF37]/[0.06] to-transparent blur-[3px]" />
          <div className="absolute top-[22%] left-1/2 h-[280px] w-[2px] -translate-x-[calc(50%-40px)] rotate-[20deg] bg-gradient-to-b from-[#FFB347]/[0.05] to-transparent blur-[3px]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_40%,rgba(120,60,30,0.06)_100%)]" />

          <SparkleField />

          <FloralArch className="absolute top-[3%] left-1/2 h-[82%] w-auto max-w-[520px] -translate-x-1/2 md:h-[88%]" />

          <div
            className="absolute top-[6%] left-[4%] z-[6]"
            style={{ animation: "maharani-float 8s ease-in-out 0.5s infinite" }}
          >
            <svg
              viewBox="0 0 60 70"
              className="h-14 w-auto opacity-40 blur-[0.5px]"
              fill="none"
            >
              <circle
                cx="25"
                cy="22"
                r="14"
                fill="#E88090"
                fillOpacity="0.35"
              />
              <circle cx="25" cy="22" r="8" fill="#FF9BAA" fillOpacity="0.25" />
              <circle
                cx="40"
                cy="35"
                r="10"
                fill="#FFB0A0"
                fillOpacity="0.28"
              />
              <circle cx="15" cy="38" r="8" fill="#FFCCC0" fillOpacity="0.22" />
              <circle cx="30" cy="12" r="5" fill="#FFF5EA" fillOpacity="0.25" />
              <path
                d="M48 28 Q55 22 50 38 Q44 34 48 28Z"
                fill="#5A8A50"
                fillOpacity="0.22"
              />
              <path
                d="M8 30 Q2 24 12 20 Q14 28 8 30Z"
                fill="#6B9A5E"
                fillOpacity="0.18"
              />
            </svg>
          </div>
          <div
            className="absolute top-[5%] right-[4%] z-[6]"
            style={{ animation: "maharani-float 7s ease-in-out 1s infinite" }}
          >
            <svg
              viewBox="0 0 60 70"
              className="h-12 w-auto opacity-35 blur-[0.5px]"
              fill="none"
            >
              <circle
                cx="35"
                cy="22"
                r="14"
                fill="#FF8C6A"
                fillOpacity="0.30"
              />
              <circle cx="35" cy="22" r="8" fill="#FFD0B0" fillOpacity="0.22" />
              <circle
                cx="20"
                cy="35"
                r="10"
                fill="#E88090"
                fillOpacity="0.25"
              />
              <circle cx="45" cy="38" r="8" fill="#FFB0A0" fillOpacity="0.20" />
              <circle cx="30" cy="12" r="5" fill="#FFF0E0" fillOpacity="0.22" />
              <path
                d="M12 28 Q5 22 10 38 Q16 34 12 28Z"
                fill="#5A8A50"
                fillOpacity="0.20"
              />
            </svg>
          </div>
          <div
            className="absolute bottom-[18%] left-[3%] z-[6]"
            style={{ animation: "maharani-float 9s ease-in-out 2s infinite" }}
          >
            <svg
              viewBox="0 0 50 50"
              className="h-10 w-auto opacity-30"
              fill="none"
            >
              <circle
                cx="20"
                cy="20"
                r="12"
                fill="#E88090"
                fillOpacity="0.25"
              />
              <circle cx="20" cy="20" r="6" fill="#FFCCC0" fillOpacity="0.18" />
              <circle cx="35" cy="30" r="8" fill="#FFB0A0" fillOpacity="0.20" />
              <path
                d="M38 18 Q44 14 40 28 Q36 24 38 18Z"
                fill="#5A8A50"
                fillOpacity="0.18"
              />
            </svg>
          </div>
          <div
            className="absolute right-[3%] bottom-[20%] z-[6]"
            style={{
              animation: "maharani-float 8.5s ease-in-out 1.5s infinite",
            }}
          >
            <svg
              viewBox="0 0 50 50"
              className="h-10 w-auto opacity-30"
              fill="none"
            >
              <circle
                cx="30"
                cy="20"
                r="12"
                fill="#FFB0A0"
                fillOpacity="0.25"
              />
              <circle cx="30" cy="20" r="6" fill="#FF9BAA" fillOpacity="0.18" />
              <circle cx="15" cy="30" r="8" fill="#FFCCC0" fillOpacity="0.20" />
              <path
                d="M12 18 Q6 14 10 28 Q14 24 12 18Z"
                fill="#6B9A5E"
                fillOpacity="0.18"
              />
            </svg>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            style={{ opacity: heroOpacity }}
          >
            <div
              className="relative z-10"
              style={{ animation: "maharani-float 8s ease-in-out infinite" }}
            >
              {content.photo ? (
                <CouplePhoto
                  src={content.photo}
                  names={content.names}
                  className="h-[220px] w-[165px] rounded-t-full border-4 border-[#D4AF37]/40 shadow-lg md:h-[290px] md:w-[215px]"
                />
              ) : (
                <AnimatedCouple className="h-[200px] w-auto md:h-[260px]" />
              )}
            </div>
          </motion.div>

          <motion.div
            className="relative z-10 mt-2 flex flex-col items-center px-6 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            style={{ opacity: heroOpacity }}
          >
            <p
              className="text-[11px] font-medium tracking-[0.5em] text-[#6B4A28]/70 uppercase md:text-[10px]"
              style={{ fontFamily: "var(--font-cinzel)" }}
            >
              {content.heading}
            </p>
            <GoldDivider />
            <h1
              className="maharani-shimmer-text mt-1 inline-block max-w-[88vw] px-1 text-5xl leading-tight break-words md:text-7xl"
              style={{ fontFamily: "var(--font-great-vibes)" }}
            >
              {content.names}
            </h1>
            {content.dateLabel && (
              <div className="mt-3 flex items-center gap-3">
                <div className="maharani-shimmer-line h-px w-10 md:w-16" />
                <p
                  className="text-xs tracking-[0.15em] text-[#6B4A28]/75"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {[content.dateLabel, content.time]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                <div className="maharani-shimmer-line h-px w-10 md:w-16" />
              </div>
            )}
            <p
              className="mt-1.5 text-[11px] tracking-[0.1em] text-[#6B4A28]/50"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              {[content.venue, content.venueAddress]
                .filter(Boolean)
                .join(" · ")}
            </p>
          </motion.div>

          <motion.div
            className="absolute bottom-6"
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <div className="flex flex-col items-center gap-1 text-[#6B4A28]/40">
              <p
                className="text-[10px] tracking-[0.2em] uppercase"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Scroll
              </p>
              <div className="h-5 w-px bg-gradient-to-b from-[#8B6040]/20 to-transparent" />
            </div>
          </motion.div>
        </motion.section>

        {content.families.length > 0 && (
          <motion.section
            className="relative px-6 py-24 md:py-32"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mx-auto max-w-2xl text-center">
              <SectionHeading label="With Blessings Of" title="Our Families" />
              <div className="grid gap-10 md:auto-cols-fr md:grid-flow-col">
                {content.families.map((family, i) => (
                  <motion.div
                    key={family.side}
                    initial={{ opacity: 0, x: i === 0 ? -15 : 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="rounded-2xl border border-[#D4AF37]/8 bg-[#FFFBF5]/50 p-6"
                  >
                    <p
                      className="text-[11px] tracking-[0.3em] text-[#B8960A]/50 uppercase"
                      style={{ fontFamily: "var(--font-cinzel)" }}
                    >
                      {family.side}&apos;s Family
                    </p>
                    <div className="my-3 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/12 to-transparent" />
                    <p
                      className="text-lg text-[#3A1A10]/70"
                      style={{ fontFamily: "var(--font-great-vibes)" }}
                    >
                      {family.parents}
                    </p>
                    <p
                      className="mt-1 text-xs text-[#6B4A28]/45 italic"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      Proud parents of the {family.side.toLowerCase()}
                    </p>
                  </motion.div>
                ))}
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="mt-8 text-sm text-[#6B4A28]/45 italic"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                &ldquo;{content.invitationLine}&rdquo;
              </motion.p>
            </div>
          </motion.section>
        )}

        {hasCountdown && (
          <motion.section
            className="relative px-6 py-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mx-auto max-w-md text-center">
              <SectionHeading label="Save the Date" title="Counting the Days" />
              <div className="flex items-center justify-center gap-4">
                {[
                  { value: countdown.days, label: "Days" },
                  { value: countdown.hours, label: "Hours" },
                  { value: countdown.minutes, label: "Minutes" },
                ].map((unit, i) => (
                  <motion.div
                    key={unit.label}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="flex flex-col items-center"
                  >
                    <div className="flex h-16 w-16 max-w-full items-center justify-center rounded-xl border border-[#D4AF37]/12 bg-[#FFFBF5]/60">
                      <span
                        className="text-2xl font-bold text-[#3A1A10]/65"
                        style={{ fontFamily: "var(--font-playfair)" }}
                      >
                        {String(unit.value).padStart(2, "0")}
                      </span>
                    </div>
                    <p
                      className="mt-2 text-[11px] tracking-[0.2em] text-[#6B4A28]/45 uppercase"
                      style={{ fontFamily: "var(--font-montserrat)" }}
                    >
                      {unit.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {chapters.length > 0 && (
          <ParallaxSection
            className="relative px-6 py-24 md:py-32"
            speed={0.05}
          >
            <div className="mx-auto max-w-2xl text-center">
              <SectionHeading label="Our Story" title="Written in the Stars" />

              <AnimatePresence mode="wait">
                {!isStoryRevealed ? (
                  <motion.button
                    key="story-btn"
                    onClick={() => setIsStoryRevealed(true)}
                    className="group mx-auto flex flex-col items-center gap-3"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#B8960A]/15 bg-[#B8960A]/[0.04] transition-all group-hover:border-[#B8960A]/25 group-hover:bg-[#B8960A]/[0.08]">
                      <Heart className="h-5 w-5 text-[#B8960A]/50" />
                    </div>
                    <p
                      className="text-[11px] tracking-[0.3em] text-[#6B4A28]/50 uppercase"
                      style={{ fontFamily: "var(--font-montserrat)" }}
                    >
                      Tap to Read Our Story
                    </p>
                  </motion.button>
                ) : (
                  <motion.div
                    key="story-content"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="space-y-8"
                  >
                    {chapters.map((step, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: i % 2 === 0 ? -15 : 15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.15 }}
                        className="flex items-start gap-4 text-left"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#B8960A]/15 bg-[#B8960A]/[0.04]">
                          <span
                            className="text-[11px] font-bold text-[#B8960A]/55"
                            style={{ fontFamily: "var(--font-montserrat)" }}
                          >
                            {step.year ?? "♥"}
                          </span>
                        </div>
                        <div>
                          <h4
                            className="text-sm font-semibold text-[#3A1A10]/65"
                            style={{ fontFamily: "var(--font-playfair)" }}
                          >
                            {step.title}
                          </h4>
                          <p
                            className="mt-1 text-xs leading-relaxed whitespace-pre-line text-[#3A2418]/50"
                            style={{ fontFamily: "var(--font-cormorant)" }}
                          >
                            {step.text}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                    <Heart
                      className="mx-auto mt-4 h-5 w-5 text-[#B8960A]/42"
                      style={{
                        animation:
                          "maharani-glow-pulse 2.5s ease-in-out infinite",
                      }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </ParallaxSection>
        )}

        {events.length > 0 && (
          <>
            <section className="relative px-6 py-16">
              <SectionHeading label="The Celebrations" title="Wedding Events" />
            </section>

            <div className="mx-auto max-w-2xl px-6 pb-16">
              <div className="space-y-4">
                {events.map((event, i) => {
                  const isOpen = expandedEvent === i;
                  const look = eventStyle(event.name);
                  return (
                    <motion.div
                      key={`${event.name}-${i}`}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.4, delay: i * 0.08 }}
                    >
                      <button
                        aria-expanded={isOpen}
                        onClick={() => toggleEvent(i)}
                        className="group w-full overflow-hidden rounded-2xl border border-[#D4AF37]/10 bg-gradient-to-b from-[#FFFBF5] to-[#FFF5EA] text-left shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-all duration-300 hover:border-[#D4AF37]/18 hover:shadow-[0_6px_24px_rgba(180,140,60,0.06)]"
                      >
                        <div className="flex items-center justify-between p-5">
                          <div className="flex items-center gap-4">
                            <div
                              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border bg-gradient-to-b ${look.iconBg} transition-transform duration-300 group-hover:scale-105`}
                              style={{ borderColor: `${look.accent}20` }}
                            >
                              <svg
                                viewBox="0 0 24 20"
                                className="h-5 w-5"
                                fill="none"
                                stroke={look.accent}
                                strokeWidth="1.3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeOpacity="0.7"
                              >
                                <path d={look.icon} />
                              </svg>
                            </div>
                            <div>
                              <h3
                                className="text-xl text-[#3A1A10]"
                                style={{
                                  fontFamily: "var(--font-great-vibes)",
                                }}
                              >
                                {event.name}
                              </h3>
                              {event.note && (
                                <p
                                  className="mt-0.5 text-[11px] text-[#6B4A28]/55 italic"
                                  style={{
                                    fontFamily: "var(--font-cormorant)",
                                  }}
                                >
                                  {event.note}
                                </p>
                              )}
                            </div>
                          </div>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#B8960A]/40 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                          />
                        </div>

                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="border-t border-[#D4AF37]/8 px-5 pt-4 pb-5">
                                <div className="space-y-2.5">
                                  {event.date && (
                                    <div className="flex items-center gap-3">
                                      <Calendar className="h-4 w-4 shrink-0 text-[#9A7A0A]/65" />
                                      <span
                                        className="text-sm text-[#2A1208]/78"
                                        style={{
                                          fontFamily: "var(--font-montserrat)",
                                        }}
                                      >
                                        {event.date}
                                      </span>
                                    </div>
                                  )}
                                  {event.time && (
                                    <div className="flex items-center gap-3">
                                      <Clock className="h-4 w-4 shrink-0 text-[#9A7A0A]/65" />
                                      <span
                                        className="text-sm text-[#2A1208]/68"
                                        style={{
                                          fontFamily: "var(--font-montserrat)",
                                        }}
                                      >
                                        {event.time}
                                      </span>
                                    </div>
                                  )}
                                  {event.venue && (
                                    <div className="flex items-center gap-3">
                                      <MapPin className="h-4 w-4 shrink-0 text-[#9A7A0A]/65" />
                                      <span
                                        className="text-sm text-[#2A1208]/60"
                                        style={{
                                          fontFamily: "var(--font-montserrat)",
                                        }}
                                      >
                                        {event.venue}
                                      </span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {content.dressNotes.length > 0 && (
          <motion.section
            className="relative px-6 py-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mx-auto max-w-lg text-center">
              <SectionHeading label="What to Wear" title="Dress Code" />
              <div
                className={
                  content.dressNotes.length > 1
                    ? "grid grid-cols-2 gap-4"
                    : undefined
                }
              >
                {content.dressNotes.map((note, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="rounded-2xl border border-[#D4AF37]/8 bg-[#FFFBF5]/50 p-5 text-center"
                  >
                    <svg
                      viewBox="0 0 24 28"
                      className="mx-auto mb-3 h-7 w-6"
                      fill="none"
                      stroke="#B8960A"
                      strokeWidth="0.8"
                      strokeOpacity="0.45"
                    >
                      <path d={i % 2 === 0 ? SHERWANI_ICON : LEHENGA_ICON} />
                    </svg>
                    <p
                      className="text-sm font-semibold text-[#3A1A10]/60"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {note.label}
                    </p>
                    <p
                      className="mt-1 text-xs text-[#6B4A28]/45"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {note.detail}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {content.guestNotes.length > 0 && (
          <motion.section
            className="relative px-6 py-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mx-auto max-w-lg text-center">
              <SectionHeading label="Good to Know" title="For Our Guests" />
              <div className="space-y-4">
                {content.guestNotes.map((note, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="flex items-start gap-4 rounded-xl border border-[#D4AF37]/6 bg-[#FFFBF5]/40 p-4 text-left"
                  >
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#B8960A]/12 bg-[#B8960A]/[0.04]">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                        stroke="#B8960A"
                        strokeWidth="1.2"
                        strokeOpacity="0.55"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d={noteIcon(note)} />
                      </svg>
                    </div>
                    <div>
                      <p
                        className="text-sm font-semibold text-[#3A1A10]/60"
                        style={{ fontFamily: "var(--font-playfair)" }}
                      >
                        {note.label}
                      </p>
                      <p
                        className="mt-0.5 text-xs text-[#6B4A28]/45"
                        style={{ fontFamily: "var(--font-cormorant)" }}
                      >
                        {note.detail}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {(content.message ?? milestones.length > 1) && (
          <ParallaxSection
            className="relative overflow-hidden px-6 py-24"
            speed={0.08}
          >
            <div className="mx-auto max-w-2xl text-center">
              <SectionHeading label="The Journey" title="Two Souls, One Path" />

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mx-auto mb-8"
              >
                <svg
                  viewBox="0 0 300 100"
                  className="mx-auto w-full max-w-sm"
                  fill="none"
                >
                  <circle
                    cx="150"
                    cy="50"
                    r="35"
                    stroke="#D4AF37"
                    strokeWidth="0.8"
                    strokeOpacity="0.20"
                  />
                  <circle
                    cx="150"
                    cy="50"
                    r="28"
                    stroke="#D4AF37"
                    strokeWidth="0.5"
                    strokeOpacity="0.15"
                  />
                  <circle
                    cx="150"
                    cy="50"
                    r="20"
                    stroke="#D4AF37"
                    strokeWidth="0.4"
                    strokeOpacity="0.12"
                  />
                  <path
                    d="M145 45 Q145 40 150 40 Q155 40 155 45 Q155 52 150 56 Q145 52 145 45Z"
                    fill="#D4AF37"
                    fillOpacity="0.20"
                  />
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
                    const rad = (angle * Math.PI) / 180;
                    const x1 = 150 + 22 * Math.cos(rad);
                    const y1 = 50 + 22 * Math.sin(rad);
                    const x2 = 150 + 32 * Math.cos(rad);
                    const y2 = 50 + 32 * Math.sin(rad);
                    return (
                      <line
                        key={angle}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="#D4AF37"
                        strokeWidth="0.4"
                        strokeOpacity="0.12"
                      />
                    );
                  })}
                  {[0, 90, 180, 270].map((angle) => {
                    const rad = (angle * Math.PI) / 180;
                    const cx = 150 + 35 * Math.cos(rad);
                    const cy = 50 + 35 * Math.sin(rad);
                    return (
                      <circle
                        key={angle}
                        cx={cx}
                        cy={cy}
                        r="2"
                        fill="#D4AF37"
                        fillOpacity="0.15"
                      />
                    );
                  })}
                  <line
                    x1="30"
                    y1="50"
                    x2="112"
                    y2="50"
                    stroke="#D4AF37"
                    strokeWidth="0.5"
                    strokeOpacity="0.10"
                  />
                  <line
                    x1="188"
                    y1="50"
                    x2="270"
                    y2="50"
                    stroke="#D4AF37"
                    strokeWidth="0.5"
                    strokeOpacity="0.10"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="2.5"
                    fill="#E88090"
                    fillOpacity="0.15"
                  />
                  <circle
                    cx="75"
                    cy="50"
                    r="2"
                    fill="#FFCCC0"
                    fillOpacity="0.12"
                  />
                  <circle
                    cx="95"
                    cy="50"
                    r="1.5"
                    fill="#E88090"
                    fillOpacity="0.10"
                  />
                  <circle
                    cx="250"
                    cy="50"
                    r="2.5"
                    fill="#FFB0A0"
                    fillOpacity="0.15"
                  />
                  <circle
                    cx="225"
                    cy="50"
                    r="2"
                    fill="#FFCCC0"
                    fillOpacity="0.12"
                  />
                  <circle
                    cx="205"
                    cy="50"
                    r="1.5"
                    fill="#FFB0A0"
                    fillOpacity="0.10"
                  />
                </svg>
              </motion.div>

              {content.message && (
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="text-base leading-[2] whitespace-pre-line text-[#3A2418]/60"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {content.message}
                </motion.p>
              )}

              <div className="mt-12 grid auto-cols-fr grid-flow-col gap-6">
                {milestones.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.15 }}
                    className="text-center"
                  >
                    <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/15 bg-[#D4AF37]/[0.05]">
                      <svg
                        viewBox="0 0 24 20"
                        className="h-4 w-4"
                        fill="none"
                        stroke="#D4AF37"
                        strokeWidth="1.2"
                        strokeOpacity="0.55"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path
                          d={MILESTONE_ICONS[m.label === "Forever" ? 2 : i]}
                          fill={m.label === "Forever" ? "#D4AF37" : "none"}
                          fillOpacity={m.label === "Forever" ? "0.15" : "0"}
                        />
                      </svg>
                    </div>
                    <p
                      className="text-xs font-semibold text-[#2A1208]/72"
                      style={{ fontFamily: "var(--font-montserrat)" }}
                    >
                      {m.label}
                    </p>
                    <p
                      className="mt-0.5 text-[11px] text-[#6B4A28]/55"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {m.detail}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </ParallaxSection>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-center py-6"
        >
          <svg viewBox="0 0 400 60" className="w-full max-w-lg" fill="none">
            <line
              x1="40"
              y1="30"
              x2="160"
              y2="30"
              stroke="#D4AF37"
              strokeWidth="0.5"
              strokeOpacity="0.15"
            />
            <line
              x1="240"
              y1="30"
              x2="360"
              y2="30"
              stroke="#D4AF37"
              strokeWidth="0.5"
              strokeOpacity="0.15"
            />
            <circle cx="200" cy="30" r="10" fill="#E88090" fillOpacity="0.22" />
            <circle cx="200" cy="30" r="6" fill="#FF9BAA" fillOpacity="0.15" />
            <circle cx="200" cy="30" r="3" fill="#FFCCC0" fillOpacity="0.12" />
            <circle cx="180" cy="28" r="7" fill="#FFB0A0" fillOpacity="0.18" />
            <circle cx="170" cy="34" r="5" fill="#FFCCC0" fillOpacity="0.14" />
            <circle cx="165" cy="26" r="4" fill="#FFF5EA" fillOpacity="0.18" />
            <circle cx="220" cy="28" r="7" fill="#FF8C6A" fillOpacity="0.18" />
            <circle cx="230" cy="34" r="5" fill="#FFB0A0" fillOpacity="0.14" />
            <circle cx="235" cy="26" r="4" fill="#FFF5EA" fillOpacity="0.18" />
            <path
              d="M155 30 Q148 24 158 22 Q160 28 155 30Z"
              fill="#5A8A50"
              fillOpacity="0.18"
            />
            <path
              d="M245 30 Q252 24 242 22 Q240 28 245 30Z"
              fill="#5A8A50"
              fillOpacity="0.18"
            />
            <circle cx="80" cy="30" r="2" fill="#E88090" fillOpacity="0.10" />
            <circle
              cx="120"
              cy="30"
              r="1.5"
              fill="#FFCCC0"
              fillOpacity="0.08"
            />
            <circle
              cx="280"
              cy="30"
              r="1.5"
              fill="#FFCCC0"
              fillOpacity="0.08"
            />
            <circle cx="320" cy="30" r="2" fill="#FFB0A0" fillOpacity="0.10" />
            <circle cx="40" cy="30" r="2" fill="#D4AF37" fillOpacity="0.12" />
            <circle cx="360" cy="30" r="2" fill="#D4AF37" fillOpacity="0.12" />
          </svg>
        </motion.div>

        {(content.venue ?? content.venueAddress) && (
          <ParallaxSection className="relative px-6 py-24" speed={0.06}>
            <div className="mx-auto max-w-2xl text-center">
              <SectionHeading
                label="The Venue"
                title={content.venue ?? "Location"}
              />

              <AnimatePresence mode="wait">
                {!isVenueRevealed ? (
                  <motion.button
                    key="venue-btn"
                    onClick={() => setIsVenueRevealed(true)}
                    className="group mx-auto flex flex-col items-center gap-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#B8960A]/15 bg-[#B8960A]/[0.04] transition-all group-hover:border-[#B8960A]/25 group-hover:bg-[#B8960A]/[0.08]">
                      <MapPin className="h-5 w-5 text-[#B8960A]/50" />
                    </div>
                    <p
                      className="text-[11px] tracking-[0.3em] text-[#6B4A28]/50 uppercase"
                      style={{ fontFamily: "var(--font-montserrat)" }}
                    >
                      Tap to Reveal Venue
                    </p>
                  </motion.button>
                ) : (
                  <motion.div
                    key="venue-content"
                    initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.6 }}
                  >
                    {content.venueNote && (
                      <p
                        className="text-base leading-relaxed text-[#3A2418]/60"
                        style={{ fontFamily: "var(--font-cormorant)" }}
                      >
                        {content.venueNote}
                      </p>
                    )}
                    {content.directionsUrl && (
                      <a
                        href={content.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#D4AF37]/[0.08] px-6 py-2.5 hover:bg-[#D4AF37]/[0.16]"
                      >
                        <MapPin className="h-4 w-4 shrink-0 text-[#D4AF37]/60" />
                        <span
                          className="text-sm text-[#3A2418]/60"
                          style={{ fontFamily: "var(--font-montserrat)" }}
                        >
                          {content.venueAddress ?? "View directions"}
                        </span>
                      </a>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </ParallaxSection>
        )}

        {gallery.length > 0 && (
          <motion.section
            className="relative px-6 py-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mx-auto max-w-3xl">
              <SectionHeading label="Moments" title="Our Gallery" />
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                {gallery.map((src, i) => (
                  <motion.button
                    key={`${i}-${src}`}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ scale: 1.03, y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedPhoto(i)}
                    className="group relative cursor-pointer overflow-hidden rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] transition-shadow hover:shadow-[0_8px_25px_rgba(0,0,0,0.08)]"
                  >
                    <div className="relative aspect-square">
                      <Image
                        src={src}
                        alt={`${content.names}, photo ${i + 1}`}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        unoptimized
                      />
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        <AnimatePresence>
          {selectedPhoto !== null && gallery[selectedPhoto] && (
            <motion.div
              className="fixed inset-0 z-[200] flex items-center justify-center bg-[#1A0808]/70 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPhoto(null)}
            >
              <motion.div
                className="relative mx-6 w-full max-w-lg overflow-hidden rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", damping: 20 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={gallery[selectedPhoto] ?? ""}
                    alt={`${content.names}, photo ${selectedPhoto + 1}`}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <button
                  aria-label="Close photo"
                  onClick={() => setSelectedPhoto(null)}
                  className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/50 text-[#3A1A10]/50 backdrop-blur-sm transition-colors hover:bg-white/80"
                >
                  ✕
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.section
          className="relative px-6 py-24"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="mx-auto max-w-lg text-center">
            <SectionHeading
              label="We await your presence"
              title="Kindly Respond"
            />
            <p
              className="text-base text-[#3A2418]/55"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Your presence would make our celebration truly complete.
            </p>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-8"
            >
              <Button
                size="lg"
                onClick={() => setIsRsvpOpen(true)}
                className="gap-2 bg-gradient-to-r from-[#D4AF37] to-[#C6A85A] px-10 text-base text-white hover:from-[#C09A2F] hover:to-[#B89848]"
              >
                <Heart className="h-4 w-4" /> RSVP Now
              </Button>
            </motion.div>
          </div>
        </motion.section>

        {content.giftNotes.length > 0 && (
          <motion.section
            className="relative px-6 py-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mx-auto max-w-md text-center">
              <SectionHeading label="A Note" title="Gifts & Blessings" />
              {content.giftNotes.map((note, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="mt-4"
                >
                  <p
                    className="text-base leading-[2] text-[#3A2418]/55"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {note.detail}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/12 bg-[#D4AF37]/[0.04] px-5 py-2">
                    <Heart className="h-3.5 w-3.5 shrink-0 text-[#B8960A]/45" />
                    <span
                      className="text-xs text-[#6B4A28]/50"
                      style={{ fontFamily: "var(--font-montserrat)" }}
                    >
                      {note.label}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        <motion.section
          className="relative px-6 py-24"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="mx-auto max-w-lg text-center">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-lg leading-[2] text-[#3A2418]/50 italic md:text-xl"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              &ldquo;{content.closing}&rdquo;
            </motion.p>
            <GoldDivider />
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <h3
                className="maharani-shimmer-text mt-4 inline-block text-3xl"
                style={{ fontFamily: "var(--font-great-vibes)" }}
              >
                {content.names}
              </h3>
              <p
                className="mt-2 text-xs text-[#6B4A28]/50"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {[content.dateLabel, content.venue, content.hashtag]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </motion.div>
          </div>
        </motion.section>

        <CardoraWatermark className="border-t border-[#D4AF37]/8 px-6 py-8 text-center text-[11px] text-[#6B4A28]/25" />

        <button
          onClick={toggleMusic}
          className="fixed top-5 right-5 z-[101] flex h-9 w-9 items-center justify-center rounded-full bg-white/70 shadow-sm backdrop-blur-md transition-all hover:bg-white/90"
          aria-label={isMusicPlaying ? "Pause music" : "Play music"}
        >
          {isMusicPlaying ? (
            <Volume2 className="h-4 w-4 text-[#B8960A]/60" />
          ) : (
            <VolumeX className="h-4 w-4 text-[#6B4A28]/40" />
          )}
        </button>
        <RsvpModal
          open={isRsvpOpen}
          onOpenChange={setIsRsvpOpen}
          inviteSlug={invite.slug}
        />
      </div>
    </>
  );
}
