import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import WaveDivider from "@/components/WaveDivider";
import { site, experience, education, certifications } from "@/data/site";

export const metadata: Metadata = {
  title: "Experience",
  description: `Career timeline of ${site.name}, ${site.role} at Enroute International Limited, Dhaka.`,
};

export default function ExperiencePage() {
  return (
    <>
      {/* ─── Page Header (uses stagger-children — no Reveal inside) ─── */}
      <section className="relative overflow-hidden">
        <div className="hero-orb hero-orb-1" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 lg:pt-20">
          <div className="stagger-children">
            <p className="section-index">03 / Experience</p>
            <h1 className="hero-title mt-5">
              Professional <span className="serif-accent">Journey</span>
            </h1>
            <p className="hero-sub mt-5">
              A focused, growing career in talent acquisition, currently supporting
              end-to-end recruitment operations at Enroute International Limited.
            </p>
          </div>
        </div>
        <WaveDivider />
      </section>

      {/* ─── Career Timeline (uses Reveal on scroll) ─── */}
      <section className="section">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading index="01" title="Professional Experience" />
          <div className="timeline mt-12">
            {experience.map((job, i) => (
              <Reveal
                key={`${job.role}-${i}`}
                delay={i * 100}
                className="timeline-item"
              >
                <span className="timeline-dot" aria-hidden="true" />
                <div className="timeline-card">
                  <p className="timeline-date">{job.date}</p>
                  <h3>{job.role}</h3>
                  <p className="timeline-company">
                    {job.company} · {job.location}
                  </p>
                  <ul>
                    {job.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Education Timeline ─── */}
      <section className="section pt-0">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            index="02"
            title="Education"
            subtitle="A management and human-resource foundation, built one qualification at a time."
          />
          <div className="milestone-rail mt-10" style={{ paddingLeft: "46px" }}>
            <ol className="m-0 list-none p-0">
              {education.map((edu, i) => (
                <li key={`${edu.badge}-${i}`} className="milestone">
                  <Reveal delay={i * 70}>
                    <span className="milestone-node" aria-hidden="true" />
                    <article className="milestone-card corner-frame">
                      <div className="milestone-top">
                        <span className="milestone-index">{edu.badge}</span>
                        <span className="milestone-range">{edu.detail}</span>
                      </div>
                      <h3 className="milestone-title">{edu.degree}</h3>
                      <p className="milestone-org">{edu.school}</p>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ─── Certifications ─── */}
      <section className="section pt-0">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            index="03"
            title="Certifications & Training"
            subtitle="Kept current through structured interviewing, RMG compliance, and AI productivity training."
          />
          <div className="cert-list mt-10">
            {certifications.map((cert, i) => (
              <Reveal key={cert} delay={i * 60} className="cert-item">
                <span className="cert-icon text-accent-light" aria-hidden="true">
                  ✓
                </span>
                <span>{cert}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Multipage Next-Step Navigation ─── */}
      <section className="section pt-0">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="section-index">Continue Exploring</p>
            <div className="route-index-grid mt-6">
              <Link href="/about" className="route-card">
                <span className="route-card-kicker">
                  <span>Profile</span>
                  <span className="route-card-arrow" aria-hidden="true">
                    ↗
                  </span>
                </span>
                <div>
                  <h2 className="route-card-title">Bio &amp; Credentials</h2>
                  <p className="route-card-desc mt-1.5">
                    Background, MBA/BBA education, and HR approach.
                  </p>
                </div>
              </Link>

              <Link href="/#projects" className="route-card">
                <span className="route-card-kicker">
                  <span>Work</span>
                  <span className="route-card-arrow" aria-hidden="true">
                    ↗
                  </span>
                </span>
                <div>
                  <h2 className="route-card-title">Selected Work</h2>
                  <p className="route-card-desc mt-1.5">
                    Recruitment tools and workflow automation projects.
                  </p>
                </div>
              </Link>

              <Link href="/#contact" className="route-card">
                <span className="route-card-kicker">
                  <span>Contact</span>
                  <span className="route-card-arrow" aria-hidden="true">
                    ↗
                  </span>
                </span>
                <div>
                  <h2 className="route-card-title">Get in Touch</h2>
                  <p className="route-card-desc mt-1.5">
                    Direct email, LinkedIn, and GitHub links.
                  </p>
                </div>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
