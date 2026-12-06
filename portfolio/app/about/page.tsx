import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import WaveDivider from "@/components/WaveDivider";
import FactsPanel from "@/components/FactsPanel";
import { site, about, education, certifications } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: `Full bio, credentials, and education of ${site.name}, ${site.role} in Dhaka, Bangladesh.`,
};

export default function AboutPage() {
  return (
    <>
      {/* ─── 00 · Editorial Bio Header (stagger-children, no Reveal inside) ─── */}
      <section className="relative overflow-hidden">
        <div className="hero-orb hero-orb-2" aria-hidden="true" />
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-14 md:grid-cols-2 lg:pt-20">
          <div className="stagger-children">
            <p className="section-index">02 / Profile</p>
            <h1 className="hero-title mt-5">
              Full bio &amp; <span className="serif-accent">credentials</span>
            </h1>
            {about.paragraphs.map((p, i) => (
              <p key={i} className="mt-5 text-[0.98rem] leading-relaxed text-muted">
                {p}
              </p>
            ))}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/experience" className="btn btn-primary">
                View Career Timeline
              </Link>
              <Link href="/contact" className="btn btn-secondary">
                Let&apos;s Connect
              </Link>
            </div>
          </div>

          {/* Framed Workplace Portrait with Subtle Editorial Caption */}
          <div className="photo-reveal">
            <div className="hero-photo-frame corner-frame group">
              <Image
                src="/khaled-at-work.jpg"
                alt={`${site.name}, ${site.role}`}
                width={880}
                height={660}
                priority
                className="h-full w-full object-cover object-[72%_22%] scale-[1.06] transition-transform duration-700 ease-out group-hover:scale-[1.1]"
              />
              <div className="td-media-vignette" aria-hidden="true" />
              <div className="about-photo-caption">
                <span>{site.role}</span>
                <span className="about-photo-loc">Dhaka, Bangladesh</span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative mx-auto max-w-6xl px-5 pb-16">
          <Reveal>
            <FactsPanel />
          </Reveal>
        </div>

        <WaveDivider />
      </section>

      {/* ─── 01 · Career Highlights ─── */}
      <section className="section">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            index="01"
            title="Career Highlights"
            subtitle="A talent research practice built on market intelligence, full-cycle delivery, and modern tooling."
          />
          <div className="mx-auto mt-10 grid max-w-5xl gap-6 sm:grid-cols-3">
            {about.highlights.map((h, i) => (
              <Reveal key={h.title} delay={i * 90}>
                <div className="glass-card highlight-card corner-frame h-full p-7">
                  <span className="highlight-icon" aria-hidden="true">
                    {h.icon}
                  </span>
                  <h3 className="highlight-title">{h.title}</h3>
                  <p className="highlight-desc">{h.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 02 · Academic Background ─── */}
      <section className="section pt-0">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            index="02"
            title="Academic Background"
            subtitle="A strong foundation in human resource management and business administration."
          />
          <div className="edu-grid mt-10">
            {education.map((edu, i) => (
              <Reveal key={`${edu.badge}-${i}`} delay={i * 80}>
                <div className="edu-card corner-frame h-full">
                  <span className="edu-badge">{edu.badge}</span>
                  <h3>{edu.degree}</h3>
                  <p className="edu-school">{edu.school}</p>
                  <p className="edu-detail">{edu.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 03 · Certifications & Training ─── */}
      <section className="section pt-0">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            index="03"
            title="Certifications & Training"
            subtitle="Committed to staying sharp through professional training and AI-era skills."
          />
          <div className="cert-list mt-10">
            {certifications.map((cert, i) => (
              <Reveal key={cert} delay={i * 70} className="cert-item">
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
              <Link href="/experience" className="route-card">
                <span className="route-card-kicker">
                  <span>Experience</span>
                  <span className="route-card-arrow" aria-hidden="true">
                    ↗
                  </span>
                </span>
                <div>
                  <h2 className="route-card-title">Career Timeline</h2>
                  <p className="route-card-desc mt-1.5">
                    Full-cycle talent acquisition responsibilities and delivery scope.
                  </p>
                </div>
              </Link>

              <Link href="/skills-services" className="route-card">
                <span className="route-card-kicker">
                  <span>Capabilities</span>
                  <span className="route-card-arrow" aria-hidden="true">
                    ↗
                  </span>
                </span>
                <div>
                  <h2 className="route-card-title">Skills &amp; Services</h2>
                  <p className="route-card-desc mt-1.5">
                    Sourcing workflows, screening operations, and HR automation stack.
                  </p>
                </div>
              </Link>

              <Link href="/contact" className="route-card">
                <span className="route-card-kicker">
                  <span>Contact</span>
                  <span className="route-card-arrow" aria-hidden="true">
                    ↗
                  </span>
                </span>
                <div>
                  <h2 className="route-card-title">Start a Conversation</h2>
                  <p className="route-card-desc mt-1.5">
                    Direct email, LinkedIn, GitHub, and downloadable CV.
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
