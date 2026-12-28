"use client";

import { type ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  BedDouble,
  Bus,
  Camera,
  Clock,
  DoorOpen,
  Flower2,
  Gem,
  Gift,
  Leaf,
  MapPin,
  Music,
  Shirt,
  Utensils,
  Wine,
} from "lucide-react";
import type { WeddingEvent } from "../types";
import type { GuestNote, GuestNoteKind, KeepsakeContent } from "./invite-content";
import { Drapery } from "./drapery";
import {
  FloraLeft,
  FloraRight,
  LocationPanel,
  MarginSprig,
  PhotoPlaceholder,
  SprigDivider,
} from "./ornaments";
import { Sparkles } from "./sparkles";
import { WeddingCountdown } from "./wedding-countdown";
import styles from "./jardin-eternel.module.css";

const NOTE_ICONS: Record<GuestNoteKind, typeof Leaf> = {
  dress: Shirt,
  travel: Bus,
  stay: BedDouble,
  gift: Gift,
  other: Leaf,
};

const EVENT_ICONS: [typeof Leaf, RegExp][] = [
  [DoorOpen, /arriv|welcome|guest|registration/i],
  [Wine, /cocktail|drink|toast|champagne/i],
  [Utensils, /dinner|lunch|brunch|breakfast|meal|feast|supper/i],
  [Music, /danc|music|party|sangeet|dj|band/i],
  [Camera, /photo|portrait/i],
  [Gem, /ceremon|vow|wedding|nikah|phera|marriage|ring/i],
  [Wine, /reception/i],
];

function eventIcon(name: string) {
  return EVENT_ICONS.find(([, pattern]) => pattern.test(name))?.[0] ?? Flower2;
}

export function Section({
  seed,
  children,
  className,
}: {
  seed: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`${styles.section} ${className ?? ""}`}>
      <Sparkles seed={seed} />
      <motion.div
        data-reveal
        className={styles.sectionInner}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0, margin: "0px 0px -12% 0px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </section>
  );
}

function Ornament({ icon: Icon }: { icon: typeof Leaf }) {
  return (
    <span className={styles.ornament} aria-hidden="true">
      <Icon strokeWidth={1.1} />
    </span>
  );
}

function nameSize(content: KeepsakeContent) {
  const longest = Math.max(
    ...`${content.partnerOne} ${content.partnerTwo}`.split(/\s+/).map((word) => word.length),
  );
  const total = Math.max(content.partnerOne.length, content.partnerTwo.length);
  if (longest > 13 || total > 26) return "small";
  return longest > 9 || total > 15 ? "medium" : "large";
}

export function Hero({ content }: { content: KeepsakeContent }) {
  return (
    <section className={styles.hero}>
      <Drapery />
      <Sparkles seed="hero" layout="hero" />
      <div className={styles.heroCopy}>
        <div data-hero-item>
          <SprigDivider className={styles.divider} />
        </div>
        <p className={styles.eyebrow} data-hero-item>{content.heading}</p>
        {content.hosts.length > 0 && (
          <p className={styles.hosts} data-hero-item>
            {content.hosts.map((host) => (
              <span key={host}>{host}</span>
            ))}
          </p>
        )}
        <h1 className={styles.names} data-size={nameSize(content)}>
          <span data-hero-item>{content.partnerOne}</span>{" "}
          <span className={styles.ampersand} data-hero-item>&amp;</span>{" "}
          <span data-hero-item>{content.partnerTwo}</span>
        </h1>
        <p className={styles.invitationLine} data-hero-item>{content.invitationLine}</p>
        {content.dateText && (
          <p className={styles.heroDate} data-hero-item>
            {content.dateText}
            {content.time && <span>{content.time}</span>}
          </p>
        )}
      </div>
      <div className={styles.flora} data-hero-item>
        <FloraLeft className={styles.floraLeft} />
        <FloraRight className={styles.floraRight} />
      </div>
    </section>
  );
}

export function Welcome({ content }: { content: KeepsakeContent }) {
  if (!content.welcome) return null;
  return (
    <Section seed="welcome" className={styles.welcome}>
      <MarginSprig className={styles.sprigLeft} />
      <h2 className={styles.heading}>Welcome, dear ones</h2>
      <SprigDivider className={styles.divider} />
      <p className={styles.letter}>{content.welcome}</p>
      {content.story && <p className={styles.copy}>{content.story}</p>}
    </Section>
  );
}

export function PhotoAndCountdown({ content, isDemo }: { content: KeepsakeContent; isDemo: boolean }) {
  const hasPhoto = content.photo !== null || isDemo;
  if (!hasPhoto && !content.countdownTarget) return null;
  return (
    <Section seed="photograph" className={styles.tinted}>
      <div className={hasPhoto && content.countdownTarget ? styles.pair : undefined}>
        {hasPhoto && (
          <figure className={styles.photo}>
            <div>
              {content.photo ? (
                <Image
                  src={content.photo}
                  alt={`${content.partnerOne} and ${content.partnerTwo}`}
                  fill
                  unoptimized
                  sizes="(min-width: 900px) 420px, 88vw"
                />
              ) : (
                <PhotoPlaceholder />
              )}
            </div>
          </figure>
        )}
        {content.countdownTarget && <WeddingCountdown target={content.countdownTarget} />}
      </div>
    </Section>
  );
}

export function Program({ events }: { events: WeddingEvent[] }) {
  if (events.length === 0) return null;
  return (
    <Section seed="program">
      <MarginSprig className={styles.sprigLeft} />
      <MarginSprig className={styles.sprigRight} />
      <Ornament icon={Clock} />
      <h2 className={styles.heading}>Order of the day</h2>
      <SprigDivider className={styles.divider} />
      <ol className={styles.timeline}>
        {events.map((event, index) => (
          <li key={`${event.name}-${index}`}>
            <Ornament icon={eventIcon(event.name)} />
            <p className={styles.timelineTime}>{event.time}</p>
            <div className={styles.timelineEvent}>
              <h3>{event.name}</h3>
              {event.venue && <p>{event.venue}</p>}
              {event.date && <p className={styles.timelineDate}>{event.date}</p>}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Venue({ content }: { content: KeepsakeContent }) {
  if (!content.venue && !content.venueAddress) return null;
  const query = [content.venue, content.venueAddress].filter(Boolean).join(", ");
  return (
    <Section seed="venue" className={styles.tinted}>
      <div className={styles.pair}>
        <LocationPanel className={styles.locationPanel} />
        <div>
          <Ornament icon={MapPin} />
          <h2 className={styles.heading}>Where to find us</h2>
          {content.venue && <p className={styles.venueName}>{content.venue}</p>}
          {content.venueAddress && (
            <address className={styles.copy}>{content.venueAddress}</address>
          )}
          <a
            className={styles.outlineButton}
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            View directions
          </a>
        </div>
      </div>
    </Section>
  );
}

function NoteBlock({ note }: { note: GuestNote }) {
  return (
    <div className={styles.note}>
      <Ornament icon={NOTE_ICONS[note.kind]} />
      <div>
        <h3>{note.label}</h3>
        <p>{note.detail}</p>
      </div>
    </div>
  );
}

export function PracticalDetails({ content }: { content: KeepsakeContent }) {
  const { notes, preWedding } = content;
  if (notes.length === 0 && preWedding.length === 0) return null;
  return (
    <Section seed="guests">
      <MarginSprig className={styles.sprigLeft} />
      <MarginSprig className={styles.sprigRight} />
      <h2 className={styles.heading}>For our guests</h2>
      <SprigDivider className={styles.divider} />
      {notes.length > 0 && (
        <div className={styles.noteGrid}>
          {notes.map((note, index) => (
            <NoteBlock key={index} note={note} />
          ))}
        </div>
      )}
      {preWedding.length > 0 && (
        <div className={styles.preWedding}>
          <h3 className={styles.subheading}>Before the wedding</h3>
          <ul>
            {preWedding.map((event, index) => (
              <li key={`${event.name}-${index}`}>
                <h4>{event.name}</h4>
                {event.date && <p>{event.date}</p>}
                {event.time && <p className={styles.preWeddingTime}>{event.time}</p>}
                {event.venue && <p>{event.venue}</p>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}

export function RsvpInvitation({ onRespond }: { onRespond: () => void }) {
  return (
    <Section seed="rsvp" className={styles.rsvp}>
      <h2 className={styles.heading}>Will you join us?</h2>
      <p className={styles.copy}>Kindly let us know so we can save your place.</p>
      <button type="button" className={styles.solidButton} onClick={onRespond}>
        RSVP
      </button>
    </Section>
  );
}

export function Closing({ content, onReplay }: { content: KeepsakeContent; onReplay?: () => void }) {
  return (
    <Section seed="closing" className={styles.closing}>
      <SprigDivider className={styles.divider} />
      <p className={styles.letter}>{content.closing}</p>
      <p className={styles.closingNames}>
        {content.partnerOne} &amp; {content.partnerTwo}
      </p>
      {content.hashtag && <p className={styles.eyebrow}>{content.hashtag}</p>}
      {onReplay && (
        <button type="button" className={styles.textButton} onClick={onReplay}>
          Replay the opening
        </button>
      )}
    </Section>
  );
}
