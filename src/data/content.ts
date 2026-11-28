export type ReelItem = {
  id: string;
  url: string;
  label: string;
  poster: string;
  playExternally?: boolean;
};

export type FilmItem = {
  id: string;
  title: string;
  subtitle?: string;
  role: string;
  year?: string;
  description?: string;
  production?: string;
  credits?: string[];
  behindTheScenes?: { src: string; alt: string }[];
};

const reelItems: ReelItem[] = [
  {
    id: "DbswuFdyRnB",
    url: "https://www.instagram.com/reel/DbswuFdyRnB/",
    label: "Reel 01",
    poster: "/reels/reel-1.jpg",
  },
  {
    id: "DcGfhcjOBVH",
    url: "https://www.instagram.com/reel/DcGfhcjOBVH/",
    label: "Reel 02",
    poster: "/reels/reel-2.jpg",
  },
  {
    id: "DdMClN9hnQg",
    url: "https://www.instagram.com/reel/DdMClN9hnQg/",
    label: "Reel 03",
    poster: "/reels/reel-3.jpg",
    playExternally: true,
  },
  {
    id: "DdWSutMubJx",
    url: "https://www.instagram.com/reel/DdWSutMubJx/",
    label: "Reel 04",
    poster: "/reels/reel-4.jpg",
    playExternally: true,
  },
  {
    id: "Ddy2zDgOoIp",
    url: "https://www.instagram.com/reel/Ddy2zDgOoIp/",
    label: "Reel 05",
    poster: "/reels/reel-5.jpg",
  },
  {
    id: "DgPr1b8hSWl",
    url: "https://www.instagram.com/reel/DgPr1b8hSWl/",
    label: "Reel 06",
    poster: "/reels/reel-6.jpg",
    playExternally: true,
  },
];

const instagramProfileUrl = "https://www.instagram.com/devadathnn._/";

const films: FilmItem[] = [
  {
    id: "vv44SvRtyVg",
    title: "Oru Cliche Prem Kahani",
    subtitle: "Malayalam romantic comedy short film",
    role: "Cinematography",
    year: "2025",
    description:
      "A Malayalam romantic comedy short film that promises to bring a fresh twist to the classic love story. The movie is a tale of love, laughter, and self-discovery with vibrant visuals, catchy music, and witty dialogue.",
  },
  {
    id: "8iS1bQ3XNyM",
    title: "ANANTHA",
    subtitle: "Malayalam mythological mystery action short film",
    role: "Director · Story & Screenplay",
    year: "2026",
    production: "AG Films",
  },
];

export const content = {
  metadata: {
    title: "Devadathan S B — Cinematographer, Director & Story Writer",
    description:
      "The work and practice of Devadathan S B, cinematographer, director and story writer based in Kerala, India.",
    image: "/og-image.svg",
  },
  identity: {
    name: "Devadathan S B",
    wordmark: "DSB",
    roles: "Cinematographer · Director · Story Writer",
    availability: "Available for projects",
  },
  navigation: [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Reels", href: "#reels" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    title: "Devadathan S B",
    role: "01 / Cinematographer · Director · Story Writer",
    tagline: "Visuals that tell stories.",
    introduction:
      "Based in Kerala, India. Four years of experience across cinematography, direction and story writing.",
    image: {
      src: "/images/devadathan-filming.jpeg",
      alt: "",
    },
    viewWork: "Explore work",
    contact: "Get in touch",
    scrollLabel: "Scroll to explore",
  },
  work: {
    heading: "Selected work",
    introduction:
      "A selection of films and moving images. Open a project to view the film and available details.",
    featuredLabel: "03 / Featured film",
    featuredAction: "Play film",
    films,
  },
  about: {
    eyebrow: "02 / Behind the lens",
    heading: "Behind the lens",
    paragraph:
      "Devadathan S B is a cinematographer, director and story writer based in Kerala, India. He has four years of experience and completed a 1-year Diploma in Cinematography in 2022.",
    approachLabel: "Approach",
    approach: "Visuals that tell stories.",
    instagramLabel: "Follow the work",
    instagramHandle: "@devadathnn._",
    practiceLabel: "Core practice",
    skills: ["Cinematography", "Direction", "Story Writing"],
    details: [
      { label: "Experience", value: "4 years" },
      { label: "Education", value: "1-year Diploma in Cinematography · 2022" },
      { label: "Based in", value: "Kerala, India" },
    ],
    photo: {
      src: "/images/devadathan-portrait.jpeg",
      alt: "Portrait of Devadathan S B outdoors.",
    },
  },
  reels: {
    eyebrow: "05 / Short-form work",
    heading: "Reels",
    introduction: "A selection of work shared on Instagram.",
    viewAllLabel: "View all on Instagram",
    viewAllUrl: instagramProfileUrl,
    closePlayerLabel: "Close reel player",
    items: reelItems,
  },
  contact: {
    eyebrow: "06 / Available for freelance projects",
    heading: "Every story deserves to be seen.",
    statement: "Have a project in mind? Let's bring your vision to life.",
    introduction:
      "For freelance work, collaborations and enquiries, get in touch.",
    email: "[EMAIL]",
    whatsapp: "+91 70341 20379",
    instagram: {
      label: "Instagram",
      href: instagramProfileUrl,
      icon: "instagram",
    },
    youtube: {
      label: "YouTube",
      href: "https://www.youtube.com/watch?v=8iS1bQ3XNyM",
      icon: "youtube",
    },
    labels: {
      email: "Email",
      whatsapp: "WhatsApp",
      location: "Location",
    },
    location: "Kerala, India",
  },
  accessibility: {
    skipToContent: "Skip to content",
    playFilm: "Play film",
    playReel: "Play Instagram reel",
    closeDialog: "Close dialog",
  },
  modal: {
    filmEyebrow: "Selected film",
    roleLabel: "Role",
    yearLabel: "Year",
    creditsLabel: "Credits",
    productionLabel: "Production",
  },
} as const;
