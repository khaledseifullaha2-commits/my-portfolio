export const site = {
  name: "Khaled Seifullaha",
  role: "Executive Talent Specialist",
  email: "khaledseifullaha@gmail.com",
  phone: "+880 1405-710606",
  phoneHref: "tel:+8801405710606",
  location: "Pallabi, Mirpur-12, Dhaka, Bangladesh",
  mapsUrl: "https://maps.google.com/?q=Pallabi,+Mirpur-12,+Dhaka",
  github: "https://github.com/khaledseifullaha2-commits",
  githubHandle: "github.com/khaledseifullaha2-commits",
  linkedin: "https://www.linkedin.com/in/khaled-seifullaha24b763213/",
  linkedinHandle: "linkedin.com/in/khaled-seifullaha24b763213",
  tagline: "AI-Powered Recruitment · Data-Driven Decisions",
  description:
    "Talent Acquisition and HR professional with practical experience in end-to-end recruitment, candidate sourcing, interview coordination, and HR operations. Familiar with AI-powered productivity tools and compliance standards.",
  heroSub:
    "End-to-end recruitment and AI-powered talent research from Dhaka, Bangladesh.",
};

export const cvPath = "/Khaled-Seifullaha-CV.pdf";

/**
 * Nav uses `/#hash` for chapters inside the home page (handled by SmartLink,
 * which smooth-scrolls when we are already home and lets Next.js navigate
 * to the anchor when we are on a subpage).
 */
export const nav = [
  { href: "/#projects", label: "Selected Work" },
  { href: "/about", label: "Profile" },
  { href: "/#experience", label: "Experience" },
  { href: "/skills-services", label: "Skills" },
  { href: "/#contact", label: "Let's Connect" },
];

export type Milestone = {
  index: string;
  range: string;
  title: string;
  org: string;
  text: string;
  tags: string[];
};

/** Chronology built strictly from verified education and role history. */
export const milestones: Milestone[] = [
  {
    index: "01",
    range: "2017 — 2019",
    title: "A commerce foundation",
    org: "BAF Shaheen College, Kurmitola",
    text: "HSC in Commerce, completed January 2019 with a GPA of 4.92 / 5.00 — the groundwork for a management-led career.",
    tags: ["HSC", "Commerce", "GPA 4.92"],
  },
  {
    index: "02",
    range: "2019 — 2024",
    title: "Management, formally studied",
    org: "Jagannath University",
    text: "BBA in Management, completed January 2024 with a CGPA of 3.26 / 4.00. Organisational behaviour and human capital became the centre of gravity.",
    tags: ["BBA", "Management", "Jagannath University"],
  },
  {
    index: "03",
    range: "2024 — 2025",
    title: "Specialising in human capital",
    org: "Jagannath University",
    text: "MBA in Human Resource Management, completed January 2025 with a CGPA of 3.35 / 4.00 — recruitment operations, HR policy, and workforce planning.",
    tags: ["MBA", "HRM", "CGPA 3.35"],
  },
  {
    index: "04",
    range: "2026 — Present",
    title: "From study to practice",
    org: "Enroute International Limited",
    text: "Executive, Talent Specialist in Dhaka — running end-to-end recruitment while layering AI-assisted research and compliance knowledge (RMG, structured interviewing) on top.",
    tags: ["Talent Acquisition", "RMG Compliance", "AI Sourcing"],
  },
];

export type TechCategory =
  | "Languages"
  | "Frontend"
  | "Backend"
  | "AI/ML"
  | "DevOps"
  | "Databases";

export const techFilters: ("All Skills" | TechCategory)[] = [
  "All Skills",
  "Languages",
  "Frontend",
  "Backend",
  "AI/ML",
  "DevOps",
  "Databases",
];

/** Only tools Khaled actually uses or has shipped with. */
export const techUniverse: { name: string; category: TechCategory }[] = [
  { name: "JavaScript", category: "Languages" },
  { name: "HTML", category: "Languages" },
  { name: "CSS", category: "Languages" },
  { name: "Next.js", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Streamlit", category: "Frontend" },
  { name: "Next.js API Routes", category: "Backend" },
  { name: "REST APIs", category: "Backend" },
  { name: "Gemini API", category: "Backend" },
  { name: "Outlook Integration", category: "Backend" },
  { name: "Hermes Agent", category: "AI/ML" },
  { name: "Prompt Engineering", category: "AI/ML" },
  { name: "LLM APIs", category: "AI/ML" },
  { name: "AI Research Tooling", category: "AI/ML" },
  { name: "Git & GitHub", category: "DevOps" },
  { name: "Vercel", category: "DevOps" },
  { name: "Candidate Databases", category: "Databases" },
  { name: "ATS Records", category: "Databases" },
  { name: "HRIS Data", category: "Databases" },
];

/** Decorative code fragments for the transmission backdrop. */
export const codeStream = [
  "const shortlist = await source(role)",
  "def screen(resume):",
  "  return score(resume) > 0.8",
  "await hermes.task.create({due})",
  "import streamlit as st",
  "st.button('Remind me')",
  "export async function POST(req)",
  "  const { jd } = await req.json()",
  "pipeline.filter(Boolean).map(rank)",
  "SELECT * FROM candidates WHERE fit",
  "git commit -m 'ship it'",
  "vercel deploy --prod",
  "prompt += context.role" ,
  "response = llm.invoke(prompt)",
  "for c in candidates: notify(c)",
  "type Stage = 'sourced' | 'hired'",
];

export const about = {
  paragraphs: [
    "I'm Khaled Seifullaha, an Executive Talent Specialist based in Dhaka, Bangladesh, currently working at Enroute International Limited. I support end-to-end recruitment processes, from candidate sourcing and resume screening to interview coordination and hiring decisions.",
    "My approach combines hands-on recruitment operations with modern AI-assisted research tools to reduce manual sourcing effort and improve efficiency. I'm skilled in stakeholder communication, maintaining recruitment records with accuracy and confidentiality, and ensuring a positive candidate experience throughout the hiring lifecycle.",
    "I hold an MBA in Human Resource Management from Jagannath University and am committed to continuous learning through professional training in structured interviewing, HRM self-service, and practical AI productivity tools.",
  ],
  highlights: [
    { icon: "🧭", title: "Talent Mapping", description: "Market & Executive Intelligence" },
    { icon: "🔄", title: "Full-Cycle", description: "End-to-End Recruitment Support" },
    { icon: "🤖", title: "AI & Tools", description: "Modern Sourcing Workflows" },
  ],
};

export const experience = [
  {
    date: "Apr 2026 - Present",
    role: "Executive, Talent Specialist",
    company: "Enroute International Limited",
    location: "Dhaka, Bangladesh",
    responsibilities: [
      "Support end-to-end recruitment activities including candidate sourcing, resume screening, interview scheduling, and hiring coordination",
      "Communicate with candidates throughout the recruitment lifecycle to ensure a professional and positive candidate experience",
      "Coordinate with hiring managers and internal stakeholders to facilitate timely, data-backed recruitment decisions",
      "Maintain recruitment records, HR documentation, and candidate databases with accuracy and confidentiality",
      "Champion HR compliance by applying knowledge of social and environmental compliance standards (RMG) during screening and onboarding",
      "Implement AI-assisted research tools to reduce manual sourcing effort and improve process efficiency",
    ],
  },
];

export const bento = [
  {
    icon: "🎯",
    title: "Talent Acquisition & Candidate Sourcing",
    text: "End-to-end recruitment process support including candidate sourcing, resume screening, interview coordination, and hiring facilitation. Experienced in managing the full candidate lifecycle while maintaining a positive candidate experience.",
    span: true,
  },
  {
    icon: "🤝",
    title: "Stakeholder Management",
    text: "Effective communication and coordination with hiring managers and internal teams to drive data-backed recruitment decisions.",
    span: false,
  },
  {
    icon: "📋",
    title: "HR Compliance & Documentation",
    text: "Maintaining recruitment records, HR documentation, and candidate databases with accuracy, confidentiality, and adherence to RMG social compliance standards.",
    span: false,
  },
  {
    icon: "🤖",
    title: "AI-Assisted Research Tools",
    text: "Proficient in AI-powered recruitment research, AI prompt writing, and digital productivity tools to streamline sourcing and reduce manual effort.",
    span: false,
  },
  {
    icon: "💻",
    title: "Technical & Digital Tools",
    text: "Microsoft Office Suite, Applicant Tracking Systems (ATS), HRIS Platforms, and a range of digital productivity tools for optimized recruitment workflows.",
    span: false,
  },
  {
    icon: "🧠",
    title: "Professional Skills",
    text: "Communication, interpersonal skills, problem solving, decision making, adaptability, time management, and cross-functional collaboration.",
    span: false,
  },
  {
    icon: "⚡",
    title: "Vibe Coder",
    text: "Leaning into AI-assisted development and rapid prototyping. Using AI coding tools and prompt engineering to build functional web solutions, automate workflows, and bring ideas to life without traditional programming expertise. Always experimenting, always shipping.",
    span: true,
  },
];

export const services = [
  {
    icon: "🔍",
    title: "End-to-End Recruitment",
    text: "Full-cycle recruitment support from job posting and candidate sourcing to interview coordination, offer management, and onboarding facilitation.",
  },
  {
    icon: "📋",
    title: "Candidate Screening & Assessment",
    text: "Thorough resume screening, initial assessment coordination, and shortlist preparation to ensure only the best-fit candidates advance.",
  },
  {
    icon: "🤖",
    title: "AI-Powered Talent Research",
    text: "Leveraging AI-assisted sourcing tools and prompt engineering to identify hard-to-find candidates and expand talent pipelines efficiently.",
  },
];

export const education = [
  {
    badge: "MBA",
    degree: "Human Resource Management",
    school: "Jagannath University",
    detail: "Completed January 2025 | CGPA: 3.35 / 4.00",
  },
  {
    badge: "BBA",
    degree: "Management",
    school: "Jagannath University",
    detail: "Completed January 2024 | CGPA: 3.26 / 4.00",
  },
  {
    badge: "HSC",
    degree: "Commerce",
    school: "BAF Shaheen College, Kurmitola",
    detail: "Completed January 2019 | GPA: 4.92 / 5.00",
  },
  {
    badge: "SSC",
    degree: "Commerce",
    school: "Pallabi Mazedul Islam Model High School",
    detail: "Completed January 2017 | GPA: 4.23 / 5.00",
  },
];

export const certifications = [
  "Social and Environmental Compliance for RMG - BKMEA (Feb 2026)",
  "HRM Self-Service Workshop - Enblooming Initiative (Jun 2026)",
  "Structured Interview Skills Training - Enblooming Initiative (May 2026)",
  "Practical AI & Digital Productivity Tools - Enblooming Initiative (Apr 2026)",
];

export const contactLinks = [
  { icon: "✉️", label: site.email, href: `mailto:${site.email}`, external: false },
  { icon: "📱", label: site.phone, href: site.phoneHref, external: false },
  { icon: "💼", label: site.linkedinHandle, href: site.linkedin, external: true },
  { icon: "📍", label: site.location, href: site.mapsUrl, external: true },
];

export type ProjectCover = "poster" | "workflow" | "automation";

export type Project = {
  index: string;
  name: string;
  tagline: string;
  href: string;
  external?: boolean;
  cta: string;
  stack?: string[];
  bottleneck?: string;
  choice?: string;
  deliverable?: string;
  impact?: string;
  year?: string;
  role?: string;
  cover?: ProjectCover;
  highlights?: string[];
};

export const projects: Project[] = [
  {
    index: "01",
    name: "AI Job Poster Generator",
    tagline: "From a raw job description to a share-ready recruitment poster in one click.",
    href: "/job-poster",
    cta: "Try it live",
    stack: ["Next.js", "Gemini API", "html-to-image"],
    year: "2026",
    role: "Design & build",
    cover: "poster",
    highlights: [
      "Zero-API parser fills the poster the moment a JD is pasted",
      "Ten layouts, corporate themes, and per-part colour control",
      "One-click 1080×1350 PNG export with self-hosted fonts",
    ],
    bottleneck:
      "Recruiters rewrite job ads into social-ready posters by hand, a slow, inconsistent process that blocks quick hiring pushes.",
    choice:
      "Built a local extraction parser for instant results, with an optional Gemini refinement layer when an API key is configured.",
    deliverable:
      "A live studio that parses title, deadline, responsibilities and requirements, then exports a crisp 1080×1350 PNG ready for LinkedIn or Facebook.",
    impact:
      "Turns minutes of manual poster work into one click, with no design tooling required and full control over every extracted field.",
  },
  {
    index: "02",
    name: "HR-TaskFlow",
    tagline:
      "An Outlook-connected AI task manager and reminder app, built with Hermes Agent and Streamlit, that keeps recruitment follow-ups from slipping through the cracks.",
    href: "https://github.com/khaledseifullaha2-commits",
    external: true,
    cta: "View on GitHub",
    stack: ["Hermes Agent", "Streamlit", "Outlook"],
    year: "2026",
    role: "Workflow automation",
    cover: "workflow",
    highlights: [
      "Turns scattered follow-ups into a single tracked queue",
      "Outlook integration keeps reminders in the inbox flow",
      "Natural-language task capture through an AI agent",
    ],
  },
  {
    index: "03",
    name: "AI & Recruitment Automation Tools",
    tagline:
      "Custom recruitment workflows, scrapers, and web tools that cut manual sourcing effort and keep hiring pipelines moving.",
    href: "https://github.com/khaledseifullaha2-commits",
    external: true,
    cta: "View on GitHub",
    stack: ["Python", "Scrapers", "Workflow Automation"],
    year: "2025 — 2026",
    role: "Tooling",
    cover: "automation",
    highlights: [
      "Scripted sourcing and data-extraction pipelines",
      "Repeatable workflows instead of one-off manual passes",
      "Built to slot into an existing ATS and inbox routine",
    ],
  },
];

/** Hero proof points — qualitative, drawn from the verified record above. */
export const stats: { value: string; label: string; hint: string }[] = [
  { value: "Full-cycle", label: "Talent acquisition", hint: "source → screen → offer" },
  { value: "MBA", label: "Education", hint: "Jagannath University" },
  { value: "04", label: "Certifications", hint: "RMG · interviews · AI" },
  { value: "AI-native", label: "Tooling", hint: "sourcing workflows" },
];

/** Quick personal snapshot (Sohag-style facts panel). */
export const facts: { label: string; value: string }[] = [
  { label: "Based in", value: "Dhaka, Bangladesh" },
  { label: "Current role", value: "Executive, Talent Specialist" },
  { label: "Company", value: "Enroute International Limited" },
  { label: "Experience", value: "End-to-end recruitment" },
  { label: "Education", value: "MBA — Human Resource Management" },
  { label: "Languages", value: "Bangla · English" },
  { label: "Availability", value: "Open to opportunities" },
  { label: "Focus", value: "Talent research & HR systems" },
];

/** How I work — three operating principles. */
export const principles: { index: string; title: string; text: string }[] = [
  {
    index: "01",
    title: "Sourcing with intent",
    text: "Start from the role's real success criteria, map the market, and build a shortlist that a hiring manager can act on — not a pile of résumés.",
  },
  {
    index: "02",
    title: "Signal over noise",
    text: "Structured screening, clear scorecards, and honest candidate communication. Every hand-off is documented so decisions stay defensible.",
  },
  {
    index: "03",
    title: "Tools that remove busywork",
    text: "Practical AI and automation for the repetitive parts — research, formatting, reminders — so human attention goes where it matters.",
  },
];

export const stackStrip = [
  "Next.js",
  "Tailwind CSS",
  "Gemini API",
  "html-to-image",
  "lucide-react",
  "ATS",
  "HRIS",
  "Microsoft 365",
];

export const skillStrip = [
  "Talent Sourcing",
  "Resume Screening",
  "Structured Interviewing",
  "ATS & HRIS",
  "RMG Compliance",
  "HR Analytics",
  "Stakeholder Management",
  "AI-Assisted Research",
];

export const skillsUniverse = [
  {
    label: "Soft Skills",
    items: [
      "Communication",
      "Interpersonal",
      "Leadership",
      "Problem-solving",
      "Adaptability",
      "Time Management",
      "Cross-functional collaboration",
    ],
  },
  {
    label: "Core Skills",
    items: [
      "Recruitment Operations",
      "Candidate Sourcing",
      "Resume Screening",
      "Interview Coordination",
      "ATS & HRIS",
      "Hiring Facilitation",
    ],
  },
  {
    label: "Hard Skills",
    items: [
      "HR Compliance (RMG)",
      "Structured Interviewing",
      "AI Prompt Writing",
      "HRIS Data Management",
      "ATS Administration",
      "HR Analytics",
    ],
  },
];

export const chatQA = [
  {
    q: "What do you do?",
    a: "I'm your guide to Khaled Seifullaha — Executive Talent Specialist at Enroute International Limited in Dhaka. He runs end-to-end recruitment: sourcing, screening, interview coordination and hiring decisions, with AI tools layered in to remove busywork. Let me open his experience page so you can see the scope.",
    href: "/experience",
    label: "Experience",
  },
  {
    q: "Where are you based?",
    a: "Khaled is based in Pallabi, Mirpur-12, Dhaka, Bangladesh, and works with local and international hiring needs. Opening the contact page so you have the full details.",
    href: "/contact",
    label: "Contact",
  },
  {
    q: "What's your education?",
    a: "He holds an MBA in Human Resource Management and a BBA in Management, both from Jagannath University, plus certifications in RMG compliance, structured interviewing and AI productivity tools. I'll take you to his profile.",
    href: "/about",
    label: "Profile",
  },
  {
    q: "What tools do you use?",
    a: "ATS and HRIS platforms, Microsoft 365, AI-assisted research and AI prompt writing for sourcing workflows — and he's a vibe coder too. The skills page has the full organogram.",
    href: "/skills-services",
    label: "Skills & Services",
  },
  {
    q: "How can I reach you?",
    a: "Email khaledseifullaha@gmail.com, call +880 1405-710606, or connect on LinkedIn. Taking you to the contact page now.",
    href: "/contact",
    label: "Contact",
  },
  {
    q: "What are your soft skills?",
    a: "Communication, interpersonal skill, leadership, problem-solving, adaptability, time management and cross-functional collaboration. These are the branches recruiters notice first — I'll show you them on the skills organogram.",
    href: "/skills-services",
    label: "Skills & Services",
  },
  {
    q: "What core recruitment skills do you have?",
    a: "Recruitment operations, candidate sourcing, resume screening, interview coordination, ATS/HRIS management and hiring facilitation — full-cycle recruitment with compliance and a strong candidate experience. Opening the skills organogram.",
    href: "/skills-services",
    label: "Skills & Services",
  },
  {
    q: "What hard skills do you bring?",
    a: "HR compliance for RMG, structured interviewing, AI prompt writing, HRIS data management, ATS administration and HR analytics. The skills page groups all three branches into one 3D organogram.",
    href: "/skills-services",
    label: "Skills & Services",
  },
  {
    q: "Can you help me write a resume?",
    a: "He can review structure, ATS keywords and how to frame achievements — not write a full resume, but a solid review. Best route is a direct message through the contact page.",
    href: "/contact",
    label: "Contact",
  },
  {
    q: "What is RMG compliance?",
    a: "RMG compliance covers the social and environmental standards of the Ready-Made Garment industry. Khaled applies it during screening and onboarding so hiring stays ethical and audit-ready. His experience page shows where that fits.",
    href: "/experience",
    label: "Experience",
  },
];
