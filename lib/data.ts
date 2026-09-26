export const profile = {
  name: "Anas Khouaja",
  firstName: "Anas",
  role: "Software Engineer",
  tagline: "I build products end-to-end — from the database to the last pixel.",
  bio: "I'm a software engineer who likes shipping complete products: language-learning platforms with AI voice feedback, mentorship tools, logistics systems, and the occasional chess engine you can talk to. I care about clean architecture, fast feedback loops, and interfaces people actually enjoy using.",
  email: "anas.tadjibaeva@gmail.com",
  github: "https://github.com/Anas-kj",
  githubHandle: "Anas-kj",
  image: "/me.jpg",
};

export type Project = {
  id: string;
  name: string;
  description: string;
  stack: string[];
  year: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "silq",
    name: "Silq",
    description:
      "Language-learning platform for the mother tongues of the Silk Road — Dari, Pashto, Urdu, Uzbek, Punjabi and Tajik. Voice-first lessons with AI pronunciation feedback and subscriptions on web and mobile.",
    stack: ["React", "Express", "PostgreSQL", "ElevenLabs", "OpenAI", "Stripe"],
    year: "2026",
    featured: true,
  },
  {
    id: "menteewave",
    name: "MenteeWave",
    description:
      "Mentorship platform connecting mentees with experienced engineers — matching, scheduling, live sessions and progress tracking.",
    stack: ["React", "Node.js", "PostgreSQL", "WebSockets"],
    year: "2025",
    featured: true,
  },
  {
    id: "logiscore",
    name: "LogisCore",
    description:
      "ERP and logistics management system covering inventory, orders and day-to-day operations for growing businesses.",
    stack: ["TypeScript", "React", "Node.js", "SQL"],
    year: "2025",
  },
  {
    id: "voice-chess",
    name: "Voice Chess",
    description:
      "Play chess entirely by voice — speech recognition drives the board against an AI opponent that talks back.",
    stack: ["React", "Speech-to-Text", "Chess Engine", "AI"],
    year: "2024",
  },
  {
    id: "vision",
    name: "Vision Systems",
    description:
      "Computer-vision work: real-time face recognition and traffic-light detection pipelines.",
    stack: ["Python", "OpenCV", "TensorFlow"],
    year: "2024",
  },
  {
    id: "telegram-clone",
    name: "Telegram Clone",
    description:
      "Real-time messaging app with channels, presence indicators and instant delivery.",
    stack: ["React", "WebSockets", "Node.js"],
    year: "2023",
  },
];

export const skills = [
  "TypeScript",
  "JavaScript",
  "Python",
  "React & Next.js",
  "Node.js & Express",
  "PostgreSQL",
  "Drizzle ORM",
  "Tailwind CSS",
  "WebSockets",
  "OpenAI & LLM APIs",
  "Stripe",
  "Docker & CI",
];

export const navItems = [
  { label: "Home", href: "#top" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export type Variant = {
  slug: string;
  name: string;
  concept: string;
  palette: string[];
  round: 1 | 2;
};

export const variants: Variant[] = [
  {
    slug: "6",
    name: "Phosphor",
    concept: "Green CRT console — scanlines, phosphor glow, a boot sequence and dotted-leader records.",
    palette: ["#030A04", "#35E65D", "#A8FFC2", "#0F3317"],
    round: 2,
  },
  {
    slug: "7",
    name: "Cobalt",
    concept: "A DOS-era full-screen TUI — cobalt blue panels, double-line borders, menu bar, F-key row, dialog-box contact.",
    palette: ["#0000AA", "#00AAAA", "#FFFF55", "#FFFFFF"],
    round: 2,
  },
  {
    slug: "8",
    name: "Rice",
    concept: "A unixporn rig — tmux panes, powerline status bar, a neofetch hero and Tokyo Night pastels.",
    palette: ["#1A1B26", "#7AA2F7", "#BB9AF7", "#9ECE6A"],
    round: 2,
  },
  {
    slug: "9",
    name: "Teletype",
    concept: "Amber monochrome transmission — one color, no boxes, pure line discipline and typed output.",
    palette: ["#0C0700", "#FFB000", "#8A5E00", "#FFD470"],
    round: 2,
  },
  {
    slug: "10",
    name: "Agent",
    concept: "A modern AI-agent CLI session — ❯ prompts, streaming answers, and a diff-style shipping log.",
    palette: ["#0E0E12", "#FF6AC1", "#A78BFA", "#7EE787"],
    round: 2,
  },
  {
    slug: "1",
    name: "Signal",
    concept: "Dark, technical and precise — hairline grid, mono labels, numbered sections. The aihero.dev lineage.",
    palette: ["#0A0C10", "#5B8CFF", "#8B5CF6", "#E7EAF0"],
    round: 1,
  },
  {
    slug: "2",
    name: "Terminal",
    concept: "The whole portfolio as a live terminal session — prompts, commands and phosphor green output.",
    palette: ["#0C100D", "#6BDD8D", "#FFB454", "#D6E2D6"],
    round: 1,
  },
  {
    slug: "3",
    name: "Caravan",
    concept: "Light editorial rooted in the Silk Road — lapis ink on paper, saffron accents, projects as a route map.",
    palette: ["#F6F1E6", "#1E2B5E", "#D99A2B", "#A93F2E"],
    round: 1,
  },
  {
    slug: "4",
    name: "Blueprint",
    concept: "Swiss engineering at night — dark exposed grid, huge type, project cards, cutout portrait in neon glow.",
    palette: ["#0F0F0E", "#F0EFEA", "#FF3B26", "#3D7BFF"],
    round: 1,
  },
  {
    slug: "5",
    name: "Aurora",
    concept: "Dark glass under drifting aurora light, sampled straight from the neon ring in the portrait.",
    palette: ["#0B0714", "#FF3D81", "#7C3AED", "#22D3EE"],
    round: 1,
  },
];
