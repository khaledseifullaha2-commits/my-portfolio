/* Khaled PA's scripted layer, built from the portfolio's own files. */
const Agent=(()=>{const M={"data/cv":(exports,require)=>{"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.principles = exports.sheet = exports.cv = exports.me = void 0;
/**
 * The CV, line by line. The page prints these lines and Khaled PA may only
 * answer from them, so changing a line here changes both.
 * Source: public/Khaled-Seifullaha-CV.pdf and the earlier site.
 */
exports.me = {
    name: "Khaled Seifullaha",
    role: "Executive Talent Specialist",
    email: "khaledseifullaha@gmail.com",
    phone: "+880 1405-710606",
    whatsapp: "8801405710606",
    linkedin: "https://www.linkedin.com/in/khaled-seifullaha24b763213/",
    github: "https://github.com/khaledseifullaha2-commits",
    cv: "https://khaledseifullaha.vercel.app/Khaled-Seifullaha-CV.pdf",
    url: "https://khaledseifullaha.vercel.app",
    /** First month in the current role: year, month (1 to 12). */
    since: [2026, 4],
};
exports.cv = {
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
};
exports.sheet = [
    { title: "Summary", ids: ["sum"] },
    { title: "Experience", ids: ["role", "r1", "r2", "r3", "r4", "r5", "r6"] },
    { title: "Projects", ids: ["p1", "p2", "p3"] },
    { title: "Education", ids: ["mba", "bba", "hsc", "ssc"] },
    { title: "Training", ids: ["c1", "c2", "c3", "c4"] },
    { title: "Tools", ids: ["t1", "t2", "t3"] },
    { title: "Languages", ids: ["lang"] },
    { title: "Availability", ids: ["open"] },
];
exports.principles = [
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
},
"lib/agent":(exports,require)=>{"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dontKnow = exports.FIT = exports.LONG = exports.starters = void 0;
exports.monthsInRole = monthsInRole;
exports.checkFit = checkFit;
exports.answer = answer;
exports.verify = verify;
/**
 * Khaled PA, the part that needs no AI service. It matches a question to a
 * checked answer and names the CV lines behind it, or says it doesn't know.
 * Runs in the browser, so common questions are instant, free and private.
 */
const cv_1 = require("../data/cv");
function monthsInRole(now = new Date()) {
    return Math.max(1, (now.getFullYear() - cv_1.me.since[0]) * 12 + now.getMonth() + 1 - cv_1.me.since[1]);
}
const tenure = () => {
    const m = monthsInRole();
    if (m < 12)
        return `about ${m} month${m === 1 ? "" : "s"}`;
    const y = Math.floor(m / 12);
    return `a little over ${y} year${y === 1 ? "" : "s"}`;
};
exports.starters = [
    "What does Khaled do?",
    "How much experience does he have?",
    "What has he built?",
    "Does he know SAP?",
];
/** Longer than this is read as a pasted job ad. */
exports.LONG = 260;
exports.FIT = "Check him against a job ad";
const topics = [
    {
        id: "hello",
        k: ["hi", "hello", "hey", "salam", "assalamu alaikum", "good morning", "good evening", "হ্যালো", "সালাম"],
        a: () => "Hello. Ask me about Khaled's work, studies or projects, and I'll show you the line on the CV it comes from.",
        next: exports.starters.slice(0, 3),
    },
    { id: "thanks", k: ["thanks", "thank you", "great", "ok", "okay", "nice", "ধন্যবাদ"], a: () => "Glad that helped. Khaled is one message away if you want the human version.", handover: true },
    {
        id: "who",
        k: ["are you ai", "are you a bot", "are you a robot", "are you human", "are you real", "are you a real person", "real person", "are you khaled", "who are you", "what are you", "chatbot", "khaled pa", "how do you work"],
        a: () => "I'm Khaled PA, an automated assistant. I'm not Khaled, and I only know what's on this page. If the answer isn't here, I say so.",
        next: exports.starters.slice(0, 2),
    },
    {
        id: "do",
        k: ["what does khaled do", "what does he do", "what do you do", "day to day", "his job", "current job", "current role", "role", "responsibilities", "about khaled", "about him", "who is khaled", "who is he", "tell me about", "work at", "company", "employer", "enroute", "recruiter", "কাজ", "পরিচয়"],
        a: () => "He's a talent specialist at Enroute International in Dhaka. He supports hiring end to end: finding candidates, screening CVs, scheduling interviews and coordinating the hire.",
        cites: ["role", "r1"],
        next: ["How much experience does he have?", "What has he built?"],
    },
    {
        id: "years",
        k: ["experience", "how much experience", "how many years", "years of experience", "years", "how long", "seniority", "senior", "junior", "fresher", "previous job", "past jobs", "worked before", "অভিজ্ঞতা"],
        a: () => `He's been in this role since April 2026, so ${tenure()}. It's the only job on the CV. Before it he finished a BBA and an MBA.`,
        cites: ["role", "mba", "bba"],
        next: ["Why should I hire him?", exports.FIT],
    },
    {
        id: "why",
        k: ["why should i hire", "why hire", "why him", "good fit", "strengths", "strength", "stand out", "what makes him", "best at", "weakness", "weaknesses", "gaps", "worth interviewing"],
        a: () => `On paper: an MBA in HR, hands-on recruitment now, and he builds tools for the slow parts. The trade-off is time in the job, ${tenure()} so far.`,
        cites: ["mba", "r1", "r6", "role"],
        next: [exports.FIT, "What has he built?"],
    },
    {
        id: "edu",
        k: ["education", "degree", "degrees", "study", "studied", "studies", "university", "college", "school", "mba", "bba", "hsc", "ssc", "cgpa", "gpa", "grades", "academic", "graduate", "qualification", "qualifications", "jagannath", "পড়াশোনা", "শিক্ষা", "বিশ্ববিদ্যালয়"],
        a: () => "An MBA in Human Resource Management (CGPA 3.35) and a BBA in Management (CGPA 3.26), both from Jagannath University.",
        cites: ["mba", "bba"],
        next: ["What training has he done?", "How much experience does he have?"],
    },
    {
        id: "cert",
        k: ["certificate", "certificates", "certification", "certifications", "certified", "training", "trainings", "courses", "course", "workshop", "bkmea", "enblooming"],
        a: () => "Four in 2026: garment-sector compliance with BKMEA, then practical AI tools, structured interviewing and HRM self-service with Enblooming Initiative.",
        cites: ["c1", "c2", "c3", "c4"],
        next: ["What is RMG compliance?", "How does he screen candidates?"],
    },
    {
        id: "rmg",
        k: ["rmg", "compliance", "garment", "garments", "factory", "social compliance", "environmental"],
        a: () => "RMG is ready-made garments, Bangladesh's clothing industry. He trained in its social and environmental standards with BKMEA and applies them in screening and onboarding.",
        cites: ["c4", "r5"],
        next: ["What training has he done?"],
    },
    {
        id: "built",
        k: ["built", "build", "projects", "project", "portfolio", "apps", "made", "side projects", "github", "work samples", "examples", "প্রজেক্ট"],
        a: () => "Three recruitment tools: a job poster generator that's live on this site, an Outlook-connected follow-up tracker, and a matcher that ranks CVs against a job description.",
        cites: ["p1", "p2", "p3"],
        link: { href: "https://khaledseifullaha.vercel.app/job-poster", label: "Try the poster tool" },
        next: ["Can he code?", "How does the CV matcher work?"],
    },
    {
        id: "poster",
        k: ["poster", "job poster", "poster generator", "poster tool"],
        a: () => "You paste a job description and it becomes a 1080×1350 poster. There are ten layouts, and it exports a PNG ready for LinkedIn or Facebook.",
        cites: ["p1"],
        link: { href: "https://khaledseifullaha.vercel.app/job-poster", label: "Try it" },
        next: ["What else has he built?", "Can he code?"],
    },
    {
        id: "task",
        k: ["taskflow", "hr-taskflow", "task manager", "reminder", "reminders", "follow-up", "follow-ups", "outlook app"],
        a: () => "HR-TaskFlow is a task manager connected to Outlook. It keeps recruitment follow-ups in one queue with reminders. There's no public demo here.",
        cites: ["p2"],
        next: ["What else has he built?"],
    },
    {
        id: "match",
        k: ["matcher", "cv matcher", "ranker", "cv ranker", "rank cvs", "ats project", "scoring"],
        a: () => "It reads a job description, pulls out what the role asks for, then scores and ranks a batch of CVs against it. The code is public.",
        cites: ["p3"],
        link: { href: "https://github.com/khaledseifullaha2-commits/Cv-Ranker", label: "See the code" },
        next: ["Can he code?"],
    },
    {
        id: "code",
        k: ["code", "coding", "coder", "programmer", "programming", "developer", "engineer", "technical", "vibe coder", "software"],
        a: () => "He builds with AI coding tools rather than as a trained programmer. The poster tool is live, so you can judge the result yourself.",
        cites: ["t3", "p1"],
        link: { href: "https://khaledseifullaha.vercel.app/job-poster", label: "Try the poster tool" },
        next: ["What has he built?"],
    },
    {
        id: "tools",
        k: ["tools", "tool", "software does he use", "skills", "skill", "tech stack", "stack", "ai", "ai tools", "artificial intelligence", "prompt engineering", "automation", "systems", "দক্ষতা"],
        a: () => "For hiring: applicant tracking systems, HRIS and Microsoft 365. For research and building: AI tools, prompt engineering, Python automation, Streamlit and Next.js.",
        cites: ["t1", "t2", "r6"],
        next: ["What has he built?", "Does he know SAP?"],
    },
    {
        id: "screen",
        k: ["screen", "screening", "how does he screen", "sourcing", "source candidates", "interview process", "structured interview", "interviewing", "how does he work", "approach", "method", "candidate experience", "hiring process"],
        a: () => "He starts from what the role needs to succeed, screens to a structure and keeps candidates informed. He also trained in structured interviewing in May 2026.",
        cites: ["r1", "r2", "c2"],
        next: ["What training has he done?", "How much experience does he have?"],
    },
    {
        id: "stake",
        k: ["hiring manager", "hiring managers", "stakeholder", "stakeholders", "records", "confidential", "confidentiality", "documentation", "database", "databases"],
        a: () => "He coordinates with hiring managers on recruitment decisions, and keeps the records, HR documents and candidate databases accurate and confidential.",
        cites: ["r3", "r4"],
    },
    {
        id: "where",
        k: ["where", "based", "location", "live", "city", "country", "dhaka", "bangladesh", "ঠিকানা", "কোথায়"],
        a: () => "He's based in Dhaka, Bangladesh, and works there now. The CV doesn't say whether he'd relocate, so ask him that one.",
        cites: ["role"],
        handover: true,
    },
    {
        id: "lang",
        k: ["language", "languages", "english", "bangla", "bengali", "speak", "ভাষা"],
        a: () => "Bangla is his native language, and he works in English at a professional level.",
        cites: ["lang"],
    },
    {
        id: "open",
        k: ["available", "availability", "open to work", "open to opportunities", "looking for a job", "opportunities", "opportunity", "hire him", "hire khaled", "vacancy", "offer him", "references", "reference"],
        a: () => "Yes, he's open to talent acquisition and HR roles, with references on request. His notice period isn't on the CV, so ask him directly.",
        cites: ["open"],
        handover: true,
    },
    {
        id: "contact",
        k: ["contact", "reach", "email", "phone", "number", "call", "whatsapp", "linkedin", "message him", "talk to him", "talk to khaled", "get in touch", "যোগাযোগ", "ফোন"],
        a: () => `WhatsApp or call ${cv_1.me.phone}, or write to ${cv_1.me.email}.`,
        handover: true,
    },
    {
        id: "cv",
        k: ["download cv", "download", "pdf", "resume", "his cv", "the cv", "cv file"],
        a: () => "You're looking at it. The PDF has the same facts on two pages.",
        link: { href: cv_1.me.cv, label: "Open the PDF" },
        next: [exports.FIT],
    },
    {
        id: "site",
        k: ["this website", "this site", "site like this", "website like this", "portfolio like this", "make me a", "build me a", "build a website", "want one"],
        a: () => "Khaled made this one with AI coding tools, and yes, you can ask him for a site of your own. Tell him who it should impress.",
        handover: true,
    },
    {
        id: "private",
        k: ["salary", "expected salary", "pay", "how old", "age", "married", "wife", "religion", "religious", "political", "politics", "relocate", "notice period", "visa", "address", "home address", "health", "family", "girlfriend", "why did he leave", "candidates he hired", "clients", "বেতন"],
        a: () => "That isn't on the CV or this site, and I won't guess on his behalf. He can answer it himself.",
        handover: true,
        known: false,
    },
];
const norm = (s) => ` ${s.toLowerCase().normalize("NFC").replace(/[’']s\b/g, "").replace(/[^\p{L}\p{M}\p{N}+#.\- ]+/gu, " ").replace(/\.(?=\s|$)/g, " ").replace(/\s+/g, " ").trim()} `;
const has = (hay, phrase) => hay.includes(` ${phrase} `);
function best(q) {
    let hit = [];
    let top = null;
    let score = 0;
    for (const t of topics) {
        let s = 0;
        const found = t.k.filter((k) => has(q, k));
        for (const k of found)
            s += 1 + (k.split(" ").length - 1) * 1.6;
        // Private matters win ties: "what salary for his current role" is about salary.
        if (s && t.id === "private")
            s += 2;
        if (s && (t.id === "hello" || t.id === "thanks"))
            s -= 0.8;
        if (s > score) {
            score = s;
            top = t;
            hit = found;
        }
    }
    return { top, score, hit };
}
/* ── Known skills: what a job ad may ask for, and where the CV shows it ── */
const vocab = [
    ["Recruitment, end to end", /recruit|talent acqui|hiring|full.?cycle/i, ["r1"]],
    ["Candidate sourcing", /sourc(e|ing)|head.?hunt/i, ["r1"]],
    ["CV screening", /screen|shortlist/i, ["r1"]],
    ["Interview coordination", /interview/i, ["r1", "c2"]],
    ["Stakeholder communication", /stakeholder|hiring manager|line manager/i, ["r3"]],
    ["HR records", /documentation|records|personal file|database/i, ["r4"]],
    ["RMG compliance", /\brmg\b|garment|social compliance|bsci|sedex/i, ["r5", "c4"]],
    ["Onboarding", /onboard|induction|joining formalit/i, ["r5"]],
    ["MBA in HR", /\bmba\b|master'?s?\b|post.?grad/i, ["mba"]],
    ["Bachelor's degree", /\bbba\b|bachelor|graduat|honou?rs/i, ["bba"]],
    ["ATS", /\bats\b|applicant tracking/i, ["t1"]],
    ["HRIS", /\bhris\b|hr software|hrm software/i, ["t1"]],
    ["Excel and Microsoft 365", /excel|microsoft|ms office|ms word|powerpoint|outlook/i, ["t1"]],
    ["AI tools", /\bai\b|artificial intel|chatgpt|prompt/i, ["r6", "t2"]],
    ["Automation", /automat|python/i, ["t2"]],
    ["English", /english/i, ["lang"]],
    ["Bangla", /\bbangla\b|bengali/i, ["lang"]],
];
/** Common asks that the CV does not show. Move a line up when that changes. */
const missing = [
    ["Payroll", /payroll|salary sheet|compensation and benefit|comp & ben|\bc&b\b/i],
    ["Labour law", /labou?r law|labou?r act/i],
    ["Performance management", /performance (management|apprais|review)|\bkpi/i],
    ["Employee relations", /employee relation|grievance|disciplin/i],
    ["Learning and development", /learning (and|&) development|\bl&d\b|training needs/i],
    ["Team management", /manag\w* (a |the )?team|team lead|lead a team|people management|supervis/i],
    ["SAP", /\bsap\b/i], ["Workday", /workday/i], ["Oracle", /oracle/i], ["Odoo", /\bodoo\b/i],
    ["SQL", /\bsql\b/i], ["Power BI", /power ?bi/i], ["Tableau", /tableau/i],
    ["SHRM or CIPD", /\bshrm\b|\bcipd\b|\bphr\b|\bpgdhrm?\b/i],
    ["LinkedIn Recruiter", /linkedin recruiter/i], ["Bdjobs", /bdjobs/i],
    ["Tally", /\btally\b/i], ["Driving licence", /driving licen/i], ["Arabic", /\barabic\b/i], ["Hindi", /\bhindi\b/i],
    ["Java", /\bjava\b/i], ["PHP", /\bphp\b/i], ["Figma", /\bfigma\b/i], ["Photoshop", /photoshop/i],
];
function yearsLine(ad) {
    const y = ad.match(/(\d{1,2})\s*(?:\+|(?:-|–|to)\s*\d{1,2})?\s*\+?\s*(?:years?|yrs?)/i);
    const asked = y ? Number(y[1]) : 0;
    if (!asked)
        return undefined;
    const short = asked * 12 > monthsInRole();
    return `The ad asks for ${asked} year${asked === 1 ? "" : "s"}. He has ${tenure()} in recruitment${short ? ", so that's short" : ""}.`;
}
function checkFit(ad) {
    const yes = vocab.filter(([, r]) => r.test(ad)).map(([label, , cites]) => ({ label, cites }));
    const no = missing.filter(([, r]) => r.test(ad)).map(([label]) => label);
    const years = yearsLine(ad);
    if (yes.length + no.length < 2)
        return { text: "I couldn't find enough in that to compare. Paste the part of the ad that lists duties and requirements.", cites: [], known: false };
    return {
        text: `I found ${yes.length + no.length} things in the ad I can check. ${yes.length} ${yes.length === 1 ? "is" : "are"} on the CV${no.length ? `, ${no.length} ${no.length === 1 ? "isn't" : "aren't"}` : ""}.`,
        cites: [...new Set(yes.flatMap((v) => v.cites))].slice(0, 8),
        known: true,
        handover: true,
        fit: { yes, no, years },
    };
}
const dontKnow = () => ({
    text: "I don't know. It isn't on the CV or this site, and I won't guess. Khaled can answer it himself.",
    cites: [], known: false, handover: true, next: exports.starters.slice(0, 2),
});
exports.dontKnow = dontKnow;
const ready = new Set([...exports.starters, ...topics.flatMap((t) => t.next ?? [])]);
const filler = new Set("a an the is are was does do did has have he his him khaled seifullaha what which how who where when why can could would will to of in on at for with and any about me tell please there i you your".split(" "));
/**
 * Returns null when unsure, so the caller can try the AI or say it doesn't know.
 * With `strict`, it also returns null unless the question is almost exactly one
 * it has a checked answer for. That is used when the AI is on.
 */
function answer(question, strict = false) {
    const raw = question.trim();
    if (raw.length > exports.LONG)
        return strict ? null : checkFit(raw);
    const q = norm(raw);
    const sure = (words) => {
        if (!strict || ready.has(raw))
            return true;
        if (/[^\u0000-\u024f\u2010-\u2027]/.test(raw) || /\b(then|that|those|these|it|this|more|also|else|compare\w*|versus|vs|before|after|than|if|but|or|because)\b/i.test(raw))
            return false;
        const content = q.trim().split(" ").filter((w) => !filler.has(w));
        const known = new Set(words.flatMap((w) => w.split(" ")));
        return content.filter((w) => known.has(w)).length >= content.length * 0.7;
    };
    // "Does he know X?" gets a straight yes or no from the CV.
    const ask = /\b(know|knows|use|uses|used|using|familiar|proficien\w*|experience (?:with|in)|worked with|good (?:at|with)|speaks?|has)\b/i.test(raw);
    if (ask) {
        const no = missing.find(([, r]) => r.test(raw));
        if (no && (!strict || raw.split(" ").length < 7))
            return { text: `${no[0]} isn't on the CV, so I can't say he has it. Ask him, in case the CV is behind.`, cites: [], known: true, handover: true, next: ["What tools does he use?", exports.FIT] };
        const line = ["t1", "t2"].find((id) => cv_1.cv[id].split(/[,()]/).some((p) => { const w = p.replace(/\.$/, "").trim().toLowerCase(); return w.length > 1 && (has(q, w) || (w.startsWith("python") && has(q, "python"))); }));
        if (line && (!strict || raw.split(" ").length < 6))
            return { text: "Yes, it's on the CV under tools. The CV doesn't give a level, so ask him for an example.", cites: [line], known: true, next: ["What has he built?", exports.FIT] };
    }
    const { top, score, hit } = best(q);
    // One short keyword in a long question is a weak match: leave it to the AI.
    const words = q.trim().split(" ").length;
    if (!top || score < (words > 9 ? 2 : 1))
        return null;
    // Private questions always stop here and are never sent on.
    if (top.id !== "private" && !sure(hit))
        return null;
    return { text: top.a(), cites: top.cites ?? [], known: top.known ?? true, handover: top.handover, link: top.link, next: top.next };
}
/** Last guard on an AI answer: real citations, no invented numbers, names or links. */
function verify(x, question = "", job = false) {
    const o = x;
    if (!o || o.known !== true || typeof o.answer !== "string")
        return null;
    const lines = (v) => (Array.isArray(v) ? [...new Set(v)].filter((c) => typeof c === "string" && Object.hasOwn(cv_1.cv, c)) : []);
    const latin = (s) => s.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)));
    const digits = (s) => latin(s).match(/\d+(?:\.\d+)?/g) ?? [];
    const bad = (s) => /https?:|www\.|[<>]/i.test(s);
    const text = o.answer.trim();
    let cites = lines(o.cites).slice(0, 5);
    let fit;
    if (job) {
        const short = (s) => typeof s === "string" && s.trim().length > 1 && s.length <= 90 && !bad(s) && digits(s).every((n) => digits(question).includes(n));
        const yes = (Array.isArray(o.match) ? o.match : []).map((m) => ({ label: m?.need, cites: lines(m?.cites) })).filter((m) => short(m.label) && m.cites.length > 0).slice(0, 10);
        const no = (Array.isArray(o.gaps) ? o.gaps : []).filter(short).slice(0, 10);
        if (!yes.length && !no.length)
            return null;
        fit = { yes, no, years: yearsLine(question) };
        cites = [...new Set([...cites, ...yes.flatMap((v) => v.cites)])].slice(0, 8);
    }
    if (!text || text.length > 520 || bad(text) || (!cites.length && !fit))
        return null;
    // Every number must be in a quoted line, in the question, or be the months in the role.
    const numbers = new Set([...digits(cites.map((c) => cv_1.cv[c]).join(" ")), ...digits(question), String(monthsInRole())]);
    if (digits(text).some((n) => !numbers.has(n)))
        return null;
    // Every name in mid-sentence must be on the CV or in the question.
    const known = `${Object.values(cv_1.cv).join(" ")} ${question} CV HR AI PA Khaled Seifullaha`.toLowerCase();
    if ((text.match(/(?<=[a-z,] )[A-Z][A-Za-z]+/g) ?? []).some((n) => !known.includes(n.toLowerCase())))
        return null;
    return { text, cites, known: true, ai: true, handover: job || undefined, fit };
}
},
"lib/prayer":(exports,require)=>{"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.prayers = prayers;
exports.hm = hm;
/** Dhaka prayer times. Karachi method, 18° Fajr and Isha, Hanafi Asr, as before. */
const rad = (d) => (d * Math.PI) / 180;
const deg = (r) => (r * 180) / Math.PI;
const sin = (d) => Math.sin(rad(d));
const cos = (d) => Math.cos(rad(d));
const wrap = (a, b) => a - b * Math.floor(a / b);
const LAT = 23.8103, LNG = 90.4125, TZ = 6;
function sun(jd) {
    const D = jd - 2451545;
    const g = wrap(357.529 + 0.98560028 * D, 360), q = wrap(280.459 + 0.98564736 * D, 360);
    const L = wrap(q + 1.915 * sin(g) + 0.02 * sin(2 * g), 360), e = 23.439 - 0.00000036 * D;
    let eqt = q / 15 - wrap(deg(Math.atan2(cos(e) * sin(L), cos(L))) / 15, 24);
    if (eqt > 12)
        eqt -= 24;
    if (eqt < -12)
        eqt += 24;
    return { eqt, decl: deg(Math.asin(sin(e) * sin(L))) };
}
function prayers(y, m, d) {
    const jd = Date.UTC(y, m - 1, d) / 864e5 + 2440587.5 - LNG / 360;
    const mid = (t) => 12 - sun(jd + t).eqt;
    const ang = (a, t, before = false) => {
        const dc = sun(jd + t).decl;
        const T = deg(Math.acos((-sin(a) - sin(dc) * sin(LAT)) / (cos(dc) * cos(LAT)))) / 15;
        return mid(t) + (before ? -T : T);
    };
    const dc = sun(jd + 13 / 24).decl;
    const asr = ang(-deg(Math.atan(1 / (2 + Math.tan(rad(Math.abs(LAT - dc)))))), 13 / 24);
    return [["Fajr", ang(18, 5 / 24, true)], ["Dhuhr", mid(0.5) + 1 / 60], ["Asr", asr], ["Maghrib", ang(0.833, 0.75)], ["Isha", ang(18, 0.75)]]
        .map(([name, h]) => ({ name, at: h + TZ - LNG / 15 }));
}
function hm(h) {
    const t = Math.round(h * 60), H = Math.floor(t / 60) % 24;
    return `${((H + 11) % 12) + 1}:${String(t % 60).padStart(2, "0")} ${H < 12 ? "AM" : "PM"}`;
}
}},C={},req=n=>{const k=n.replace(/^\.\.?\//,m=>m==='./'?'lib/':'');if(!C[k]){C[k]={};M[k](C[k],req)}return C[k]};return {...req("data/cv"),...req("lib/agent"),...req("lib/prayer")}})();
