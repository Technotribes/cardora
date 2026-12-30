"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { MapPin, Heart, Volume2, VolumeX, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RsvpModal } from "@/components/rsvp/rsvp-modal";
import { getStoryWording } from "@/lib/templates/story-wording";
import { buildStoryContent } from "../../story-invite/invite-content";
import { CouplePhoto } from "../../story-invite/couple-photo";
import { useInviteMusic } from "../../story-invite/use-invite-music";
import { CardoraWatermark } from "../../shared/cardora-watermark";
import type { TemplateProps } from "../../types";

const CSS = `
@keyframes az-wave {
  0%, 100% { transform: translateX(0); }
  50% { transform: translateX(-15px); }
}
@keyframes az-drift {
  0%, 100% { transform: translateY(0) translateX(0); }
  50% { transform: translateY(-5px) translateX(3px); }
}
@keyframes az-shimmer {
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
}
.az-shimmer {
  background: linear-gradient(90deg, #3A7A98 0%, #6AACCC 30%, #3A7A98 50%, #6AACCC 70%, #3A7A98 100%);
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: az-shimmer 10s linear infinite;
}
`;

const WORDING = getStoryWording("azure-vows")!;

function Divider() {
  return (
    <div className="mx-auto h-px w-14 bg-gradient-to-r from-transparent via-[#4A90B8]/15 to-transparent" />
  );
}

export default function AzureVowsTemplate({ invite }: TemplateProps) {
  const content = useMemo(() => buildStoryContent(invite, WORDING), [invite]);
  const { chapters, events, gallery } = content;
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  const [hasEntered, setHasEntered] = useState(false);
  const [currentStoryStep, setCurrentStoryStep] = useState(0);
  const [activeEventIndex, setActiveEventIndex] = useState(0);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const {
    isPlaying: isMusicPlaying,
    toggle: toggleMusic,
    playUploadedTrack,
  } = useInviteMusic("ocean", invite.musicUrl);
  const chapter = chapters[currentStoryStep] ?? chapters[0];
  const activeEvent = events[activeEventIndex] ?? events[0];

  const enter = () => {
    playUploadedTrack();
    setHasEntered(true);
  };

  if (!hasEntered) {
    return (
      <>
        <style dangerouslySetInnerHTML={{ __html: CSS }} />
        <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#A8CCE8] via-[#C0D8F0] to-[#D8E8F5]">
          {[0, 2, 4].map((d, i) => (
            <svg
              key={i}
              viewBox="0 0 500 25"
              preserveAspectRatio="none"
              className="absolute left-0 w-full"
              style={{
                bottom: `${8 + i * 5}%`,
                animation: `az-wave ${5 + i}s ease-in-out ${d}s infinite`,
                opacity: 0.08 + i * 0.04,
              }}
            >
              <path
                d="M0 12 Q50 4 100 12 Q150 20 200 12 Q250 4 300 12 Q350 20 400 12 Q450 4 500 12"
                stroke="#4A7A98"
                strokeWidth="1"
                fill="none"
              />
            </svg>
          ))}
          <div className="absolute top-[10%] right-[15%] h-32 w-32 rounded-full bg-[#FFF0C8]/40 blur-[50px]" />
          <div className="absolute right-0 bottom-0 left-0 h-[8%] bg-gradient-to-t from-[#F0E4D0]/40 to-transparent" />

          <motion.button
            onClick={enter}
            className="group relative z-10 flex flex-col items-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-4">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#4A7A98]/30" />
              <p
                className="text-[11px] tracking-[0.6em] text-[#2A4A5A]/50 uppercase"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                The Wedding
              </p>
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#4A7A98]/30" />
            </div>
            <h1
              className="max-w-[90vw] text-center text-5xl break-words text-[#1A3A4A]/70 md:text-6xl"
              style={{ fontFamily: "var(--font-great-vibes)" }}
            >
              {content.names}
            </h1>
            {content.dateLabel && (
              <div className="flex items-center gap-4">
                <div className="h-px w-10 bg-[#4A90B8]/15" />
                <p
                  className="text-xs text-[#2A4A5A]/40"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {content.dateLabel}
                </p>
                <div className="h-px w-10 bg-[#4A90B8]/15" />
              </div>
            )}
            <motion.div
              animate={{ x: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="mt-4 flex items-center gap-2 text-[#4A90B8]/35"
            >
              <span
                className="text-[11px] tracking-[0.3em] uppercase"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Enter
              </span>
              <ChevronRight className="h-3 w-3" />
            </motion.div>
          </motion.button>
        </div>
      </>
    );
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="relative min-h-screen overflow-x-hidden bg-[#F0F6FA]">
        <motion.div
          className="fixed top-0 right-0 left-0 z-[102] h-[2px] origin-left bg-gradient-to-r from-[#4A90B8] to-[#6AACCC]"
          style={{ scaleX: scrollYProgress }}
        />

        <motion.section
          className="relative flex h-screen flex-col items-center justify-end overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#B8D8F0] via-[#D0E8F8] to-[#E0EEF5]" />
          <div className="absolute top-[12%] right-[15%] h-36 w-36 rounded-full bg-[#FFF0D0]/40 blur-[55px]" />
          <div className="absolute right-0 bottom-[22%] left-0 h-[10%] bg-gradient-to-b from-[#6AACCC]/18 to-transparent" />
          <div className="absolute right-0 bottom-0 left-0 h-[22%] bg-gradient-to-t from-[#F0E4D0] to-transparent" />
          <svg
            viewBox="0 0 500 20"
            preserveAspectRatio="none"
            className="absolute bottom-[20%] left-0 w-full"
            style={{ animation: "az-wave 6s ease-in-out infinite" }}
          >
            <path
              d="M0 10 Q50 4 100 10 Q150 16 200 10 Q250 4 300 10 Q350 16 400 10 Q450 4 500 10"
              stroke="#5A9CC0"
              strokeWidth="0.8"
              strokeOpacity="0.10"
              fill="none"
            />
          </svg>

          <div
            className="absolute right-[22%] bottom-[18%] md:right-[28%]"
            style={{ animation: "az-drift 8s ease-in-out infinite" }}
          >
            {content.photo ? (
              <CouplePhoto
                src={content.photo}
                names={content.names}
                className="h-[170px] w-[130px] rounded-t-full border-4 border-white/70 shadow-lg md:h-[260px] md:w-[200px]"
              />
            ) : (
              <svg
                viewBox="0 0 90 130"
                className="h-[120px] md:h-[150px]"
                fill="none"
              >
                <circle
                  cx="32"
                  cy="28"
                  r="10"
                  fill="#2A3A48"
                  fillOpacity="0.45"
                />
                <path
                  d="M20 115 L24 48 Q24 36 32 36 Q40 36 40 48 L44 115"
                  fill="#2A3A48"
                  fillOpacity="0.35"
                />
                <circle
                  cx="58"
                  cy="28"
                  r="10"
                  fill="#7A6050"
                  fillOpacity="0.30"
                />
                <path
                  d="M44 115 L48 46 Q48 36 58 36 Q68 36 68 46 L78 115 Q58 106 44 115Z"
                  fill="#FFFFFF"
                  fillOpacity="0.50"
                />
                <path
                  d="M58 20 Q72 16 74 38 Q68 28 58 28"
                  fill="#FFFFFF"
                  fillOpacity="0.15"
                />
                <circle
                  cx="48"
                  cy="68"
                  r="3"
                  fill="#FFD0D0"
                  fillOpacity="0.28"
                />
              </svg>
            )}
          </div>

          <motion.div
            className="relative z-10 mr-auto mb-[8%] ml-[6%] md:ml-[12%]"
            style={{ opacity: heroOpacity }}
          >
            <p
              className="text-[11px] tracking-[0.5em] text-[#4A7A98]/50 uppercase"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              {content.heading}
            </p>
            <h1
              className="az-shimmer mt-2 inline-block max-w-[88vw] px-1 text-5xl leading-tight break-words md:text-7xl"
              style={{ fontFamily: "var(--font-great-vibes)" }}
            >
              {content.names}
            </h1>
            {content.dateLabel && (
              <div className="mt-2 flex items-center gap-3">
                <div className="h-px w-12 bg-[#4A90B8]/20" />
                <p
                  className="text-xs text-[#2A4A5A]/50"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {[content.dateLabel, content.time]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
            )}
          </motion.div>
        </motion.section>

        <motion.section
          className="px-6 py-28"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="mx-auto max-w-xl text-center">
            <p
              className="text-xl leading-[2.2] text-[#2A4A5A]/45 italic md:text-2xl"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              &ldquo;{content.invitationLine}&rdquo;
            </p>
            {content.verseSource && (
              <p
                className="mt-5 text-[11px] tracking-[0.25em] text-[#4A90B8]/35 uppercase"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {content.verseSource}
              </p>
            )}
            {content.families.length > 0 && (
              <div className="mt-12 grid gap-8 md:grid-cols-2">
                {content.families.map((family) => (
                  <div key={family.side}>
                    <p
                      className="text-[11px] tracking-[0.3em] text-[#4A90B8]/45 uppercase"
                      style={{ fontFamily: "var(--font-montserrat)" }}
                    >
                      {family.side}&apos;s Family
                    </p>
                    <p
                      className="mt-2 text-lg text-[#2A4A5A]/60"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {family.parents}
                    </p>
                  </div>
                ))}
              </div>
            )}
            {content.message && (
              <p
                className="mt-10 text-base leading-relaxed whitespace-pre-line text-[#2A4A5A]/55"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {content.message}
              </p>
            )}
          </div>
        </motion.section>

        {chapter && (
          <section className="px-6 py-24">
            <div className="mx-auto max-w-md">
              <div className="mb-8 text-center">
                <p
                  className="text-[11px] tracking-[0.4em] text-[#4A90B8]/40 uppercase"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  Our Journey
                </p>
                <Divider />
              </div>

              <div className="mb-6 flex items-center justify-center gap-2">
                {chapters.map((_, i) => (
                  <button
                    key={i}
                    aria-label={`Story ${i + 1}`}
                    onClick={() => setCurrentStoryStep(i)}
                    className={`relative h-1.5 rounded-full before:absolute before:-inset-x-1 before:-inset-y-4 before:content-[''] transition-all duration-300 ${i === currentStoryStep ? "w-6 bg-[#4A90B8]/50" : "w-1.5 bg-[#4A90B8]/15 hover:bg-[#4A90B8]/25"}`}
                  />
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStoryStep}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl border border-[#4A90B8]/8 bg-white/40 p-8 text-center backdrop-blur-sm"
                >
                  <p
                    className="text-[11px] font-bold text-[#4A90B8]/45"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    {chapter?.year}
                  </p>
                  <h3
                    className="mt-2 text-2xl text-[#1A3A4A]/65"
                    style={{ fontFamily: "var(--font-great-vibes)" }}
                  >
                    {chapter?.title}
                  </h3>
                  <p
                    className="mt-3 text-sm leading-relaxed whitespace-pre-line text-[#2A4A5A]/45"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {chapter?.text}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-4 flex justify-between">
                <button
                  disabled={currentStoryStep === 0}
                  onClick={() =>
                    setCurrentStoryStep(Math.max(0, currentStoryStep - 1))
                  }
                  className={`-m-3 p-3 text-[11px] tracking-[0.15em] text-[#4A90B8]/70 uppercase transition-opacity ${currentStoryStep === 0 ? "opacity-0" : "hover:text-[#4A90B8]/60"}`}
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  ← Previous
                </button>
                <button
                  disabled={currentStoryStep === chapters.length - 1}
                  onClick={() =>
                    setCurrentStoryStep(
                      Math.min(chapters.length - 1, currentStoryStep + 1),
                    )
                  }
                  className={`-m-3 p-3 text-[11px] tracking-[0.15em] text-[#4A90B8]/70 uppercase transition-opacity ${currentStoryStep === chapters.length - 1 ? "opacity-0" : "hover:text-[#4A90B8]/60"}`}
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  Next →
                </button>
              </div>
            </div>
          </section>
        )}

        {activeEvent && (
          <section className="px-6 py-24">
            <div className="mx-auto max-w-lg">
              <div className="mb-8 text-center">
                <p
                  className="text-[11px] tracking-[0.4em] text-[#4A90B8]/40 uppercase"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  The Day
                </p>
                <Divider />
                <h2
                  className="az-shimmer mt-2 inline-block text-3xl"
                  style={{ fontFamily: "var(--font-great-vibes)" }}
                >
                  Schedule
                </h2>
              </div>

              <div className="mb-6 flex gap-1 overflow-x-auto rounded-full border border-[#4A90B8]/8 bg-white/40 p-1 backdrop-blur-sm">
                {events.map((ev, i) => (
                  <button
                    key={`${ev.name}-${i}`}
                    onClick={() => setActiveEventIndex(i)}
                    className={`flex-1 shrink-0 rounded-full px-3 py-2 text-[11px] font-medium tracking-[0.1em] whitespace-nowrap uppercase transition-all ${i === activeEventIndex ? "bg-[#4A90B8]/12 text-[#1A3A4A]/70 shadow-sm" : "text-[#2A4A5A]/35 hover:text-[#2A4A5A]/50"}`}
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    {ev.name}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeEventIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-2xl border border-[#4A90B8]/8 bg-white/40 p-6 text-center backdrop-blur-sm"
                >
                  <p
                    className="text-3xl break-words text-[#1A3A4A]/60"
                    style={{ fontFamily: "var(--font-great-vibes)" }}
                  >
                    {activeEvent?.name}
                  </p>
                  {activeEvent?.note && (
                    <p
                      className="mt-2 text-sm text-[#2A4A5A]/40 italic"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {activeEvent.note}
                    </p>
                  )}
                  <div className="mx-auto my-4 h-px w-16 bg-[#4A90B8]/10" />
                  {activeEvent?.date && (
                    <p
                      className="mb-1 text-sm text-[#2A4A5A]/55"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {activeEvent.date}
                    </p>
                  )}
                  {activeEvent?.time && (
                    <p
                      className="text-lg font-bold text-[#4A90B8]/50"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {activeEvent.time}
                    </p>
                  )}
                  {activeEvent?.venue && (
                    <div className="mt-2 flex items-center justify-center gap-2">
                      <MapPin className="h-3 w-3 shrink-0 text-[#4A90B8]/35" />
                      <span
                        className="text-xs text-[#2A4A5A]/40"
                        style={{ fontFamily: "var(--font-montserrat)" }}
                      >
                        {activeEvent.venue}
                      </span>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </section>
        )}

        {content.dressNotes.length > 0 && (
          <motion.section
            className="px-6 py-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="mx-auto max-w-md text-center">
              <p
                className="text-[11px] tracking-[0.4em] text-[#4A90B8]/40 uppercase"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                What to Wear
              </p>
              <Divider />
              {content.dressNotes.map((note, i) => (
                <div key={i} className="mt-4">
                  <h2
                    className="text-2xl text-[#1A3A4A]/60"
                    style={{ fontFamily: "var(--font-great-vibes)" }}
                  >
                    {note.label}
                  </h2>
                  <p
                    className="mt-3 text-sm text-[#2A4A5A]/40"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {note.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {content.guestNotes.length + content.giftNotes.length > 0 && (
          <section className="px-6 py-20">
            <div className="mx-auto max-w-md text-center">
              <p
                className="text-[11px] tracking-[0.4em] text-[#4A90B8]/40 uppercase"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Good to Know
              </p>
              <Divider />
              {[...content.guestNotes, ...content.giftNotes].map((note, i) => (
                <div key={i} className="mt-6">
                  <h3
                    className="text-sm font-semibold text-[#1A3A4A]/60"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {note.label}
                  </h3>
                  <p
                    className="mt-1 text-sm text-[#2A4A5A]/50"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {note.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {(content.venue ?? content.venueAddress) && (
          <motion.section
            className="relative overflow-hidden px-6 py-28"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[#F0F6FA] via-[#D8ECF8] to-[#C0D8EA]" />
            <svg
              viewBox="0 0 500 20"
              preserveAspectRatio="none"
              className="absolute bottom-0 left-0 w-full"
              style={{ animation: "az-wave 8s ease-in-out infinite" }}
            >
              <path
                d="M0 10 Q60 4 120 10 Q180 16 240 10 Q300 4 360 10 Q420 16 500 10 L500 20 L0 20Z"
                fill="#F0F6FA"
                fillOpacity="0.5"
              />
            </svg>
            <div className="relative mx-auto max-w-md text-center">
              <p
                className="text-[11px] tracking-[0.4em] text-[#4A90B8]/45 uppercase"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                The Venue
              </p>
              <Divider />
              <h2
                className="mt-2 text-3xl text-[#2A4A5A]/60"
                style={{ fontFamily: "var(--font-great-vibes)" }}
              >
                {content.venue ?? "Location"}
              </h2>
              {content.venueNote && (
                <p
                  className="mt-5 text-base text-[#2A4A5A]/40"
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
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/40 px-5 py-2 backdrop-blur-sm hover:bg-white/60"
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#4A90B8]/45" />
                  <span className="text-xs text-[#2A4A5A]/45">
                    {content.venueAddress ?? "View directions"}
                  </span>
                </a>
              )}
            </div>
          </motion.section>
        )}

        {gallery.length > 0 && (
          <section className="px-6 py-24">
            <div className="mx-auto max-w-2xl text-center">
              <p
                className="text-[11px] tracking-[0.4em] text-[#4A90B8]/40 uppercase"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Moments
              </p>
              <Divider />

              {!isGalleryOpen ? (
                <motion.button
                  onClick={() => setIsGalleryOpen(true)}
                  className="group mx-auto mt-6 flex flex-col items-center gap-3"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#4A90B8]/12 bg-white/40 transition-all group-hover:bg-white/60">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      stroke="#4A90B8"
                      strokeWidth="1.2"
                      strokeOpacity="0.45"
                      strokeLinecap="round"
                    >
                      <rect x="3" y="3" width="7" height="7" rx="1" />
                      <rect x="14" y="3" width="7" height="7" rx="1" />
                      <rect x="3" y="14" width="7" height="7" rx="1" />
                      <rect x="14" y="14" width="7" height="7" rx="1" />
                    </svg>
                  </div>
                  <p
                    className="text-[11px] tracking-[0.3em] text-[#2A4A5A]/40 uppercase"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    Tap to View Gallery
                  </p>
                </motion.button>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 grid grid-cols-2 gap-3"
                >
                  {gallery.map((src, i) => (
                    <motion.button
                      key={`${i}-${src}`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedPhoto(i)}
                      className="group relative overflow-hidden rounded-xl shadow-sm hover:shadow-md"
                    >
                      <div className="relative aspect-square">
                        <Image
                          src={src}
                          alt={`${content.names}, photo ${i + 1}`}
                          fill
                          unoptimized
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </div>
          </section>
        )}

        <AnimatePresence>
          {selectedPhoto !== null && gallery[selectedPhoto] && (
            <motion.div
              className="fixed inset-0 z-[200] flex items-center justify-center bg-[#1A3A4A]/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPhoto(null)}
            >
              <motion.div
                className="relative mx-6 w-full max-w-lg overflow-hidden rounded-2xl shadow-2xl"
                initial={{ scale: 0.85 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.85 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={gallery[selectedPhoto] ?? ""}
                    alt={`${content.names}, photo ${selectedPhoto + 1}`}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
                <button
                  aria-label="Close photo"
                  onClick={() => setSelectedPhoto(null)}
                  className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-white/40 text-[#1A3A4A]/50 backdrop-blur-sm hover:bg-white/70"
                >
                  ✕
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.section
          className="px-6 py-28"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="mx-auto max-w-md text-center">
            <p
              className="text-[11px] tracking-[0.4em] text-[#4A90B8]/40 uppercase"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              We hope to see you
            </p>
            <Divider />
            <h2
              className="mt-2 text-3xl text-[#1A3A4A]/55"
              style={{ fontFamily: "var(--font-great-vibes)" }}
            >
              Will you join us?
            </h2>
            <div className="mt-8">
              <Button
                size="lg"
                onClick={() => setIsRsvpOpen(true)}
                className="gap-2 bg-[#4A90B8] px-12 text-base text-white hover:bg-[#3A80A8]"
              >
                <Heart className="h-4 w-4" /> RSVP
              </Button>
            </div>
          </div>
        </motion.section>

        <motion.section
          className="px-6 py-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="mx-auto max-w-md text-center">
            <p
              className="text-base whitespace-pre-line text-[#2A4A5A]/40 italic"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              {content.closing}
            </p>
            <Divider />
            <h3
              className="az-shimmer mt-4 inline-block text-2xl"
              style={{ fontFamily: "var(--font-great-vibes)" }}
            >
              {content.names}
            </h3>
            <p
              className="mt-1 text-[11px] text-[#4A90B8]/35"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              {[content.dateLabel, content.hashtag].filter(Boolean).join(" · ")}
            </p>
          </div>
        </motion.section>

        <CardoraWatermark className="border-t border-[#4A90B8]/6 px-6 py-6 text-center text-[11px] text-[#4A90B8]/20" />

        <button
          aria-label={isMusicPlaying ? "Pause music" : "Play music"}
          onClick={toggleMusic}
          className="fixed top-5 right-5 z-[101] flex h-9 w-9 items-center justify-center rounded-full bg-white/50 shadow-sm backdrop-blur-md hover:bg-white/75"
        >
          {isMusicPlaying ? (
            <Volume2 className="h-4 w-4 text-[#4A90B8]/50" />
          ) : (
            <VolumeX className="h-4 w-4 text-[#2A4A5A]/30" />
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
