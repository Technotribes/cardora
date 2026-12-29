"use client";

import { useMemo, useRef, useState } from "react";
import { RsvpModal } from "@/components/rsvp/rsvp-modal";
import { useOpeningMusic } from "@/hooks/use-opening-music";
import { buildDarbarContent } from "../../royal-darbar/invite-content";
import { PalaceCover } from "../../royal-darbar/palace-cover";
import {
  Celebrations,
  CouplePortraits,
  FormalInvitation,
  GuestNotes,
  Hero,
  PalaceGallery,
  PalaceWelcome,
  RoyalFarewell,
  RsvpPanel,
  StoryBanner,
  VenuePanel,
} from "../../royal-darbar/sections";
import { useRoyalEntrance } from "../../royal-darbar/use-royal-entrance";
import { CardoraWatermark } from "../../shared/cardora-watermark";
import { MusicToggleButton } from "../../shared/music-toggle-button";
import type { TemplateProps } from "../../types";
import styles from "../../royal-darbar/royal-darbar.module.css";

const DEFAULT_MUSIC = "/audio/royal-darbar-loop.mp3";

export default function RoyalDarbarTemplate({ invite, isDemo }: TemplateProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLElement>(null);
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);
  const { isPlaying, start, stop, restartOnNextPlay } = useOpeningMusic(
    invite.musicUrl ?? DEFAULT_MUSIC,
  );
  const content = useMemo(() => buildDarbarContent(invite), [invite]);
  const { phase, isBlocked, canReplay, open, replay } = useRoyalEntrance(
    rootRef,
    contentRef,
  );

  const openWithMusic = () => {
    start();
    open();
  };

  const replayFromStart = () => {
    restartOnNextPlay();
    replay();
  };

  return (
    <div ref={rootRef} className={styles.page}>
      {phase !== "settled" && (
        <PalaceCover
          initials={content.initials}
          isOpening={phase === "opening"}
          onOpen={openWithMusic}
        />
      )}
      <main ref={contentRef} className={styles.content} tabIndex={-1} inert={isBlocked}>
        <Hero content={content} />
        <PalaceWelcome content={content} />
        <div className={styles.court}>
          <Celebrations celebrations={content.celebrations} />
          <FormalInvitation content={content} />
          <CouplePortraits content={content} isDemo={isDemo} />
          <StoryBanner story={content.story} />
          <PalaceGallery content={content} isDemo={isDemo} />
          <GuestNotes content={content} />
          <VenuePanel content={content} />
          <RsvpPanel onRespond={() => setIsRsvpOpen(true)} />
        </div>
        <RoyalFarewell content={content} onReplay={canReplay ? replayFromStart : undefined} />
        <CardoraWatermark className={styles.watermark} />
      </main>
      {phase === "settled" && (
        <MusicToggleButton
          isPlaying={isPlaying}
          onToggle={isPlaying ? stop : start}
          className={styles.musicButton}
        />
      )}
      <RsvpModal
        open={isRsvpOpen}
        onOpenChange={setIsRsvpOpen}
        inviteSlug={invite.slug}
        className={styles.rsvpDialog}
      />
    </div>
  );
}
