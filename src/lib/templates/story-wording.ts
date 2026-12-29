export interface StoryWording {
  heading: string;
  line: string;
  lineSource?: string;
  closing: string;
}

const storyWording: Record<string, StoryWording> = {
  "the-maharani": {
    heading: "A Royal Celebration of Love",
    line: "Two families, one love, forever blessed.",
    closing:
      "May the love that has brought us together continue to grow stronger with every sunrise, and may our journey be blessed with joy, laughter, and endless togetherness.",
  },
  "azure-vows": {
    heading: "A Seaside Celebration",
    line: "And now these three remain: faith, hope and love. But the greatest of these is love.",
    lineSource: "1 Corinthians 13:13",
    closing: "Thank you for being part of our story.",
  },
  "whispered-vows": {
    heading: "You are invited",
    line: "to the wedding of",
    closing: "Thank you for being part of our story",
  },
};

export function getStoryWording(templateId: string): StoryWording | undefined {
  return storyWording[templateId];
}
