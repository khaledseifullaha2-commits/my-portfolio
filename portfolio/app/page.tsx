import type { Metadata } from "next";
import Link from "next/link";
import ThreeDCard from "@/components/ThreeDCard";
import Reveal from "@/components/Reveal";
import WaveDivider from "@/components/WaveDivider";
import MagneticButton from "@/components/MagneticButton";
import RoleTypewriter from "@/components/RoleTypewriter";
import Milestones from "@/components/Milestones";
import SkillsOrganogram from "@/components/SkillsOrganogram";
import PrayerClock from "@/components/PrayerClock";
import ProjectCover from "@/components/ProjectCover";
import StatStrip from "@/components/StatStrip";
import Marquee from "@/components/Marquee";
import Tilt from "@/components/Tilt";
import { site, experience, projects, contactLinks, cvPath, principles } from "@/data/site";

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description: site.description,
};

const CV_PATH = cvPath;

const portfolioRoutes = [
  {
    index: "01",
    title: "Selected Work",
    desc: "Recruitment tools, screening workflows, and automation built for real hiring bottlenecks.",
    href: "#projects",
  },
  {
    index: "02",
    title: "Profile & Credentials",
    desc: "Background, HR philosophy, MBA/BBA education, and professional certifications.",
    href: "/about",
  },
  {
    index: "03",
    title: "Career Timeline",
    desc: "End-to-end talent acquisition scope, sourcing operations, and stakeholder delivery.",
    href: "/experience",
  },
  {
    index: "04",
    title: "Direct Contact",
    desc: "Reach out for recruitment mandates, HR workflow projects, or advisory chats.",
    href: "#contact",
  },
];

function StarDivider() {
  return (
    <div className="mx-auto max-w-6xl px-5">
      <div className="star-divider" aria-hidden="true">
        <span>✳</span>
      </div>
    </div>
  );
}

export default function HomePage() {
  const role = experience[0];
  const featured = projects[0];

  return (
    <>
      {/* ─── 00 · Masthead ─── */}
      <section className="relative overflow-hidden" aria-label="Introduction">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
        <div className="dot-grid" aria-hidden="true" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-14 pt-14 lg:grid-cols-[1.08fr_0.92fr] lg:pt-20">
          {/* .stagger-children cascades every direct child smoothly on mount */}
          <div className="relative stagger-children">
            <p className="masthead-eyebrow">Talent Acquisition &amp; HR Systems · Dhaka</p>

            <h1 className="hero-title mt-6">
              <span className="hero-name gradient-text">{site.name}</span>
              <br />
              Executive talent, <span className="serif-accent">sourced</span> with
              clarity.
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <p className="hero-badge">
                <span className="status-dot" aria-hidden="true" />
                Talent Specialist at Enroute International Limited
              </p>
              <p className="hero-role">
                <RoleTypewriter />
              </p>
            </div>

            <p className="hero-sub mt-6">{site.heroSub}</p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <Link href="#projects" className="btn btn-primary">
                  Explore Selected Work
                </Link>
              </MagneticButton>
              <MagneticButton>
                <a
                  href={CV_PATH}
                  download
                  className="btn btn-secondary"
                  aria-label="Download Khaled Seifullaha's CV as PDF"
                >
                  Download CV
                </a>
              </MagneticButton>
            </div>

            <StatStrip />
          </div>

          <Reveal delay={160}>
            <ThreeDCard />
          </Reveal>
        </div>

        <Marquee
          items={[
            "Executive search",
            "Candidate sourcing",
            "Structured interviews",
            "Talent research",
            "HR automation",
            "AI tooling",
          ]}
        />

        {/* ─── Multipage Executive Directory Strip ─── */}
        <div className="relative mx-auto max-w-6xl px-5 py-16">
          <div className="route-index-grid stagger-children">
            {portfolioRoutes.map((item) => (
              <Tilt key={item.title} max={9} radius={16}>
                <Link href={item.href} className="route-card">
                  <span className="route-card-kicker">
                    <span>{item.index}</span>
                    <span className="route-card-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </span>
                  <div>
                    <h2 className="route-card-title">{item.title}</h2>
                    <p className="route-card-desc mt-1.5">{item.desc}</p>
                  </div>
                </Link>
              </Tilt>
            ))}
          </div>
        </div>

        <WaveDivider />
      </section>

      {/* ─── 01 · Selected Work ─── */}
      <section className="section" id="projects">
        <div className="grid-lines" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="editorial-head">
              <div>
                <p className="section-index">01 / Selected Work</p>
                <h2 className="section-title mt-5">
                  Tools that give recruiters{" "}
                  <span className="serif-accent">their hours back</span>
                </h2>
                <p className="section-subtitle mt-4">
                  Recruitment workflows, AI assistants, and internal web tools built to
                  remove manual busywork from hiring.
                </p>
              </div>
              <p className="editorial-meta">
                <span className="editorial-meta-num">
                  {String(projects.length).padStart(2, "0")}
                </span>
                <span className="editorial-meta-line" aria-hidden="true" />
                Projects
              </p>
            </div>
          </Reveal>

          <div className="project-grid mt-12">
            {projects.map((p, i) => (
              <Reveal key={p.name} delay={i * 90}>
                <Tilt radius={18} max={6}>
                  <article className="project-card corner-frame">
                    <ProjectCover
                      variant={p.cover}
                      index={p.index}
                      label={p.role ?? "Project"}
                    />
                    <div className="project-body">
                      <div className="project-meta">
                        <span className="project-index">{p.index}</span>
                        <span className="project-year">{p.year}</span>
                      </div>
                      <h3 className="project-name">{p.name}</h3>
                      <p className="project-tagline">{p.tagline}</p>
                      {p.stack?.length ? (
                        <div className="stack-chips">
                          {p.stack.map((t) => (
                            <span key={t} className="stack-chip">
                              {t}
                            </span>
                          ))}
                        </div>
                      ) : null}
                      <div className="project-links">
                        {p.external ? (
                          <a
                            href={p.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link"
                          >
                            {p.cta} ↗
                          </a>
                        ) : (
                          <Link href={p.href} className="project-link">
                            {p.cta} →
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Featured Case (Liam-style highlighted project) ─── */}
      <section className="section pt-0" id="featured">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <Tilt radius={22} max={4}>
              <article className="featured-case corner-frame">
              <div className="featured-case-copy">
                <p className="section-index">Highlighted project</p>
                <h2 className="featured-case-title">{featured.name}</h2>
                <p className="featured-case-tagline">{featured.tagline}</p>

                <div className="featured-spec">
                  <div>
                    <span>Role</span>
                    <b>{featured.role}</b>
                  </div>
                  <div>
                    <span>Stack</span>
                    <b>{featured.stack?.join(" · ")}</b>
                  </div>
                  <div>
                    <span>Year</span>
                    <b>{featured.year}</b>
                  </div>
                </div>

                <ul className="featured-list">
                  {featured.highlights?.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-3">
                  <MagneticButton>
                    <Link href={featured.href} className="btn btn-primary">
                      Open the live tool →
                    </Link>
                  </MagneticButton>
                  <a href="#projects" className="btn btn-secondary">
                    All selected work
                  </a>
                </div>
              </div>

              <div className="featured-case-art">
                <ProjectCover variant="poster" index="01" label="Live" />
              </div>
              </article>
            </Tilt>
          </Reveal>
        </div>
      </section>

      {/* ─── 02 · Approach ─── */}
      <section className="section pt-0" id="approach">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="editorial-head">
              <div>
                <p className="section-index">02 / Approach</p>
                <h2 className="section-title mt-5">
                  How I <span className="serif-accent">work</span>
                </h2>
              </div>
            </div>
          </Reveal>
          <div className="principle-grid mt-10">
            {principles.map((p, i) => (
              <Reveal key={p.index} delay={i * 80}>
                <Tilt radius={18} max={8}>
                  <article className="principle-card corner-frame">
                    <span className="principle-index">{p.index}</span>
                    <h3 className="principle-title">{p.title}</h3>
                    <p className="principle-text">{p.text}</p>
                  </article>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <StarDivider />

      {/* ─── 03 · Chronology ─── */}
      <Milestones />

      <StarDivider />

      {/* ─── 04 · Experience ─── */}
      <section className="section" id="experience">
        <div className="hero-orb hero-orb-2" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="section-index">04 / Experience</p>
            <h2 className="section-title mt-5">
              End-to-end recruitment,{" "}
              <span className="serif-accent">done carefully</span>
            </h2>
            <p className="section-subtitle mt-4">
              Managing the full candidate lifecycle at {role.company}, from initial
              sourcing and structured screening to offer coordination.
            </p>
          </Reveal>
          <div className="timeline mt-12">
            <Reveal>
              <div className="timeline-item">
                <span className="timeline-dot" aria-hidden="true" />
                <div className="timeline-card">
                  <p className="timeline-date">{role.date}</p>
                  <h3>{role.role}</h3>
                  <p className="timeline-company">
                    {role.company} · {role.location}
                  </p>
                  <ul>
                    {role.responsibilities.slice(0, 4).map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href="/experience"
                      className="nav-link inline-flex items-center gap-2 text-accent-light hover:text-foreground"
                    >
                      Full career timeline →
                    </Link>
                    <Link
                      href="/about"
                      className="nav-link inline-flex items-center gap-2 text-muted hover:text-foreground"
                    >
                      Bio &amp; credentials →
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <StarDivider />

      {/* ─── 05 · Capabilities & Stack ─── */}
      <SkillsOrganogram />

      <StarDivider />

      {/* ─── 05 · Dhaka Prayer Clock ─── */}
      <PrayerClock />

      <StarDivider />

      {/* ─── 06 · Contact ─── */}
      <section className="section" id="contact">
        <div className="hero-orb hero-orb-1" aria-hidden="true" />
        <div className="grid-lines" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="section-index">06 / Contact</p>
            <h2 className="section-title mt-5">
              Building your next team?{" "}
              <span className="serif-accent">Let&apos;s talk.</span>
            </h2>
            <div className="mt-8">
              <a href={`mailto:${site.email}`} className="contact-hero-link">
                {site.email}
              </a>
            </div>
          </Reveal>
          <div className="contact-links mt-10">
            {contactLinks.map((link, i) => (
              <Reveal key={link.label} delay={i * 60}>
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link"
                  >
                    <span className="contact-icon" aria-hidden="true">
                      {link.icon}
                    </span>
                    {link.label}
                  </a>
                ) : (
                  <a href={link.href} className="contact-link">
                    <span className="contact-icon" aria-hidden="true">
                      {link.icon}
                    </span>
                    {link.label}
                  </a>
                )}
              </Reveal>
            ))}
            <Reveal delay={contactLinks.length * 60}>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                <span className="contact-icon" aria-hidden="true">
                  ⌨️
                </span>
                {site.githubHandle}
              </a>
            </Reveal>
          </div>
          <Reveal>
            <div className="offer-callout corner-frame mt-12">
              <p className="offer-callout-label">When to bring me in</p>
              <p className="offer-callout-text">
                High-volume sourcing, executive talent search, or modernizing HR workflows
                with practical AI-assisted tooling.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
