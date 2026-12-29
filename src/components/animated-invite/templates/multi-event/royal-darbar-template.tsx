"use client";

import { useMemo, useRef, useState } from "react";
import { RsvpModal } from "@/components/rsvp/rsvp-modal";
import { useMusicPlayer } from "@/hooks/use-music-player";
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

export default function RoyalDarbarTemplate({ invite, isDemo }: TemplateProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLElement>(null);
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);
  const { isPlaying, toggle } = useMusicPlayer(invite.musicUrl);
  const content = useMemo(() => buildDarbarContent(invite), [invite]);
  const { phase, isBlocked, canReplay, open, skip, replay } = useRoyalEntrance(
    rootRef,
    contentRef,
  );

  return (
    <div ref={rootRef} className={styles.page}>
      {phase !== "settled" && (
        <PalaceCover
          initials={content.initials}
          isOpening={phase === "opening"}
          onOpen={open}
          onSkip={skip}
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
        <RoyalFarewell content={content} onReplay={canReplay ? replay : undefined} />
        <CardoraWatermark className={styles.watermark} />
      </main>
      {invite.musicUrl && phase === "settled" && (
        <MusicToggleButton
          isPlaying={isPlaying}
          onToggle={toggle}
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
