"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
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
import { Gallery, type GalleryItem } from "./gallery";
import type { Celebration, DarbarContent } from "./invite-content";
import {
  FrameCorner,
  LotusDivider,
  PlaqueCap,
  StandingLamp,
  Tassel,
  VenueMap,
} from "./ornaments";
import { PalacePhoto, photoSource } from "./palace-photo";
import { TurbanPortrait, VeilPortrait } from "./royal-portrait";
import styles from "./royal-darbar.module.css";

const NOTE_ICONS: Record<GuestNoteKind, LucideIcon> = {
  dress: Shirt,
  travel: Bus,
  stay: BedDouble,
  gift: Gift,
  other: ScrollText,
};

const SAMPLE_SCENES = [
  { name: "gallery-balcony", label: "A carved palace balcony wrapped in flowers" },
  { name: "gallery-pool", label: "The palace reflected in its long pool" },
  { name: "gallery-door", label: "Brass handles on the carved palace doors" },
];

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <>
      <h2 className={styles.heading}>{children}</h2>
      <LotusDivider className={styles.divider} />
    </>
  );
}

function nameSize({ partnerOne, partnerTwo }: DarbarContent) {
  const longestWord = Math.max(
    ...`${partnerOne} ${partnerTwo}`.split(/\s+/).map((word) => word.length),
  );
  const longestName = Math.max(partnerOne.length, partnerTwo.length);
  if (longestWord > 12 || longestName > 24) return "small";
  return longestWord > 9 || longestName > 14 ? "medium" : "large";
}

export function Hero({ content }: { content: DarbarContent }) {
  return (
    <section className={styles.hero}>
      <div className={styles.bloom} data-bloom aria-hidden="true" />
      <div className={styles.heroScene} data-hero-scene>
        <PalacePhoto
          name="palace"
          portraitName="palace-portrait"
          width={2800}
          height={1000}
          className={styles.heroArt}
        />
      </div>
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow} data-hero-line>{content.heading}</p>
        <h1 className={styles.names} data-size={nameSize(content)}>
          <span data-name>{content.partnerOne}</span>{" "}
          <span className={styles.ampersand} data-name>&amp;</span>{" "}
          <span data-name>{content.partnerTwo}</span>
        </h1>
        <div data-hero-line>
          <LotusDivider className={styles.divider} />
        </div>
        {content.dateText && (
          <p className={styles.heroDate} data-hero-line>{content.dateText}</p>
        )}
      </div>
    </section>
  );
}

export function PalaceWelcome({ content }: { content: DarbarContent }) {
  return (
    <section className={styles.welcome}>
      <div className={styles.lattice} aria-hidden="true">
        <motion.div
          data-reveal
          initial={{ scale: 1.14 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 3.2, ease: "easeOut" }}
        >
          <PalacePhoto name="stone-lattice" width={2000} height={715} className={styles.latticeArt} isLazy />
        </motion.div>
      </div>
      <h2 className={styles.titlePlaque}>
        <span>You are invited</span>
      </h2>
      {content.welcome && (
        <Reveal className={styles.column}>
          <p className={styles.letter}>{content.welcome}</p>
        </Reveal>
      )}
    </section>
  );
}

function CelebrationTile({ celebration }: { celebration: Celebration }) {
  const { name, date, dateText, time, venue } = celebration;
  return (
    <li className={styles.tile}>
      <PlaqueCap className={styles.tileCap} />
      <div className={styles.tileBody}>
        {date ? (
          <p className={styles.tileDate}>
            <span>{date.weekday}</span>
            <strong>{date.day}</strong>
            <span>{date.month}</span>
          </p>
        ) : (
          dateText && <p className={styles.tileDate}><span>{dateText}</span></p>
        )}
        <h3>{name}</h3>
        {time && <p className={styles.tileTime}>{time}</p>}
        {venue && <p>{venue}</p>}
      </div>
    </li>
  );
}

export function Celebrations({ celebrations }: { celebrations: Celebration[] }) {
  if (celebrations.length === 0) return null;
  return (
    <section className={styles.section}>
      <Reveal className={styles.wide}>
        <SectionTitle>The celebrations</SectionTitle>
        <ul className={styles.tiles}>
          {celebrations.map((celebration, index) => (
            <CelebrationTile key={`${celebration.name}-${index}`} celebration={celebration} />
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

export function FormalInvitation({ content }: { content: DarbarContent }) {
  return (
    <motion.section
      className={styles.section}
      initial="folded"
      whileInView="unfolded"
      viewport={{ once: true, amount: 0.25 }}
    >
      <motion.div
        data-reveal
        className={styles.proclamation}
        variants={{
          folded: { opacity: 0, clipPath: "inset(-5% 42% -5% 42%)" },
          unfolded: { opacity: 1, clipPath: "inset(-5% -5% -5% -5%)" },
        }}
        transition={{ duration: 1.1, ease: "easeInOut" }}
      >
        <FrameCorner className={styles.cornerTopLeft} />
        <FrameCorner className={styles.cornerTopRight} />
        <FrameCorner className={styles.cornerBottomLeft} />
        <FrameCorner className={styles.cornerBottomRight} />
        <LotusDivider className={styles.divider} />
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
        <p className={styles.proclaimedNames} data-size={nameSize(content)}>
          {content.partnerOne} <span>&amp;</span> {content.partnerTwo}
        </p>
        {content.dateText && <p className={styles.proclaimedDate}>{content.dateText}</p>}
        {content.time && <p className={styles.copy}>at {content.time}</p>}
      </motion.div>
    </motion.section>
  );
}

export function CouplePortraits({ content, isDemo }: { content: DarbarContent; isDemo: boolean }) {
  if (!content.photo && !isDemo) return null;
  return (
    <section className={`${styles.section} ${styles.sandstone}`}>
      <Reveal className={styles.wide}>
        <SectionTitle>Two hearts, one home</SectionTitle>
        {content.photo ? (
          <figure className={styles.photo}>
            <div>
              <Image
                src={content.photo}
                alt={`${content.partnerOne} and ${content.partnerTwo}`}
                fill
                unoptimized
                sizes="(min-width: 768px) 520px, 88vw"
              />
            </div>
          </figure>
        ) : (
          <div className={styles.portraits}>
            <figure>
              <div><TurbanPortrait /></div>
              <figcaption>{content.partnerOne}</figcaption>
            </figure>
            <figure>
              <div><VeilPortrait /></div>
              <figcaption>{content.partnerTwo}</figcaption>
            </figure>
          </div>
        )}
      </Reveal>
    </section>
  );
}

export function StoryBanner({ story }: { story: string | null }) {
  if (!story) return null;
  return (
    <section className={styles.section}>
      <Reveal className={styles.bannerScene}>
        <StandingLamp className={styles.lamp} />
        <div className={styles.banner}>
          <div className={styles.bannerRail} aria-hidden="true" />
          <div className={styles.bannerCloth}>
            <h2>Our story</h2>
            <p>{story}</p>
          </div>
          <div className={styles.bannerFringe} aria-hidden="true">
            <Tassel />
            <Tassel />
            <Tassel />
            <Tassel />
            <Tassel />
          </div>
        </div>
        <StandingLamp className={styles.lamp} />
      </Reveal>
    </section>
  );
}

export function PalaceGallery({ content, isDemo }: { content: DarbarContent; isDemo: boolean }) {
  const photographs = content.gallery.map((source, index) => ({
    source,
    label: `Photograph ${index + 1} of ${content.partnerOne} and ${content.partnerTwo}`,
  }));
  const samples = SAMPLE_SCENES.map(({ name, label }) => ({ source: photoSource(name), label }));
  const pictures = photographs.length > 0 ? photographs : isDemo ? samples : [];
  const items: GalleryItem[] = pictures.map(({ source, label }, index) => ({
    id: `${index}-${source}`,
    label,
    picture: <Image src={source} alt="" fill unoptimized sizes="(min-width: 768px) 360px, 74vw" />,
  }));
  if (items.length === 0) return null;
  return (
    <section className={`${styles.section} ${styles.sandstone}`}>
      <Reveal className={styles.wide}>
        <SectionTitle>The gallery</SectionTitle>
        <Gallery items={items} />
      </Reveal>
    </section>
  );
}

export function GuestNotes({ content }: { content: DarbarContent }) {
  if (content.notes.length === 0) return null;
  return (
    <section className={styles.section}>
      <Reveal className={styles.wide}>
        <SectionTitle>For our honoured guests</SectionTitle>
        <ul className={styles.notes}>
          {content.notes.map((note, index) => {
            const Icon = NOTE_ICONS[note.kind];
            return (
              <li key={index}>
                <span className={styles.noteIcon} aria-hidden="true">
                  <Icon strokeWidth={1.3} />
                </span>
                <div>
                  <h3>{note.label}</h3>
                  <p>{note.detail}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Reveal>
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

export function VenuePanel({ content }: { content: DarbarContent }) {
  const { venue, venueAddress, dateText, time } = content;
  if (!venue && !venueAddress) return null;
  const query = [venue, venueAddress].filter(Boolean).join(", ");
  return (
    <section className={styles.section}>
      <Reveal className={`${styles.wide} ${styles.venue}`}>
        <div className={styles.venueCopy}>
          <h2>The venue</h2>
          {venue && <p className={styles.venueName}>{venue}</p>}
          <ul>
            {venueAddress && (
              <VenueRow icon={MapPin}><address>{venueAddress}</address></VenueRow>
            )}
            {dateText && <VenueRow icon={CalendarDays}>{dateText}</VenueRow>}
            {time && <VenueRow icon={Clock}>{time}</VenueRow>}
          </ul>
          <a
            className={styles.goldButton}
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            View directions
          </a>
        </div>
        <VenueMap className={styles.venueMap} />
      </Reveal>
    </section>
  );
}

export function RsvpPanel({ onRespond }: { onRespond: () => void }) {
  return (
    <section className={`${styles.section} ${styles.courtEnd}`}>
      <Reveal className={styles.rsvp}>
        <PlaqueCap className={styles.rsvpCap} />
        <div className={styles.rsvpBody}>
          <h2>RSVP</h2>
          <p>Kindly let us know if you will be joining the celebrations.</p>
          <button type="button" className={styles.goldButton} onClick={onRespond}>
            Reply to the invitation
          </button>
        </div>
      </Reveal>
    </section>
  );
}

export function RoyalFarewell({ content, onReplay }: { content: DarbarContent; onReplay?: () => void }) {
  return (
    <section className={styles.farewell}>
      <Reveal className={styles.column}>
        <LotusDivider className={styles.divider} />
        <p className={styles.names} data-size={nameSize(content)}>
          <span>{content.partnerOne}</span> <span className={styles.ampersand}>&amp;</span>{" "}
          <span>{content.partnerTwo}</span>
        </p>
        <p className={styles.copy}>{content.closing}</p>
        {content.hashtag && <p className={styles.hashtag}>{content.hashtag}</p>}
        {onReplay && (
          <button type="button" className={styles.textButton} onClick={onReplay}>
            Replay the opening
          </button>
        )}
      </Reveal>
      <PalacePhoto name="palace-dusk" width={2000} height={900} className={styles.landscape} isBackground />
    </section>
  );
}
