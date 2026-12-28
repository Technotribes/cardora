"use client";

import { useMemo, useRef, useState } from "react";
import { RsvpModal } from "@/components/rsvp/rsvp-modal";
import { useMusicPlayer } from "@/hooks/use-music-player";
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

export default function JardinEternelTemplate({ invite, isDemo }: TemplateProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLElement>(null);
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);
  const { isPlaying, toggle } = useMusicPlayer(invite.musicUrl);
  const content = useMemo(() => buildKeepsakeContent(invite), [invite]);
  const { phase, isBlocked, canReplay, open, replay } = useOpeningSequence(
    rootRef,
    contentRef,
  );

  return (
    <div ref={rootRef} className={styles.page}>
      {phase !== "settled" && (
        <OpeningCover
          initials={content.initials}
          isOpening={phase === "opening"}
          onOpen={open}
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
        <Closing content={content} onReplay={canReplay ? replay : undefined} />
        <CardoraWatermark className={styles.watermark} />
      </main>
      {invite.musicUrl && phase === "settled" && (
        <MusicToggleButton
          isPlaying={isPlaying}
          onToggle={toggle}
          className={styles.musicButton}
        />
      )}
      <RsvpModal open={isRsvpOpen} onOpenChange={setIsRsvpOpen} inviteSlug={invite.slug} />
    </div>
  );
}
