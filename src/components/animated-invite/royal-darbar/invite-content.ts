import {
  buildKeepsakeContent,
  clean,
  describeDate,
  parseCalendarDate,
  type DateParts,
  type KeepsakeContent,
} from "../jardin-eternel/invite-content";
import type { InviteData } from "../types";

export interface Celebration {
  name: string;
  date: DateParts | null;
  dateText: string | null;
  time: string | null;
  venue: string | null;
}

export interface DarbarContent extends KeepsakeContent {
  celebrations: Celebration[];
  gallery: string[];
}

export function buildDarbarContent(invite: InviteData): DarbarContent {
  const celebrations = (invite.events ?? []).flatMap((event): Celebration[] => {
    const name = clean(event.name);
    if (!name) return [];
    const dateText = clean(event.date);
    const date = parseCalendarDate(dateText);
    return [
      {
        name,
        date: date ? describeDate(date) : null,
        dateText,
        time: clean(event.time),
        venue: clean(event.venue),
      },
    ];
  });

  return {
    ...buildKeepsakeContent(invite),
    celebrations,
    gallery: (invite.galleryImages ?? []).filter((image) => image.trim().length > 0),
  };
}
