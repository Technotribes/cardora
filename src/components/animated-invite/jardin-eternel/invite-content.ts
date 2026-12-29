import { platform } from "@/lib/platform";
import type { InviteData, WeddingEvent } from "../types";

export type GuestNoteKind = "dress" | "travel" | "stay" | "gift" | "other";

export interface GuestNote {
  label: string;
  detail: string;
  kind: GuestNoteKind;
}

interface CalendarDate {
  year: number;
  month: number;
  day: number;
}

export interface DateParts {
  weekday: string;
  day: string;
  month: string;
  year: string;
  full: string;
}

export interface KeepsakeContent {
  partnerOne: string;
  partnerTwo: string;
  initials: [string, string];
  heading: string;
  invitationLine: string;
  hosts: string[];
  dateParts: DateParts | null;
  dateText: string | null;
  time: string | null;
  countdownTarget: string | null;
  welcome: string | null;
  story: string | null;
  photo: string | null;
  program: WeddingEvent[];
  preWedding: WeddingEvent[];
  venue: string | null;
  venueAddress: string | null;
  notes: GuestNote[];
  closing: string;
  hashtag: string | null;
}

const NOTE_PATTERNS: [GuestNoteKind, RegExp][] = [
  ["dress", /dress|attire|wear|outfit/i],
  ["travel", /transport|shuttle|parking|travel|pickup|pick-up|bus|getting there/i],
  ["stay", /accommodation|hotel|stay|lodging|room/i],
  ["gift", /gift|registry|wishes|present|blessing/i],
];

const NOTE_ORDER: GuestNoteKind[] = ["dress", "travel", "stay", "other", "gift"];

export function clean(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function parseCalendarDate(value: string | null): CalendarDate | null {
  if (!value) return null;
  const iso = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (iso) {
    return { year: Number(iso[1]), month: Number(iso[2]), day: Number(iso[3]) };
  }
  if (!/\d{4}/.test(value)) return null;
  const parsed = new Date(value.replace(/(\d)(st|nd|rd|th)\b/gi, "$1"));
  if (Number.isNaN(parsed.getTime())) return null;
  return {
    year: parsed.getFullYear(),
    month: parsed.getMonth() + 1,
    day: parsed.getDate(),
  };
}

function toOrdinal({ year, month, day }: CalendarDate) {
  return year * 10000 + month * 100 + day;
}

export function describeDate(date: CalendarDate): DateParts {
  const utc = new Date(Date.UTC(date.year, date.month - 1, date.day));
  const part = (options: Intl.DateTimeFormatOptions) =>
    utc.toLocaleDateString(platform.formatLocale, { ...options, timeZone: "UTC" });
  return {
    weekday: part({ weekday: "long" }),
    day: String(date.day),
    month: part({ month: "long" }),
    year: String(date.year),
    full: part({ weekday: "long", month: "long", day: "numeric", year: "numeric" }),
  };
}

function parseClock(value: string | null): string {
  const match = value ? /(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i.exec(value) : null;
  if (!match) return "00:00";
  const meridiem = match[3]?.toLowerCase();
  let hour = Number(match[1]);
  if (meridiem === "pm" && hour < 12) hour += 12;
  if (meridiem === "am" && hour === 12) hour = 0;
  const minute = Number(match[2] ?? 0);
  if (hour > 23 || minute > 59) return "00:00";
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

function buildCountdownTarget(date: CalendarDate, time: string | null) {
  const month = String(date.month).padStart(2, "0");
  const day = String(date.day).padStart(2, "0");
  return `${date.year}-${month}-${day}T${parseClock(time)}:00`;
}

function readNotes(value: unknown): GuestNote[] {
  if (!Array.isArray(value)) return [];
  const notes = value.flatMap((entry: unknown): GuestNote[] => {
    if (typeof entry !== "object" || entry === null) return [];
    const record = entry as Record<string, unknown>;
    const detail = clean(record.detail);
    if (!detail) return [];
    const label = clean(record.label) ?? "Good to know";
    const kind =
      NOTE_PATTERNS.find(([, pattern]) => pattern.test(label))?.[0] ?? "other";
    return [{ label, detail, kind }];
  });
  return notes.sort(
    (a, b) => NOTE_ORDER.indexOf(a.kind) - NOTE_ORDER.indexOf(b.kind),
  );
}

function joinParents(first: string | null, second: string | null) {
  return [clean(first), clean(second)].filter(Boolean).join(" & ");
}

function initialOf(name: string) {
  return (Array.from(name)[0] ?? "").toLocaleUpperCase();
}

export function buildKeepsakeContent(invite: InviteData): KeepsakeContent {
  const extra = invite.extraData ?? {};
  const partnerOne = clean(invite.groomName) ?? "Groom";
  const partnerTwo = clean(invite.brideName) ?? "Bride";
  const rawDate = clean(invite.weddingDate);
  const date = parseCalendarDate(rawDate);
  const time = clean(invite.weddingTime);
  const message = clean(invite.coupleMessage);
  const story = clean(invite.story);
  const program: WeddingEvent[] = [];
  const preWedding: WeddingEvent[] = [];

  for (const event of invite.events ?? []) {
    if (!clean(event.name)) continue;
    const eventDate = parseCalendarDate(clean(event.date));
    const isEarlier =
      date !== null &&
      eventDate !== null &&
      toOrdinal(eventDate) < toOrdinal(date);
    const isWeddingDay =
      date !== null &&
      eventDate !== null &&
      toOrdinal(eventDate) === toOrdinal(date);
    (isEarlier ? preWedding : program).push(
      isWeddingDay ? { ...event, date: "" } : event,
    );
  }

  return {
    partnerOne,
    partnerTwo,
    initials: [initialOf(partnerOne), initialOf(partnerTwo)],
    heading: clean(extra.invitationHeading) ?? "Together with their families",
    invitationLine:
      clean(extra.invitationLine) ??
      "request the pleasure of your company as they celebrate their marriage",
    hosts: [
      joinParents(invite.groomFatherName, invite.groomMotherName),
      joinParents(invite.brideFatherName, invite.brideMotherName),
    ].filter(Boolean),
    dateParts: date ? describeDate(date) : null,
    dateText: date ? describeDate(date).full : rawDate,
    time,
    countdownTarget: date ? buildCountdownTarget(date, time) : null,
    welcome: message ?? story,
    story: message ? story : null,
    photo: clean(invite.couplePhoto) ?? clean(invite.heroImage),
    program,
    preWedding,
    venue: clean(invite.venue),
    venueAddress: clean(invite.venueAddress),
    notes: readNotes(extra.thingsToKnow),
    closing:
      clean(extra.closingMessage) ??
      "Thank you for being part of our story. We cannot wait to celebrate with you.",
    hashtag: clean(extra.hashtag),
  };
}
