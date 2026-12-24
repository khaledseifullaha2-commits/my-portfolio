/**
 * The CV, line by line. The page prints these lines and Khaled PA may only
 * answer from them, so changing a line here changes both.
 * Source: public/Khaled-Seifullaha-CV.pdf and the earlier site.
 */
export const me = {
  name: "Khaled Seifullaha",
  role: "Executive Talent Specialist",
  email: "khaledseifullaha@gmail.com",
  phone: "+880 1405-710606",
  whatsapp: "8801405710606",
  linkedin: "https://www.linkedin.com/in/khaled-seifullaha24b763213/",
  github: "https://github.com/khaledseifullaha2-commits",
  cv: "/Khaled-Seifullaha-CV.pdf",
  url: "https://khaledseifullaha.vercel.app",
  /** First month in the current role: year, month (1 to 12). */
  since: [2026, 4] as const,
};

export const cv = {
  sum: "Talent Acquisition and HR professional with practical experience in end-to-end recruitment, candidate sourcing, interview coordination and HR operations.",
  role: "Executive, Talent Specialist at Enroute International Limited, Dhaka. April 2026 to present.",
  r1: "Support end-to-end recruitment: candidate sourcing, resume screening, interview scheduling and hiring coordination.",
  r2: "Communicate with candidates throughout, for a professional and positive candidate experience.",
  r3: "Coordinate with hiring managers and stakeholders on timely, data-backed recruitment decisions.",
  r4: "Maintain recruitment records, HR documentation and candidate databases with accuracy and confidentiality.",
  r5: "Apply social and environmental compliance standards for ready-made garments (RMG) during screening and onboarding.",
  r6: "Use AI-assisted research tools to reduce manual sourcing and improve process efficiency.",
  mba: "MBA, Human Resource Management. Jagannath University, 2025. CGPA 3.35 / 4.00.",
  bba: "BBA, Management. Jagannath University, 2024. CGPA 3.26 / 4.00.",
  hsc: "HSC, Commerce. BAF Shaheen College, Kurmitola, 2019. GPA 4.92 / 5.00.",
  ssc: "SSC, Commerce. Pallabi Mazedul Islam Model High School, 2017. GPA 4.23 / 5.00.",
  c1: "HRM Self-Service Workshop. Enblooming Initiative, June 2026.",
  c2: "Structured Interview Skills. Enblooming Initiative, May 2026.",
  c3: "Practical AI and Digital Productivity Tools. Enblooming Initiative, April 2026.",
  c4: "Social and Environmental Compliance for RMG. BKMEA, February 2026.",
  t1: "Microsoft 365 (Outlook, Excel, Word, PowerPoint), applicant tracking systems (ATS), HRIS platforms.",
  t2: "AI research and prompt engineering, Hermes Agent, Streamlit, Python automation, Next.js, React, Tailwind CSS, Git, GitHub, Vercel.",
  t3: "Builds web tools with AI coding assistants, without a traditional programming background.",
  p1: "AI Job Poster Generator: turns a raw job description into a 1080×1350 recruitment poster, with ten layouts and PNG export.",
  p2: "HR-TaskFlow: an Outlook-connected task manager and reminder app for recruitment follow-ups, built with Hermes Agent and Streamlit.",
  p3: "CV to JD Matcher: screens a batch of CVs against a job description and ranks them. Python and Streamlit, code on GitHub.",
  lang: "Bangla (native), English (professional).",
  open: "Open to talent acquisition and HR opportunities. References on request.",
} as const;

export type LineId = keyof typeof cv;

export const sheet: { title: string; ids: LineId[] }[] = [
  { title: "Summary", ids: ["sum"] },
  { title: "Experience", ids: ["role", "r1", "r2", "r3", "r4", "r5", "r6"] },
  { title: "Projects", ids: ["p1", "p2", "p3"] },
  { title: "Education", ids: ["mba", "bba", "hsc", "ssc"] },
  { title: "Training", ids: ["c1", "c2", "c3", "c4"] },
  { title: "Tools", ids: ["t1", "t2", "t3"] },
  { title: "Languages", ids: ["lang"] },
  { title: "Availability", ids: ["open"] },
];

export const principles = [
  {
    title: "Sourcing with intent",
    text: "Start from the role's real success criteria, map the market, and build a shortlist a hiring manager can act on.",
  },
  {
    title: "Signal over noise",
    text: "Structured screening, clear scorecards and honest candidate communication. Every hand-off is documented.",
  },
  {
    title: "Tools for the busywork",
    text: "AI and automation for the repetitive parts, so human attention goes where it matters.",
  },
];
