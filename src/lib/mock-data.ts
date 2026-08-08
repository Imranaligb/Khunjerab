export type Article = {
  slug: string;
  section: string;
  headline: string;
  dek?: string;
  byline?: string;
  timeAgo: string;
  image: string;
  readTime?: string;
};

export const breakingNews: Article = {
  slug: "breaking-parliament-session",
  section: "Breaking News",
  headline:
    "Government announces emergency session as talks on regional trade pact intensify",
  dek: "Officials say a resolution could come within days, as opposition leaders call for greater transparency in negotiations.",
  byline: "The Khunjerab Post Staff",
  timeAgo: "12 min ago",
  image: "/images/breaking.svg",
};

export const leadStory: Article = {
  slug: "lead-story",
  section: "Politics",
  headline:
    "Lawmakers clash over sweeping reform bill as vote nears in tense session",
  dek: "The proposed legislation, years in the making, has split party lines and drawn thousands of public comments ahead of Thursday's vote.",
  byline: "By Amina Raza and Daniyal Sheikh",
  timeAgo: "1 hour ago",
  image: "/images/politics.svg",
  readTime: "8 min read",
};

export const secondaryStories: Article[] = [
  {
    slug: "world-summit",
    section: "World",
    headline: "Leaders gather for climate summit amid record heat warnings",
    byline: "By Sarah Connolly",
    timeAgo: "2 hours ago",
    image: "/images/world.svg",
  },
  {
    slug: "markets-rally",
    section: "Business",
    headline: "Markets rally on unexpected inflation cooldown data",
    byline: "By Farhan Qureshi",
    timeAgo: "3 hours ago",
    image: "/images/business.svg",
  },
  {
    slug: "chip-breakthrough",
    section: "Technology",
    headline: "Researchers unveil chip design that cuts AI power use in half",
    byline: "By Wei Chen",
    timeAgo: "4 hours ago",
    image: "/images/technology.svg",
  },
];

export const politicsStories: Article[] = [
  {
    slug: "politics-1",
    section: "Politics",
    headline: "Cabinet reshuffle expected within weeks, insiders say",
    byline: "By Bilal Ahmed",
    timeAgo: "5 hours ago",
    image: "/images/national.svg",
  },
  {
    slug: "politics-2",
    section: "Politics",
    headline: "Opposition unveils shadow budget ahead of fiscal debate",
    byline: "By Nadia Hussain",
    timeAgo: "6 hours ago",
    image: "/images/politics.svg",
  },
  {
    slug: "politics-3",
    section: "Politics",
    headline: "Analysis: What the new polling numbers really mean",
    byline: "By The Editorial Board",
    timeAgo: "7 hours ago",
    image: "/images/opinions.svg",
  },
];

export const worldStories: Article[] = [
  {
    slug: "world-1",
    section: "World",
    headline: "Ceasefire talks resume after week-long pause",
    byline: "By Hassan Raza",
    timeAgo: "3 hours ago",
    image: "/images/world.svg",
  },
  {
    slug: "world-2",
    section: "World",
    headline: "Border trade route reopens after seasonal closure",
    byline: "By Zainab Karim",
    timeAgo: "5 hours ago",
    image: "/images/climate.svg",
  },
  {
    slug: "world-3",
    section: "World",
    headline: "Diplomats meet to discuss regional water-sharing accord",
    byline: "By Omar Farooq",
    timeAgo: "8 hours ago",
    image: "/images/national.svg",
  },
  {
    slug: "world-4",
    section: "World",
    headline: "Election observers report high turnout despite disruptions",
    byline: "By Layla Ahmadi",
    timeAgo: "9 hours ago",
    image: "/images/breaking.svg",
  },
];

export const opinionStories: Article[] = [
  {
    slug: "opinion-1",
    section: "Opinion",
    headline: "Why the new reform bill deserves cautious support",
    byline: "By Imran Shah, Contributing Columnist",
    timeAgo: "1 hour ago",
    image: "/images/opinions.svg",
  },
  {
    slug: "opinion-2",
    section: "Opinion",
    headline: "The quiet crisis in regional water policy",
    byline: "By Sana Malik, Editorial Board",
    timeAgo: "3 hours ago",
    image: "/images/climate.svg",
  },
  {
    slug: "opinion-3",
    section: "Opinion",
    headline: "What we get wrong about inflation, explained",
    byline: "By Tariq Jameel",
    timeAgo: "6 hours ago",
    image: "/images/business.svg",
  },
];

export const mostRead: { headline: string; section: string }[] = [
  {
    headline: "Lawmakers clash over sweeping reform bill as vote nears",
    section: "Politics",
  },
  {
    headline: "Markets rally on unexpected inflation cooldown data",
    section: "Business",
  },
  {
    headline: "Researchers unveil chip design that cuts AI power use in half",
    section: "Technology",
  },
  {
    headline: "Ceasefire talks resume after week-long pause",
    section: "World",
  },
  {
    headline: "Why the new reform bill deserves cautious support",
    section: "Opinion",
  },
  {
    headline: "Cabinet reshuffle expected within weeks, insiders say",
    section: "Politics",
  },
];

export const sections: string[] = [
  "Politics",
  "World",
  "National",
  "Business",
  "Technology",
  "Opinions",
  "Climate",
  "Sports",
  "Health",
  "Culture",
];
