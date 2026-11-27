export type ReelItem = {
  id: string;
  url: string;
  label: string;
  mp4?: string;
  poster?: string;
};

const reelItems: ReelItem[] = [
  { id: "DbswuFdyRnB", url: "https://www.instagram.com/reel/DbswuFdyRnB/", label: "Reel 01" },
  { id: "DcGfhcjOBVH", url: "https://www.instagram.com/reel/DcGfhcjOBVH/", label: "Reel 02" },
  { id: "DdMClN9hnQg", url: "https://www.instagram.com/reel/DdMClN9hnQg/", label: "Reel 03" },
  { id: "DdWSutMubJx", url: "https://www.instagram.com/reel/DdWSutMubJx/", label: "Reel 04" },
  { id: "Ddy2zDgOoIp", url: "https://www.instagram.com/reel/Ddy2zDgOoIp/", label: "Reel 05" },
  { id: "DgPr1b8hSWl", url: "https://www.instagram.com/reel/DgPr1b8hSWl/", label: "Reel 06" },
];

export const content = {
  metadata: {
    title: "Devadathan S B — Cinematographer, Director & Story writer",
    description:
      "Portfolio of Devadathan S B, cinematographer, director and story writer.",
    image: "/og-image.svg",
  },
  identity: {
    name: "Devadathan S B",
    roles: "Cinematographer / Director / Story writer",
    availability: "Available for freelance & collaborations",
  },
  navigation: [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Reels", href: "#reels" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    videoId: "8iS1bQ3XNyM",
    title: "Devadathan S B",
    role: "Cinematographer / Director / Story writer",
    viewWork: "View work",
    contact: "Contact",
    videoTitle: "ANANTHA — Cinematographer, Director & Story writer",
  },
  work: {
    heading: "Selected work",
    introduction: "Films by Devadathan S B.",
    films: [
      {
        id: "vv44SvRtyVg",
        title: "[TITLE - CONFIRM]",
        subtitle: "",
        role: "Cinematography",
        year: "[YEAR - CONFIRM]",
      },
      {
        id: "8iS1bQ3XNyM",
        title: "ANANTHA",
        subtitle: "Malayalam mythological mystery action short film",
        role: "Director · Story & Screenplay",
        year: "2026",
      },
    ],
  },
  about: {
    heading: "About",
    paragraph:
      "Devadathan S B is a cinematographer, director and story writer with four years of experience. He completed a 1-year Diploma in Cinematography in 2022.",
    details: [
      { label: "Experience", value: "4 years" },
      { label: "Education", value: "1-year Diploma in Cinematography · 2022" },
    ],
    photos: {
      portrait: {
        src: "/images/devadathan-portrait.jpeg",
        alt: "Devadathan S B posing with a camera outdoors.",
      },
      filming: {
        src: "/images/devadathan-filming.jpeg",
        alt: "Devadathan S B holding a camera outdoors.",
      },
    },
  },
  reels: {
    heading: "Instagram reels",
    introduction: "Short-form work, published on Instagram.",
    reducedMotionLabel: "Motion preview disabled",
    items: reelItems,
  },
  contact: {
    heading: "Get in touch",
    introduction: "For freelance work, collaborations and enquiries.",
    availability: "Available for freelance & collaborations",
    email: "[EMAIL]",
    whatsapp: "[NUMBER]",
    socials: [
      {
        label: "Instagram",
        href: "https://www.instagram.com/reel/DbswuFdyRnB/",
      },
      {
        label: "YouTube",
        href: "https://www.youtube.com/watch?v=8iS1bQ3XNyM",
      },
    ],
    labels: {
      email: "Email",
      whatsapp: "WhatsApp",
    },
    backToTop: "Back to top ↑",
    footer: "Devadathan S B",
  },
  accessibility: {
    skipToContent: "Skip to content",
    workVideoTitle: "Film by Devadathan S B",
    reelVideoTitle: "Instagram reel",
  },
} as const;
