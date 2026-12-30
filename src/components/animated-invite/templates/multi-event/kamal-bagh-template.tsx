"use client";

import { useMemo, useState } from "react";
import { RsvpModal } from "@/components/rsvp/rsvp-modal";
import { useOpeningMusic } from "@/hooks/use-opening-music";
import { clean } from "../../jardin-eternel/invite-content";
import { buildDarbarContent } from "../../royal-darbar/invite-content";
import { GardenGallery } from "../../kamal-bagh/gallery";
import { Hero, useOpening } from "../../kamal-bagh/hero";
import {
  CelebrationTimeline,
  CeremonyAisle,
  CountdownAndReply,
  FormalInvitation,
  GardenFarewell,
  Mandap,
  MeetTheCouple,
  PalaceGarden,
  PersonalMessage,
  ThingsToKnow,
  Venue,
} from "../../kamal-bagh/sections";
import { CardoraWatermark } from "../../shared/cardora-watermark";
import { MusicToggleButton } from "../../shared/music-toggle-button";
import type { TemplateProps } from "../../types";
import styles from "../../kamal-bagh/kamal-bagh.module.css";

const DEFAULT_MUSIC = "/audio/kamal-bagh-loop.mp3";

function joinNames(...names: (string | null)[]) {
  return names.map(clean).filter(Boolean).join(" & ") || null;
}

export default function KamalBaghTemplate({ invite, isDemo }: TemplateProps) {
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);
  const { phase, run, settle, replay } = useOpening();
  const { isPlaying, toggle } = useOpeningMusic(invite.musicUrl ?? DEFAULT_MUSIC, {
    startsOnArrival: true,
  });
  const content = useMemo(() => buildDarbarContent(invite), [invite]);

  return (
    <div className={styles.page}>
      <main>
        <Hero key={run} content={content} phase={phase} onSettle={settle} />
        <CeremonyAisle />
        <FormalInvitation content={content} />
        <PalaceGarden />
        <CelebrationTimeline celebrations={content.celebrations} />
        <Mandap />
        <MeetTheCouple
          content={content}
          groomParents={joinNames(invite.groomFatherName, invite.groomMotherName)}
          brideParents={joinNames(invite.brideFatherName, invite.brideMotherName)}
        />
        <PersonalMessage message={content.welcome} />
        <GardenGallery content={content} isDemo={isDemo} />
        <Venue content={content} />
        <ThingsToKnow content={content} />
        <CountdownAndReply target={content.countdownTarget} onRespond={() => setIsRsvpOpen(true)} />
        <GardenFarewell content={content} onReplay={replay} />
        <CardoraWatermark className={styles.watermark} />
      </main>
      <MusicToggleButton
        isPlaying={isPlaying}
        onToggle={toggle}
        className={styles.musicButton}
      />
      <RsvpModal
        open={isRsvpOpen}
        onOpenChange={setIsRsvpOpen}
        inviteSlug={invite.slug}
        className={styles.rsvpDialog}
      />
    </div>
  );
}
