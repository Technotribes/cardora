"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import {
  BedDouble,
  Bus,
  CalendarDays,
  Clock,
  Gift,
  MapPin,
  ScrollText,
  Shirt,
  type LucideIcon,
} from "lucide-react";
import type { GuestNoteKind } from "../jardin-eternel/invite-content";
import type { Celebration, DarbarContent } from "../royal-darbar/invite-content";
import { Countdown } from "./countdown";
import { GardenArt } from "./garden-art";
import { nameSize } from "./hero";
import { GoldDivider, LocationSketch, LotusMark } from "./ornaments";
import { Reveal, ScrollScene, StaggeredItem } from "./reveal";
import styles from "./kamal-bagh.module.css";

const NOTE_ICONS: Record<GuestNoteKind, LucideIcon> = {
  dress: Shirt,
  travel: Bus,
  stay: BedDouble,
  gift: Gift,
  other: ScrollText,
};

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <>
      <h2 className={styles.heading}>{children}</h2>
      <GoldDivider className={styles.divider} />
    </>
  );
}

function ScallopedPanel({ children }: { children: ReactNode }) {
  return (
    <Reveal className={styles.panel} movement="unfold">
      <GardenArt name="sprig" className={styles.panelSprig} isLazy />
      {children}
    </Reveal>
  );
}

export function CeremonyAisle() {
  return (
    <section className={styles.aisle} aria-hidden="true">
      <ScrollScene className={styles.picturePlate} camera="approach">
        <GardenArt name="aisle" isLazy />
      </ScrollScene>
    </section>
  );
}

export function FormalInvitation({ content }: { content: DarbarContent }) {
  return (
    <section className={styles.section}>
      <ScallopedPanel>
        {content.hosts.length > 0 ? (
          <p className={styles.hosts}>
            {content.hosts.map((host) => (
              <span key={host}>{host}</span>
            ))}
          </p>
        ) : (
          <p className={styles.hosts}>{content.heading}</p>
        )}
        <p className={styles.copy}>{content.invitationLine}</p>
        <p className={styles.panelNames} data-size={nameSize(content)}>
          <span>{content.partnerOne}</span> <span className={styles.ampersand}>&amp;</span>{" "}
          <span>{content.partnerTwo}</span>
        </p>
        {content.dateText && <p className={styles.panelDate}>{content.dateText}</p>}
        {content.time && <p className={styles.copy}>at {content.time}</p>}
        {content.venue && <p className={styles.panelVenue}>{content.venue}</p>}
      </ScallopedPanel>
    </section>
  );
}

export function PalaceGarden() {
  return (
    <section className={styles.gardenScene} aria-hidden="true">
      <ScrollScene camera="settle">
        <GardenArt name="garden" className={styles.landscape} isLazy />
      </ScrollScene>
    </section>
  );
}

function CelebrationTile({ celebration, index }: { celebration: Celebration; index: number }) {
  const { name, date, dateText, time, venue } = celebration;
  return (
    <StaggeredItem className={styles.tile} index={index}>
      <div>
        <LotusMark className={styles.tileMark} />
        <h3>{name}</h3>
        {date ? (
          <p className={styles.tileDate}>
            <span>{date.weekday}</span>
            <strong>{date.day}</strong>
            <span>{date.month}</span>
          </p>
        ) : (
          dateText && <p className={styles.tileDate}>{dateText}</p>
        )}
        {time && <p className={styles.tileTime}>{time}</p>}
        {venue && <p>{venue}</p>}
      </div>
    </StaggeredItem>
  );
}

export function CelebrationTimeline({ celebrations }: { celebrations: Celebration[] }) {
  if (celebrations.length === 0) return null;
  return (
    <section className={styles.section}>
      <Reveal className={styles.wide}>
        <SectionTitle>Wedding celebration timeline</SectionTitle>
        <ol className={styles.tiles}>
          {celebrations.map((celebration, index) => (
            <CelebrationTile key={`${celebration.name}-${index}`} celebration={celebration} index={index} />
          ))}
        </ol>
      </Reveal>
    </section>
  );
}

export function Mandap() {
  return (
    <section className={styles.mandap} aria-hidden="true">
      <ScrollScene className={styles.picturePlate} camera="approach">
        <GardenArt name="mandap" isLazy />
      </ScrollScene>
    </section>
  );
}

function Partner({ name, parentage }: { name: string; parentage: string | null }) {
  return (
    <div className={styles.partner}>
      <LotusMark className={styles.partnerMark} />
      <h3>{name}</h3>
      {parentage && <p>{parentage}</p>}
    </div>
  );
}

export function MeetTheCouple({ content, brideParents, groomParents }: {
  content: DarbarContent;
  brideParents: string | null;
  groomParents: string | null;
}) {
  const { photo, story, partnerOne, partnerTwo } = content;
  if (!photo && !story && !brideParents && !groomParents) return null;
  return (
    <section className={`${styles.section} ${styles.cream}`}>
      <Reveal className={styles.wide}>
        <SectionTitle>Meet the bride &amp; groom</SectionTitle>
        <div className={styles.couple} data-photo={photo ? "" : undefined}>
          <Reveal movement="fromLeft">
            <Partner name={partnerOne} parentage={groomParents && `Son of ${groomParents}`} />
          </Reveal>
          {photo ? (
            <figure className={styles.portrait}>
              <div>
                <Image
                  src={photo}
                  alt={`${partnerOne} and ${partnerTwo}`}
                  fill
                  unoptimized
                  sizes="(min-width: 900px) 360px, 80vw"
                />
              </div>
            </figure>
          ) : (
            <span className={styles.coupleJoin} aria-hidden="true">&amp;</span>
          )}
          <Reveal movement="fromRight">
            <Partner name={partnerTwo} parentage={brideParents && `Daughter of ${brideParents}`} />
          </Reveal>
        </div>
        {story && <p className={styles.story}>{story}</p>}
      </Reveal>
    </section>
  );
}

export function PersonalMessage({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <section className={styles.section}>
      <ScallopedPanel>
        <h2 className={styles.heading}>With love, we invite you</h2>
        <p className={styles.letter}>{message}</p>
      </ScallopedPanel>
    </section>
  );
}

function VenueRow({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <li>
      <Icon strokeWidth={1.4} aria-hidden="true" />
      <div>{children}</div>
    </li>
  );
}

export function Venue({ content }: { content: DarbarContent }) {
  const { venue, venueAddress, dateText, time } = content;
  if (!venue && !venueAddress) return null;
  const query = [venue, venueAddress].filter(Boolean).join(", ");
  return (
    <section className={styles.section}>
      <Reveal className={styles.wide}>
        <SectionTitle>The wedding venue</SectionTitle>
        <div className={styles.venue}>
          <LocationSketch className={styles.venueSketch} />
          <div className={styles.venueCopy}>
            {venue && <h3>{venue}</h3>}
            <ul>
              {venueAddress && (
                <VenueRow icon={MapPin}><address>{venueAddress}</address></VenueRow>
              )}
              {dateText && <VenueRow icon={CalendarDays}>{dateText}</VenueRow>}
              {time && <VenueRow icon={Clock}>{time}</VenueRow>}
            </ul>
            <a
              className={styles.lightButton}
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              View directions
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function ThingsToKnow({ content }: { content: DarbarContent }) {
  if (content.notes.length === 0) return null;
  return (
    <section className={`${styles.section} ${styles.cream}`}>
      <Reveal className={styles.wide}>
        <SectionTitle>Things to know</SectionTitle>
        <ul className={styles.notes}>
          {content.notes.map((note, index) => {
            const Icon = NOTE_ICONS[note.kind];
            return (
              <StaggeredItem key={index} index={index}>
                <Icon strokeWidth={1.2} aria-hidden="true" />
                <h3>{note.label}</h3>
                <p>{note.detail}</p>
              </StaggeredItem>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}

export function CountdownAndReply({ target, onRespond }: {
  target: string | null;
  onRespond: () => void;
}) {
  return (
    <section className={`${styles.section} ${styles.reply}`}>
      {target && (
        <Reveal className={styles.wide}>
          <Countdown target={target} />
        </Reveal>
      )}
      <Reveal className={styles.rsvp}>
        <h2 className={styles.heading}>RSVP</h2>
        <p className={styles.copy}>Kindly let us know if you will be joining the celebrations.</p>
        <button type="button" className={styles.roseButton} onClick={onRespond}>
          Reply to the invitation
        </button>
      </Reveal>
    </section>
  );
}

export function GardenFarewell({ content, onReplay }: { content: DarbarContent; onReplay: () => void }) {
  return (
    <section className={styles.farewell}>
      <Reveal className={styles.column}>
        <GoldDivider className={styles.divider} />
        <p className={styles.panelNames} data-size={nameSize(content)}>
          <span>{content.partnerOne}</span> <span className={styles.ampersand}>&amp;</span>{" "}
          <span>{content.partnerTwo}</span>
        </p>
        <p className={styles.copy}>{content.closing}</p>
        {content.hashtag && <p className={styles.hashtag}>{content.hashtag}</p>}
        <button type="button" className={styles.replay} onClick={onReplay}>
          Replay the opening
        </button>
      </Reveal>
      <ScrollScene camera="arise">
        <GardenArt name="elephant" className={styles.landscape} isLazy />
      </ScrollScene>
    </section>
  );
}
