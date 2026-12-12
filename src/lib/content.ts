export type Project = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  blurb: string;
  tags: string[];
  stack: string[];
  year: string;
  status: string;
  github?: string;
  live?: string;
  /** URL of the running app to embed as a live insert. */
  demo?: string;
  /** Screenshot shown as the window's poster until the live app runs. */
  image?: string;
  /** Phone-sized screenshot, for projects shown in a phone frame. */
  mobileImage?: string;
  /** Screen recording (mp4), shown in the case panel when supplied. */
  video?: string;
  /** Window chrome: a browser window or a phone. */
  frame?: "browser" | "phone";
  /** Display name in title case, for window titles and icon labels. */
  name: string;
  accent: string;
};

export const site = {
  name: "Rohan Ahire",
  handle: "ROHAN",
  role: "Full-stack · AI engineer",
  location: "Mumbai, India · Remote",
  email: "ahirerohan3.14@gmail.com",
  github: "https://github.com/rohan-ahire1",
  linkedin: "https://linkedin.com/in/rohan-ahire1",
  resume: "/resume.pdf",
  tagline: "I build SaaS products and AI tools end to end: payments, data pipelines, and agents that do real work.",
  bio: "I'm a full-stack engineer at Pattern. Over three years I've built billing and payments for 48+ brands, a commission system for 67,000+ ambassadors, a creator platform for 1,200+ TikTok creators, and AI tooling: a read-only database MCP server that lets the team's AI agents query data safely, an MCP chat that lets support dig into incidents alone, and a pipeline that triages errors and opens fixes. Outside work I ship small products of my own, start to finish.",
  availability: "Open to remote roles",
  /** Portrait for the README window; supplied later. */
  photo: undefined as string | undefined,
};

export const contactHref =
  `mailto:${site.email}?subject=${encodeURIComponent("Hello — via rohanahire.com")}`;

export const marquee = [
  "TYPESCRIPT",
  "REACT",
  "NEXT.JS",
  "NODE.JS",
  "PYTHON",
  "POSTGRES",
  "STRIPE",
  "MCP",
  "LLM AGENTS",
  "ELASTICSEARCH",
  "DUCKDB",
  "REMOTION",
];

export const projects: Project[] = [
  {
    id: "recoup",
    number: "01",
    title: "RECOUP",
    name: "Recoup",
    subtitle: "Getting small unpaid invoices paid",
    blurb:
      "Collections software for small businesses. A reminder engine decides who to nudge next and stops the moment someone pays, replies, promises, or disputes. Customers pay in full or on a plan through Stripe, texts go out over Twilio, and Claude reads the replies. Runs as a demo with sample data.",
    tags: ["SaaS", "Payments", "AI"],
    stack: ["Next.js", "TypeScript", "SQLite", "Stripe", "Twilio", "Claude API"],
    year: "2026",
    status: "Demo",
    live: "https://recoup.rohanahire.com/explore",
    image: "/work/recoup.jpg",
    accent: "#0F6B5C",
  },
  {
    id: "pointer",
    number: "02",
    title: "POINTER",
    name: "Pointer",
    subtitle: "Interview patterns you can watch and run",
    blurb:
      "A free course on the 15 patterns behind most coding-interview problems. Each lesson has a one-minute animated explainer made in Remotion and a visualizer that steps through the real algorithm, line by line. ⌘K search, progress saved on your device, works on a phone.",
    tags: ["Education", "Interactive", "Video"],
    stack: ["Next.js 16", "React 19", "TypeScript", "Remotion", "Vitest"],
    year: "2026",
    status: "Live",
    live: "https://pointer.rohanahire.com",
    image: "/work/pointer.jpg",
    accent: "#C9541A",
  },
  {
    id: "scoutline",
    number: "03",
    title: "SCOUTLINE",
    name: "Scoutline",
    subtitle: "Finds and scores sales leads",
    blurb:
      "A research engine that discovers local businesses, crawls their sites for verified emails, and scores each lead with a rule engine plus an LLM review of a screenshot of the site. A web service and a worker share a job queue with retries and timeouts; discovery runs every night on its own.",
    tags: ["AI", "Data", "Automation"],
    stack: ["Node.js", "Express", "React", "SQLite", "OpenAI", "Headless Chrome"],
    year: "2026",
    status: "Private",
    accent: "#3A3A8C",
  },
  {
    id: "multibagger",
    number: "04",
    title: "MULTIBAGGER",
    name: "Multibagger",
    subtitle: "Stock research with live paper trading",
    blurb:
      "A research platform for Indian stocks, built on versioned NSE data. Every strategy has to pass walk-forward and holdout tests before it counts, and most don't. The few that survive run as daily paper-trading books on a server, with alerts to my phone.",
    tags: ["Quant", "Data", "Backtest"],
    stack: ["Python", "DuckDB", "Parquet", "Polars", "systemd"],
    year: "2025–26",
    status: "Running",
    accent: "#0B3D91",
  },
  {
    id: "flaggo",
    number: "05",
    title: "FLAGGO",
    name: "Flaggo",
    subtitle: "Learn every flag, and remember them",
    blurb:
      "A flag-learning app. Four focused stages introduce 50 flags at a time, and spaced repetition brings your mistakes back until they stick. A daily challenge, no sign-up, short rounds, and it works offline as a PWA.",
    tags: ["Game", "PWA", "Education"],
    stack: ["Vite", "React", "TypeScript", "Supabase", "Tailwind"],
    year: "2025–26",
    status: "Live",
    live: "https://flaggo.rohanahire.com",
    demo: "https://flaggo.rohanahire.com",
    image: "/work/flaggo.jpg",
    mobileImage: "/work/flaggo-m.jpg",
    frame: "phone",
    accent: "#E10600",
  },
  {
    id: "kokeandstone",
    number: "06",
    title: "KOKE & STONE",
    name: "Koke & Stone",
    subtitle: "Concept site for a moss-garden studio",
    blurb:
      "A website concept for a small garden-design studio. Full-bleed imagery, a WebGL layer with drifting spores, and slow, quiet motion. Hand-written HTML, CSS, and JavaScript, with no framework.",
    tags: ["Web design", "Motion", "WebGL"],
    stack: ["HTML", "CSS", "JavaScript", "WebGL"],
    year: "2026",
    status: "Concept",
    live: "https://kokeandstone.rohanahire.com",
    image: "/work/koke.jpg",
    accent: "#B5541E",
  },
  {
    id: "tideandtimber",
    number: "07",
    title: "TIDE & TIMBER",
    name: "Tide & Timber",
    subtitle: "Concept site for a slow-travel journal",
    blurb:
      "A website concept for a travel journal, laid out like a desk covered in paper: a journal cover, story cards, handwritten notes, a compass and a camera. Built as a React app with a hand-made, tactile feel.",
    tags: ["Web design", "Motion", "Editorial"],
    stack: ["Vite", "React", "TypeScript"],
    year: "2026",
    status: "Concept",
    live: "https://tideandtimber.rohanahire.com",
    image: "/work/tide.jpg",
    accent: "#1F3F6E",
  },
];

export const now = [
  "Building livestream analytics at Pattern",
  "5th of 60+ teams, Pattern Innovation Cup 2026",
  "Adding lessons to Pointer",
  "Running Multibagger paper books",
  "Open to remote roles, US / EU",
];

export type Stat = {
  value: number;
  suffix: string;
  label: string;
  note: string;
  decimals?: number;
};

export const stats: Stat[] = [
  { value: 3, suffix: "", label: "YEARS AT PATTERN", note: "SE I → SE II" },
  { value: 67, suffix: "K+", label: "AMBASSADORS", note: "on the commission system I built" },
  { value: 1.2, suffix: "K+", decimals: 1, label: "CREATORS ONBOARDED", note: "NextWave creator platform" },
  { value: 48, suffix: "+", label: "BRANDS BILLED", note: "billing + payments" },
  { value: 120, suffix: "×", label: "FASTER QUERY", note: "~60s → 0.5s with indexes" },
];

export type ChessPuzzle = {
  fen: string;
  from: string;
  to: string;
  san: string;
  hint: string;
};

// All puzzles: white to move, mate in one.
export const chessPuzzles: ChessPuzzle[] = [
  {
    fen: "6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1",
    from: "a1",
    to: "a8",
    san: "Ra8#",
    hint: "The back rank is soft.",
  },
  {
    fen: "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
    from: "f3",
    to: "f7",
    san: "Qxf7#",
    hint: "The oldest trick in the book.",
  },
  {
    fen: "6rk/6pp/7N/8/8/8/8/6K1 w - - 0 1",
    from: "h6",
    to: "f7",
    san: "Nf7#",
    hint: "Smothered by his own men.",
  },
  {
    fen: "7k/8/5N1K/8/8/8/8/6Q1 w - - 0 1",
    from: "g1",
    to: "g7",
    san: "Qg7#",
    hint: "The king escorts his queen.",
  },
  {
    fen: "6k1/5ppp/8/8/8/8/5PPP/3Q2K1 w - - 0 1",
    from: "d1",
    to: "d8",
    san: "Qd8#",
    hint: "Straight down the middle.",
  },
  {
    fen: "1k6/ppp5/8/8/8/8/6PP/4R1K1 w - - 0 1",
    from: "e1",
    to: "e8",
    san: "Re8#",
    hint: "Every pawn is a wall.",
  },
];

export type FlagQuestion = {
  flag: string;
  answer: string;
  options: string[];
};

export const flagQuestions: FlagQuestion[] = [
  { flag: "🇸🇮", answer: "Slovenia", options: ["Slovakia", "Slovenia", "Serbia", "Russia"] },
  { flag: "🇹🇩", answer: "Chad", options: ["Romania", "Andorra", "Chad", "Moldova"] },
  { flag: "🇮🇩", answer: "Indonesia", options: ["Monaco", "Poland", "Singapore", "Indonesia"] },
  { flag: "🇦🇺", answer: "Australia", options: ["Australia", "New Zealand", "Fiji", "Tuvalu"] },
  { flag: "🇮🇪", answer: "Ireland", options: ["Côte d'Ivoire", "Italy", "Ireland", "India"] },
  { flag: "🇱🇺", answer: "Luxembourg", options: ["Netherlands", "Luxembourg", "Russia", "Croatia"] },
  { flag: "🇲🇾", answer: "Malaysia", options: ["United States", "Liberia", "Malaysia", "Puerto Rico"] },
  { flag: "🇧🇬", answer: "Bulgaria", options: ["Hungary", "Iran", "Bulgaria", "Mexico"] },
  { flag: "🇦🇷", answer: "Argentina", options: ["Uruguay", "Argentina", "Honduras", "El Salvador"] },
  { flag: "🇸🇳", answer: "Senegal", options: ["Mali", "Cameroon", "Guinea", "Senegal"] },
  { flag: "🇳🇴", answer: "Norway", options: ["Iceland", "Denmark", "Norway", "Finland"] },
  { flag: "🇻🇪", answer: "Venezuela", options: ["Colombia", "Ecuador", "Venezuela", "Bolivia"] },
];

export const skills = [
  { group: "Product", items: ["TypeScript", "React", "Next.js", "Node.js", "Tailwind"] },
  { group: "Data", items: ["Python", "PostgreSQL", "Elasticsearch", "DuckDB", "SQL"] },
  { group: "AI", items: ["MCP servers", "LLM agents", "Claude API", "OpenAI API", "Claude Code"] },
  { group: "Payments & APIs", items: ["Stripe", "Plaid", "Shopify", "Twilio", "Salesforce"] },
];
