import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import WaveDivider from "@/components/WaveDivider";
import MagneticButton from "@/components/MagneticButton";
import SkillsOrganogram from "@/components/SkillsOrganogram";
import Marquee from "@/components/Marquee";
import Link from "next/link";
import { site, services, projects, skillStrip, stackStrip } from "@/data/site";

export const metadata: Metadata = {
  title: "Skills & Services",
  description: `Core competencies, AI tools, and talent research services from ${site.name}, ${site.role}.`,
};

export default function SkillsServicesPage() {
  const project = projects[0];
  const parts = [
    { k: "The Bottleneck", t: project.bottleneck },
    { k: "The Engineering Choice", t: project.choice },
    { k: "The Deliverable", t: project.deliverable },
    { k: "The Impact", t: project.impact },
  ];

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="hero-orb hero-orb-3" />
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-24">
          <Reveal>
            <p className="section-index">03 / Skills &amp; Services</p>
            <h1 className="hero-title mt-5">
              Skills &amp; <span className="serif-accent">services</span>
            </h1>
            <p className="hero-sub mt-5">
              A 3D organogram of the competencies behind the work — soft, core and hard skills, plus
              the AI-assisted research tools that keep hiring moving.
            </p>
          </Reveal>
        </div>
        <Marquee items={skillStrip} accent speed="slow" />
        <WaveDivider />
      </section>

      {/* ─── Skills organogram ─── */}
      <SkillsOrganogram />

      {/* ─── Featured Work: case study ─── */}
      <section className="section pt-0">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            index="01"
            title="Featured Work"
            subtitle="One shipped product, built to solve a real recruiting problem and used in Khaled's own workflow."
          />
          <Reveal>
            <article className="case-card" aria-label={project.name}>
              <div className="dot-grid" aria-hidden="true" />
              <div className="relative flex flex-wrap items-start justify-between gap-6">
                <div className="max-w-xl">
                  <p className="case-label">
                    {project.index} · Selected Project · Live at /job-poster
                  </p>
                  <h3 className="case-title">{project.name}</h3>
                  <p className="case-tagline">{project.tagline}</p>
                </div>
                <MagneticButton>
                  <Link href={project.href} className="btn btn-primary">
                    {project.cta} →
                  </Link>
                </MagneticButton>
              </div>

              <div className="case-parts">
                {parts.map((part, i) => (
                  <div key={part.k} className="case-part">
                    <p className="case-part-k">
                      {String(i + 1).padStart(2, "0")} · {part.k}
                    </p>
                    <p className="case-part-t">{part.t}</p>
                  </div>
                ))}
              </div>

              <div className="trust-strip marquee" aria-label="Stack and tools">
                <div className="marquee-track">
                  {[...stackStrip, ...stackStrip].map((t, i) => (
                    <span key={`${t}-${i}`} aria-hidden={i >= stackStrip.length}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* ─── Services ─── */}
      <section className="section pt-0">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            index="02"
            title="How I Can Help"
            subtitle="Clean, focused service offerings for hiring teams, delivered end-to-end."
          />
          <div className="services-grid">
            {services.map((service, i) => (
              <Reveal key={service.title} delay={i * 90}>
                <div className="glass-card service-card h-full">
                  <span className="service-icon">{service.icon}</span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120}>
            <div className="offer-callout">
              <p className="offer-callout-label">When to bring me in</p>
              <p className="offer-callout-text">
                High-volume sourcing, executive talent search, or modernizing HR workflows.
              </p>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="mt-14 text-center">
              <MagneticButton>
                <Link href="/contact" className="btn btn-primary">
                  Hire Me for Your Next Role
                </Link>
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
