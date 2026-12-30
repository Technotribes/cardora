import { getTemplateCategory } from "@/components/animated-invite/template-registry";
import type { InviteData, WeddingEvent } from "@/components/animated-invite/types";
import { getAnimatedTemplate } from "@/lib/templates/animated-templates";
import type { TemplateReligion } from "@/lib/templates/animated-templates";
import { platform } from "@/lib/platform";

const demo = platform.demoData;

/* -------------------------------------------------------------------------- */
/*  Religion-specific demo events                                              */
/* -------------------------------------------------------------------------- */

const hinduEvents: WeddingEvent[] = [
  { name: "Haldi", date: "Wednesday, June 10th 2026", venue: "Rose Garden Villa", time: "10:00 AM" },
  { name: "Mehendi", date: "Thursday, June 11th 2026", venue: "Rose Garden Villa", time: "4:00 PM" },
  { name: "Sangeet", date: "Friday, June 12th 2026", venue: "Starlight Banquet Hall", time: "7:00 PM" },
  { name: "Wedding Ceremony", date: "Saturday, June 13th 2026", venue: "The Grand Ballroom", time: "11:00 AM" },
  { name: "Reception", date: "Saturday, June 13th 2026", venue: "The Grand Ballroom", time: "7:00 PM" },
];

const muslimEvents: WeddingEvent[] = [
  { name: "Dholki", date: "Wednesday, June 10th 2026", venue: "Rose Garden Villa", time: "7:00 PM" },
  { name: "Mehendi", date: "Thursday, June 11th 2026", venue: "Rose Garden Villa", time: "6:00 PM" },
  { name: "Baraat", date: "Saturday, June 13th 2026", venue: "The Grand Ballroom", time: "4:00 PM" },
  { name: "Nikkah Ceremony", date: "Saturday, June 13th 2026", venue: "The Grand Ballroom", time: "6:00 PM" },
  { name: "Walima", date: "Sunday, June 14th 2026", venue: "Starlight Banquet Hall", time: "7:00 PM" },
];

const christianEvents: WeddingEvent[] = [
  { name: "Rehearsal Dinner", date: "Friday, June 12th 2026", venue: "The Ivy Restaurant", time: "7:00 PM" },
  { name: "Church Ceremony", date: "Saturday, June 13th 2026", venue: "St. Mary's Cathedral", time: "11:00 AM" },
  { name: "Cocktail Hour", date: "Saturday, June 13th 2026", venue: "The Grand Ballroom", time: "5:00 PM" },
  { name: "Reception", date: "Saturday, June 13th 2026", venue: "The Grand Ballroom", time: "7:00 PM" },
];

const sikhEvents: WeddingEvent[] = [
  { name: "Chunni Ceremony", date: "Thursday, June 11th 2026", venue: "Rose Garden Villa", time: "5:00 PM" },
  { name: "Jaggo Night", date: "Friday, June 12th 2026", venue: "Starlight Banquet Hall", time: "8:00 PM" },
  { name: "Anand Karaj", date: "Saturday, June 13th 2026", venue: "Gurdwara Sahib", time: "10:00 AM" },
  { name: "Langar", date: "Saturday, June 13th 2026", venue: "Gurdwara Sahib", time: "1:00 PM" },
  { name: "Reception", date: "Saturday, June 13th 2026", venue: "The Grand Ballroom", time: "7:00 PM" },
];

const religionEventMap: Record<TemplateReligion, WeddingEvent[]> = {
  hindu: hinduEvents,
  muslim: muslimEvents,
  christian: christianEvents,
  sikh: sikhEvents,
};

/* -------------------------------------------------------------------------- */
/*  Religion-specific demo "Things to Know"                                    */
/* -------------------------------------------------------------------------- */

const hinduThingsToKnow = [
  { label: "Dress Code", detail: "Traditional Indian attire preferred - Sarees, Lehengas, Sherwanis, or Kurtas" },
  { label: "Parking", detail: "Complimentary valet parking available at the venue" },
  { label: "Accommodation", detail: "The Ritz-Carlton, 5 min from venue - special rates for guests" },
  { label: "Ceremony", detail: "The Pheras will begin promptly at 11 AM. Please be seated by 10:45 AM" },
];

const muslimThingsToKnow = [
  { label: "Dress Code", detail: "Modest formal attire - women are welcome to wear hijab or dupatta" },
  { label: "Parking", detail: "Complimentary valet parking available at the venue" },
  { label: "Accommodation", detail: "The Ritz-Carlton, 5 min from venue - special rates for guests" },
  { label: "Nikkah Timing", detail: "The Nikkah will begin after Maghrib prayers. Please be seated early" },
];

const christianThingsToKnow = [
  { label: "Dress Code", detail: "Semi-formal / Cocktail attire - please avoid white" },
  { label: "Parking", detail: "Complimentary valet parking available at the reception venue" },
  { label: "Accommodation", detail: "The Ritz-Carlton, 5 min from venue - special rates for guests" },
  { label: "Ceremony", detail: "Church ceremony begins at 11 AM sharp. Photography during service is limited" },
];

const sikhThingsToKnow = [
  { label: "Dress Code", detail: "Traditional Punjabi attire preferred - please cover your head in the Gurdwara" },
  { label: "Parking", detail: "Complimentary valet parking available at the venue" },
  { label: "Accommodation", detail: "The Ritz-Carlton, 5 min from venue - special rates for guests" },
  { label: "Anand Karaj", detail: "The ceremony will begin at 10 AM. Head coverings will be provided at the entrance" },
];

const religionThingsToKnowMap: Record<TemplateReligion, { label: string; detail: string }[]> = {
  hindu: hinduThingsToKnow,
  muslim: muslimThingsToKnow,
  christian: christianThingsToKnow,
  sikh: sikhThingsToKnow,
};

/* -------------------------------------------------------------------------- */
/*  Religion-specific demo hashtags                                            */
/* -------------------------------------------------------------------------- */

const religionHashtagMap: Record<TemplateReligion, string> = {
  hindu: "#JamesWedsSophia2026",
  muslim: "#JamesAndSophia2026",
  christian: "#JamesAndSophiaForever",
  sikh: "#JamesWedsSophia",
};

/* -------------------------------------------------------------------------- */
/*  Main export                                                                */
/* -------------------------------------------------------------------------- */

const SAMPLE_LEAD_DAYS = 300;
const SATURDAY = 6;

function getSampleCalendar() {
  const wedding = new Date();
  wedding.setUTCDate(wedding.getUTCDate() + SAMPLE_LEAD_DAYS);
  wedding.setUTCDate(wedding.getUTCDate() + ((SATURDAY - wedding.getUTCDay() + 7) % 7));

  const dayLabel = (offset: number) => {
    const day = new Date(wedding);
    day.setUTCDate(day.getUTCDate() + offset);
    return day.toLocaleDateString(platform.formatLocale, {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  return { weddingDate: wedding.toISOString().slice(0, 10), dayLabel };
}

function getKeepsakeSample(): Partial<InviteData> {
  const { weddingDate, dayLabel } = getSampleCalendar();

  return {
    weddingDate,
    weddingTime: "4:00 PM",
    receptionDate: null,
    heroImage: null,
    couplePhoto: null,
    backgroundImage: null,
    galleryImages: [],
    events: [
      { name: "Family Dinner", date: dayLabel(-2), venue: "The Orchard Room", time: "7:00 PM" },
      { name: "Garden Social", date: dayLabel(-1), venue: "Rose Garden Villa", time: "5:00 PM" },
      { name: "Guest Arrival", date: dayLabel(0), venue: "Garden Terrace", time: "3:15 PM" },
      { name: "Ceremony", date: dayLabel(0), venue: demo.venue, time: "4:00 PM" },
      { name: "Dinner", date: dayLabel(0), venue: demo.venue, time: "6:30 PM" },
      { name: "Dancing", date: dayLabel(0), venue: demo.venue, time: "8:30 PM" },
    ],
    extraData: {
      hashtag: "#JamesAndAlexandra",
      thingsToKnow: [
        { label: "Dress Code", detail: "Garden formal in soft, natural colours. Block heels are kindest to the lawn." },
        { label: "Transportation", detail: "A shuttle leaves the hotel lobby at 2:45 PM and returns at midnight." },
        { label: "Accommodation", detail: "Rooms are held at a nearby hotel. Mention our names when you book." },
        { label: "Gifts", detail: "Your presence is the only gift we need. A handwritten wish would be treasured." },
      ],
    },
  };
}

function getDarbarSample(): Partial<InviteData> {
  const { weddingDate, dayLabel } = getSampleCalendar();

  return {
    groomName: "Arjun",
    brideName: "Meera",
    groomFatherName: "Rajesh Malhotra",
    groomMotherName: "Sunita Malhotra",
    brideFatherName: "Vikram Kapoor",
    brideMotherName: "Anjali Kapoor",
    weddingDate,
    weddingTime: "5:00 PM",
    receptionDate: null,
    heroImage: null,
    couplePhoto: null,
    backgroundImage: null,
    galleryImages: [],
    events: [
      { name: "Welcome Dinner", date: dayLabel(-2), venue: "The Lotus Court", time: "7:00 PM" },
      { name: "Music Night", date: dayLabel(-1), venue: "Starlight Banquet Hall", time: "6:30 PM" },
      { name: "Wedding Ceremony", date: dayLabel(0), venue: demo.venue, time: "5:00 PM" },
      { name: "Reception", date: dayLabel(0), venue: demo.venue, time: "8:00 PM" },
    ],
    extraData: {
      hashtag: "#ArjunWedsMeera",
      thingsToKnow: [
        { label: "Dress Code", detail: "Festive formal. Jewel tones and gold are warmly encouraged." },
        { label: "Transportation", detail: "Complimentary valet parking is available at the main entrance." },
        { label: "Accommodation", detail: "Rooms are held at a nearby hotel. Mention our names when you book." },
        { label: "Gifts", detail: "Your blessings are the only gift we need." },
      ],
    },
  };
}

function getKamalBaghSample(): Partial<InviteData> {
  const { weddingDate, dayLabel } = getSampleCalendar();

  return {
    groomName: "Kabir",
    brideName: "Ananya",
    groomFatherName: "Sanjay Mehra",
    groomMotherName: "Ritu Mehra",
    brideFatherName: "Anil Rao",
    brideMotherName: "Lata Rao",
    weddingDate,
    weddingTime: "4:30 PM",
    receptionDate: null,
    heroImage: null,
    couplePhoto: null,
    backgroundImage: null,
    galleryImages: [],
    events: [
      { name: "Mehendi", date: dayLabel(-2), venue: "The Garden Terrace", time: "4:00 PM" },
      { name: "Sangeet", date: dayLabel(-1), venue: "Starlight Banquet Hall", time: "6:30 PM" },
      { name: "Wedding Ceremony", date: dayLabel(0), venue: demo.venue, time: "4:30 PM" },
      { name: "Reception", date: dayLabel(0), venue: demo.venue, time: "8:00 PM" },
    ],
    extraData: {
      hashtag: "#KabirWedsAnanya",
      thingsToKnow: [
        { label: "Dress Code", detail: "Festive formal in soft pastels. Comfortable shoes are best for the garden." },
        { label: "Transportation", detail: "Complimentary valet parking is available at the main entrance." },
        { label: "Accommodation", detail: "Rooms are held at a nearby hotel. Mention our names when you book." },
        { label: "Gifts", detail: "Your blessings are the only gift we need." },
      ],
    },
  };
}

const EMPTY_MEDIA = {
  receptionDate: null,
  heroImage: null,
  couplePhoto: null,
  backgroundImage: null,
  story: null,
};

function getMaharaniSample(): Partial<InviteData> {
  const { weddingDate, dayLabel } = getSampleCalendar();

  return {
    ...EMPTY_MEDIA,
    groomName: "Aarav",
    brideName: "Priya",
    groomFatherName: "Mr. Rajesh",
    groomMotherName: "Mrs. Sunita Sharma",
    brideFatherName: "Mr. Vikram",
    brideMotherName: "Mrs. Meera Patel",
    weddingDate,
    weddingTime: "6:00 PM",
    venue: "The Royal Palace",
    venueAddress: "Palace Road, Jaipur, Rajasthan",
    coupleMessage:
      "From the sound of shehnai to the shower of petals, from the warmth of blessings to the promise of forever - every step of this journey has led us to each other.",
    galleryImages: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?w=600&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=600&h=600&fit=crop&q=80",
    ],
    events: [
      { name: "Haldi", date: dayLabel(-3), time: "10:00 AM", venue: "Palace Courtyard", note: "Turmeric blessings for the couple" },
      { name: "Mehendi", date: dayLabel(-3), time: "4:00 PM", venue: "Garden Pavilion", note: "Intricate henna artistry" },
      { name: "Sangeet", date: dayLabel(-2), time: "7:00 PM", venue: "Grand Ballroom", note: "A night of music and dance" },
      { name: "Wedding", date: dayLabel(0), time: "6:00 PM", venue: "The Royal Mandap", note: "Sacred vows under the stars" },
      { name: "Reception", date: dayLabel(0), time: "9:00 PM", venue: "Palace Grand Hall", note: "A grand celebration of togetherness" },
    ],
    extraData: {
      venueNote:
        "Nestled in the heart of Jaipur, our celebration unfolds within the majestic walls of a heritage palace - where every arch tells a story.",
      storyChapters: [
        { year: "2022", title: "How We Met", text: "A rainy afternoon, a coffee shop on the corner, and a conversation that never ended." },
        { year: "2024", title: "The Proposal", text: "Under a sky full of stars, he knelt down, and she said yes before he could finish." },
        { title: "Forever Begins", text: "The day two stories become one." },
      ],
      thingsToKnow: [
        { label: "Attire for Men", detail: "Kurta / Sherwani · Royal tones" },
        { label: "Attire for Women", detail: "Saree / Lehenga · Pastels or rich tones" },
        { label: "Travel by Air", detail: "Jaipur International Airport (JAI) - 25 min drive" },
        { label: "Travel by Road", detail: "5 hours from Delhi" },
        { label: "Recommended Stay", detail: "The Rosewater Suites - special rates for guests" },
        { label: "Your Presence is Our Gift", detail: "Your love, laughter, and blessings are the only gifts we need." },
      ],
    },
  };
}

function getAzureSample(): Partial<InviteData> {
  const { weddingDate, dayLabel } = getSampleCalendar();
  const date = dayLabel(0);

  return {
    ...EMPTY_MEDIA,
    groomName: "James",
    brideName: "Rose",
    groomFatherName: null,
    groomMotherName: null,
    brideFatherName: null,
    brideMotherName: null,
    coupleMessage: null,
    weddingDate,
    weddingTime: "4:00 PM",
    venue: "Sunset Beach",
    venueAddress: "Malibu, California",
    galleryImages: [
      "https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=500&h=500&fit=crop&q=80",
      "https://images.unsplash.com/photo-1529636798458-92182e662485?w=500&h=500&fit=crop&q=80",
      "https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=500&h=500&fit=crop&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&h=500&fit=crop&q=80",
    ],
    events: [
      { name: "Ceremony", date, time: "4:00 PM", venue: "Beach Altar", note: "Sacred vows by the ocean" },
      { name: "Ring Exchange", date, time: "4:30 PM", venue: "Beach Altar", note: "Two rings, one forever" },
      { name: "Reception", date, time: "6:00 PM", venue: "Oceanview Pavilion", note: "Dinner under the stars" },
      { name: "Cake & Toast", date, time: "7:30 PM", venue: "Pavilion", note: "A sweet beginning together" },
    ],
    extraData: {
      venueNote: "Golden sand, endless blue, and a sky painted just for us.",
      storyChapters: [
        { year: "2022", title: "A Beach Encounter", text: "Bare feet in the sand, a sunset, and a conversation that changed everything." },
        { year: "2023", title: "The Road Trip", text: "We drove down the coast with no plan - just the ocean and each other." },
        { year: "2024", title: "He Asked", text: "Under the stars, by the same beach where we first met, he asked forever." },
        { title: "I Do", text: "We return to the shore where it all began - to say I do." },
      ],
      thingsToKnow: [
        { label: "Beach Formal Attire", detail: "Light linens · Pastels · Comfortable footwear welcome" },
      ],
    },
  };
}

function getWhisperedSample(): Partial<InviteData> {
  const { weddingDate, dayLabel } = getSampleCalendar();

  return {
    ...EMPTY_MEDIA,
    groomName: "Rohan",
    brideName: "Aisha",
    groomFatherName: "Mr. Arjun",
    groomMotherName: "Mrs. Priya Mehta",
    brideFatherName: "Mr. Sameer",
    brideMotherName: "Mrs. Kavita Shah",
    coupleMessage: null,
    weddingDate,
    weddingTime: "5:00 PM",
    venue: "Heritage Garden Estate",
    venueAddress: "Heritage Lane, Garden District",
    galleryImages: [
      "https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=500&h=500&fit=crop&q=80",
      "https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?w=500&h=500&fit=crop&q=80",
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=500&h=500&fit=crop&q=80",
      "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=500&h=500&fit=crop&q=80",
    ],
    events: [
      { name: "Engagement", date: dayLabel(-5), time: "11:00 AM", venue: "Garden Terrace", note: "Where it all began, again" },
      { name: "Haldi", date: dayLabel(-2), time: "10:00 AM", venue: "Courtyard Lawn", note: "Golden blessings under the sun" },
      { name: "Wedding", date: dayLabel(0), time: "5:00 PM", venue: "Heritage Pavilion", note: "Two hearts, one promise" },
      { name: "Reception", date: dayLabel(0), time: "8:00 PM", venue: "Grand Ballroom", note: "A night to remember forever" },
    ],
    extraData: {
      venueNote: "A century-old estate wrapped in ivy and memories.",
      storyChapters: [
        { year: "2022", title: "The Bookshop", text: "A quiet autumn evening, a little bookshop on the corner of Maple Street. He reached for the same book she did." },
        { year: "2023", title: "First Letter", text: "He left a handwritten note in her favorite book. She found it three days later and smiled for hours." },
        { year: "2024", title: "The Question", text: "On a garden bench, surrounded by fairy lights and old roses, he asked the only question that mattered." },
        { title: "Forever Begins", text: "At the Heritage Garden Estate, two stories become one." },
      ],
      thingsToKnow: [
        { label: "Vintage Garden Attire", detail: "Earthy tones · Florals · Smart casuals · Comfortable shoes for the garden" },
        { label: "Travel from the Airport", detail: "45 minutes from the city airport" },
        { label: "Accommodation", detail: "The Garden Inn - special guest rates" },
      ],
    },
  };
}

const templateSamples: Record<string, () => Partial<InviteData>> = {
  "jardin-eternel": getKeepsakeSample,
  "the-royal-darbar": getDarbarSample,
  "kamal-bagh": getKamalBaghSample,
  "the-maharani": getMaharaniSample,
  "azure-vows": getAzureSample,
  "whispered-vows": getWhisperedSample,
};

export function getDemoInviteData(templateId: string): InviteData {
  const category = getTemplateCategory(templateId);
  const template = getAnimatedTemplate(templateId);
  const religion = template?.religion;

  const base: InviteData = {
    slug: "demo-preview",
    templateId,
    groomName: demo.groomName,
    brideName: demo.brideName,
    weddingDate: demo.weddingDate,
    receptionDate: demo.receptionDate,
    venue: demo.venue,
    venueAddress: demo.venueAddress,
    story: demo.story,
    heroImage: demo.heroImage,
    galleryImages: [...demo.galleryImages],
    musicUrl: null,
    isPaid: false,
    couplePhoto: demo.couplePhoto,
    backgroundImage: demo.backgroundImage,
    weddingTime: demo.weddingTime,
    groomFatherName: demo.groomFatherName,
    groomMotherName: demo.groomMotherName,
    brideFatherName: demo.brideFatherName,
    brideMotherName: demo.brideMotherName,
    events: null,
    coupleMessage: demo.coupleMessage,
    extraData: null,
  };

  if (category === "multi-event") {
    base.events = religion
      ? [...religionEventMap[religion]]
      : [...demo.events];
    base.extraData = {
      hashtag: religion ? religionHashtagMap[religion] : demo.hashtag,
      thingsToKnow: religion
        ? [...religionThingsToKnowMap[religion]]
        : [...demo.thingsToKnow],
    };
  }

  return { ...base, ...templateSamples[templateId]?.() };
}
