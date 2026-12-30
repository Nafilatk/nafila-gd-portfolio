export type ProjectCategory =
  | "Branding & Visual Identity"
  | "Social Media Design"
  | "Marketing & Advertising"
  | "Packaging Design"
  | "Poster Design"
  | "Creative Experiments";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  year: string;
  image: string;
  alt: string;
  overview: string;
  objectives: string[];
  concept: string;
  process: string[];
  outcome: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "brand-system-placeholder",
    title: "Brand System — Placeholder",
    category: "Branding & Visual Identity",
    year: "2026",
    image: "/project-placeholder.svg",
    alt: "Neutral placeholder for a brand identity presentation",
    overview: "A flexible visual identity concept created as replaceable portfolio placeholder copy.",
    objectives: ["Establish a clear visual language", "Create scalable brand assets", "Present the system consistently"],
    concept: "Placeholder concept: pair a confident typographic structure with a restrained, versatile visual rhythm.",
    process: ["Discovery and audit", "Identity direction", "System development", "Final presentation"],
    outcome: "Replace this placeholder with verified project results when final artwork and outcomes are available.",
    featured: true,
  },
  {
    slug: "social-campaign-placeholder",
    title: "Social Campaign — Placeholder",
    category: "Social Media Design",
    year: "2026",
    image: "/project-placeholder.svg",
    alt: "Neutral placeholder for social media campaign artwork",
    overview: "A modular social campaign layout designed for consistent publishing across formats.",
    objectives: ["Build a reusable content grid", "Improve campaign recognition", "Adapt key messages across formats"],
    concept: "A bold editorial framework that remains clear across feed posts, stories, and campaign highlights.",
    process: ["Campaign planning", "Content mapping", "Template design", "Format adaptation"],
    outcome: "Replace this section with an honest description of campaign performance or creative scope.",
    featured: true,
  },
  {
    slug: "advertising-series-placeholder",
    title: "Advertising Series — Placeholder",
    category: "Marketing & Advertising",
    year: "2025",
    image: "/project-placeholder.svg",
    alt: "Neutral placeholder for an advertising campaign",
    overview: "A sample advertising series demonstrating a cohesive idea across several deliverables.",
    objectives: ["Create immediate visual impact", "Maintain message hierarchy", "Support multi-channel use"],
    concept: "A simple, direct concept built around contrast, scale, and a memorable focal point.",
    process: ["Strategy and messaging", "Visual exploration", "Campaign refinement", "Channel adaptation"],
    outcome: "Project metrics should only be added when verified by the designer or client.",
  },
  {
    slug: "packaging-concept-placeholder",
    title: "Packaging Concept — Placeholder",
    category: "Packaging Design",
    year: "2025",
    image: "/project-placeholder.svg",
    alt: "Neutral placeholder for packaging design",
    overview: "A packaging concept placeholder for shelf presence and structured product information.",
    objectives: ["Clarify product information", "Create shelf differentiation", "Build a scalable packaging family"],
    concept: "A clean container system using hierarchy, repeatable marks, and restrained detail.",
    process: ["Format research", "Structure planning", "Graphic development", "Mockup presentation"],
    outcome: "Replace with production notes and verified outcomes before publishing.",
  },
  {
    slug: "poster-study-placeholder",
    title: "Poster Study — Placeholder",
    category: "Poster Design",
    year: "2025",
    image: "/project-placeholder.svg",
    alt: "Neutral placeholder for an editorial poster",
    overview: "An exploratory poster collection focused on type, proportion, and visual hierarchy.",
    objectives: ["Experiment with typographic scale", "Develop a strong hierarchy", "Create print-ready compositions"],
    concept: "Poster compositions that use a disciplined grid with expressive typographic moments.",
    process: ["Reference collection", "Thumbnail studies", "Digital composition", "Print preparation"],
    outcome: "Final display context and project outcomes can be added here.",
  },
  {
    slug: "creative-experiment-placeholder",
    title: "Creative Experiment — Placeholder",
    category: "Creative Experiments",
    year: "2026",
    image: "/project-placeholder.svg",
    alt: "Neutral placeholder for a creative design experiment",
    overview: "An experimental visual study that explores new combinations of form and composition.",
    objectives: ["Explore unfamiliar visual methods", "Document iterations", "Develop new reusable motifs"],
    concept: "An open-ended process focused on contrast, interruption, and unexpected detail.",
    process: ["Visual prompt", "Rapid variations", "Selection", "Art direction"],
    outcome: "Add verified exhibition, publication, or personal learning context if applicable.",
  },
];
