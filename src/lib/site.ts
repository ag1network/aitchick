export const site = {
  name: 'A IT Chick',
  domain: 'aitchick.com',
  url: 'https://aitchick.com',
  tagline: "20+ years in IT. I've seen some shit.",
  description:
    'Real IT stories, AI experiments, and plain-English answers from someone who has actually done the work.',
  ogImage: '/aitchick-logo.png',
  categories: [
    'Real IT',
    'AI Without the Bullshit',
    'IT Stories',
    "What I'd Do",
    'Stuff I Use',
  ] as const,
} as const;

export type Category = (typeof site.categories)[number];
