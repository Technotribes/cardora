"use client";

import { useMemo, useRef, useState } from "react";
import { RsvpModal } from "@/components/rsvp/rsvp-modal";
import { useOpeningMusic } from "@/hooks/use-opening-music";
import { buildKeepsakeContent } from "../../jardin-eternel/invite-content";
import { OpeningCover } from "../../jardin-eternel/opening-cover";
import { ScratchReveal } from "../../jardin-eternel/scratch-reveal";
import {
  Closing,
  Hero,
  PhotoAndCountdown,
  PracticalDetails,
  Program,
  RsvpInvitation,
  Section,
  Venue,
  Welcome,
} from "../../jardin-eternel/sections";
import { useOpeningSequence } from "../../jardin-eternel/use-opening-sequence";
import { CardoraWatermark } from "../../shared/cardora-watermark";
import { MusicToggleButton } from "../../shared/music-toggle-button";
import type { TemplateProps } from "../../types";
import styles from "../../jardin-eternel/jardin-eternel.module.css";

const DEFAULT_MUSIC = "/audio/jardin-eternel-loop.mp3";

export default function JardinEternelTemplate({ invite, isDemo }: TemplateProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLElement>(null);
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);
  const { isPlaying, start, stop, restartOnNextPlay } = useOpeningMusic(
    invite.musicUrl ?? DEFAULT_MUSIC,
  );
  const content = useMemo(() => buildKeepsakeContent(invite), [invite]);
  const { phase, isBlocked, canReplay, open, replay } = useOpeningSequence(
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
        <OpeningCover
          initials={content.initials}
          isOpening={phase === "opening"}
          onOpen={openWithMusic}
        />
      )}
      <main ref={contentRef} className={styles.content} tabIndex={-1} inert={isBlocked}>
        <Hero content={content} />
        <Welcome content={content} />
        {content.dateParts && (
          <Section seed="surprise">
            <h2 className={styles.heading}>A little surprise</h2>
            <p className={styles.copy}>
              Rub the blossom gently from side to side to find our date.
            </p>
            <ScratchReveal date={content.dateParts} time={content.time} />
          </Section>
        )}
        <PhotoAndCountdown content={content} isDemo={isDemo} />
        <Program events={content.program} />
        <Venue content={content} />
        <PracticalDetails content={content} />
        <RsvpInvitation onRespond={() => setIsRsvpOpen(true)} />
        <Closing content={content} onReplay={canReplay ? replayFromStart : undefined} />
        <CardoraWatermark className={styles.watermark} />
      </main>
      {phase === "settled" && (
        <MusicToggleButton
          isPlaying={isPlaying}
          onToggle={isPlaying ? stop : start}
          className={styles.musicButton}
        />
      )}
      <RsvpModal open={isRsvpOpen} onOpenChange={setIsRsvpOpen} inviteSlug={invite.slug} />
    </div>
  );
}
