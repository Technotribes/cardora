import type { StoryWording } from "@/lib/templates/story-wording";
import {
  buildKeepsakeContent,
  clean,
  type GuestNote,
  type KeepsakeContent,
} from "../jardin-eternel/invite-content";
import type { InviteData, WeddingEvent } from "../types";

export interface StoryChapter {
  year: string | null;
  title: string | null;
  text: string | null;
}

export interface FamilyCard {
  side: "Groom" | "Bride";
  parents: string;
}

export interface StoryContent extends Omit<
  KeepsakeContent,
  "story" | "program" | "preWedding"
> {
  names: string;
  monogram: string;
  dateLabel: string | null;
  message: string | null;
  verseSource: string | null;
  events: WeddingEvent[];
  chapters: StoryChapter[];
  families: FamilyCard[];
  gallery: string[];
  venueNote: string | null;
  directionsUrl: string | null;
  dressNotes: GuestNote[];
  guestNotes: GuestNote[];
  giftNotes: GuestNote[];
}

function readChapters(value: unknown): StoryChapter[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((entry: unknown): StoryChapter[] => {
    if (typeof entry !== "object" || entry === null) return [];
    const record = entry as Record<string, unknown>;
    const title = clean(record.title);
    const text = clean(record.text);
    return title || text ? [{ year: clean(record.year), title, text }] : [];
  });
}

function buildFamilies(invite: InviteData): FamilyCard[] {
  const sides: [FamilyCard["side"], string | null, string | null][] = [
    ["Groom", invite.groomFatherName, invite.groomMotherName],
    ["Bride", invite.brideFatherName, invite.brideMotherName],
  ];
  return sides.flatMap(([side, father, mother]) => {
    const parents = [clean(father), clean(mother)].filter(Boolean).join(" & ");
    return parents ? [{ side, parents }] : [];
  });
}

function buildDirectionsUrl(venue: string | null, address: string | null) {
  const query = [venue, address].filter(Boolean).join(", ");
  return query
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
    : null;
}

export function buildStoryContent(
  invite: InviteData,
  wording: StoryWording,
): StoryContent {
  const base = buildKeepsakeContent(invite);
  const extra = invite.extraData ?? {};
  const story = clean(invite.story);
  const customLine = clean(extra.invitationLine);
  const { dateParts, notes, partnerOne, partnerTwo } = base;

  return {
    ...base,
    names: `${partnerOne} & ${partnerTwo}`,
    monogram: base.initials.join("&"),
    heading: clean(extra.invitationHeading) ?? wording.heading,
    invitationLine: customLine ?? wording.line,
    verseSource: customLine ? null : (wording.lineSource ?? null),
    closing: clean(extra.closingMessage) ?? wording.closing,
    dateLabel: dateParts
      ? `${dateParts.month} ${dateParts.day}, ${dateParts.year}`
      : base.dateText,
    message: clean(invite.coupleMessage),
    events: (invite.events ?? []).filter((event) => clean(event.name)),
    chapters: [
      ...(story ? [{ year: null, title: "Our Story", text: story }] : []),
      ...readChapters(extra.storyChapters),
    ],
    families: buildFamilies(invite),
    gallery: (invite.galleryImages ?? []).filter((image) => clean(image)),
    venueNote: clean(extra.venueNote),
    directionsUrl: buildDirectionsUrl(base.venue, base.venueAddress),
    dressNotes: notes.filter((note) => note.kind === "dress"),
    guestNotes: notes.filter(
      (note) => note.kind !== "dress" && note.kind !== "gift",
    ),
    giftNotes: notes.filter((note) => note.kind === "gift"),
  };
}

const NOTE_ICONS = {
  flight:
    "M2 16 L10 12 L10 6 Q10 2 12 2 Q14 2 14 6 L14 12 L22 16 L22 18 L14 15 L14 18 L16 20 L16 22 L12 20 L8 22 L8 20 L10 18 L10 15 L2 18Z",
  stay: "M3 20 L3 10 L12 4 L21 10 L21 20 M8 20 L8 14 L16 14 L16 20 M3 10 L21 10",
  road: "M5 17 L5 11 Q5 8 8 8 L18 8 Q20 8 20 10 L21 14 L22 15 L22 17 M7 18 Q7 16 9 16 Q11 16 11 18 M15 18 Q15 16 17 16 Q19 16 19 18 M11 11 L11 8 M15 11 L15 8 M5 14 L22 14",
  other: "M12 2 L13.5 8 L20 8 L15 12 L17 18 L12 14 L7 18 L9 12 L4 8 L10.5 8Z",
};

export function noteIcon({ kind, label }: GuestNote) {
  if (/\b(air|airport|flight)/i.test(label)) return NOTE_ICONS.flight;
  if (kind === "stay") return NOTE_ICONS.stay;
  if (kind === "travel") return NOTE_ICONS.road;
  return NOTE_ICONS.other;
}
