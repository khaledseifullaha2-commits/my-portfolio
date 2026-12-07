"use client";

import { useRef, type CSSProperties, type MouseEvent } from "react";
import Reveal from "./Reveal";
import { skillsUniverse } from "@/data/site";

const BRANCH_META: Record<string, { icon: string; note: string }> = {
  "Soft Skills": { icon: "◇", note: "How he works with people" },
  "Core Skills": { icon: "◆", note: "The recruitment engine" },
  "Hard Skills": { icon: "▣", note: "Compliance, data & AI" },
};

export default function SkillsOrganogram() {
  const planeRef = useRef<HTMLDivElement>(null);
  const total = skillsUniverse.reduce((n, section) => n + section.items.length, 0);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = planeRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--org-ry", `${(x * 7).toFixed(2)}deg`);
    el.style.setProperty("--org-rx", `${(14 - y * 5).toFixed(2)}deg`);
  };

  const reset = () => {
    const el = planeRef.current;
    if (!el) return;
    el.style.removeProperty("--org-ry");
    el.style.removeProperty("--org-rx");
  };

  return (
    <section className="section skill-org" id="skills" aria-labelledby="skills-title">
      <div className="relative mx-auto max-w-6xl px-5">
        <div className="editorial-head">
          <div>
            <Reveal>
              <p className="live-head">
                <span className="live-dot" aria-hidden="true" />
                Skills Organogram · Live
              </p>
            </Reveal>
            <h2 className="section-title mt-5" id="skills-title">
              The skills behind <span className="serif-accent">the work</span>
            </h2>
            <p className="section-subtitle mt-4">
              One role, three branches: the human side, the recruitment engine, and the technical
              edge. Hover the chart to move through it.
            </p>
          </div>
          <p className="editorial-meta">
            <span className="editorial-meta-num">{String(total).padStart(2, "0")}</span>
            <span className="editorial-meta-line" aria-hidden="true" />
            Skills · 3 branches
          </p>
        </div>

        <div className="org-stage" onMouseMove={onMove} onMouseLeave={reset}>
          <div className="org-plane" ref={planeRef}>
            <div className="org-root">
              <span className="org-root-kicker">Khaled Seifullaha</span>
              <strong className="org-root-title">Talent Acquisition &amp; HR Systems</strong>
              <span className="org-root-meta">Dhaka, Bangladesh · Full-cycle recruitment</span>
            </div>

            <span className="org-trunk" aria-hidden="true" />

            <div className="org-branches">
              {skillsUniverse.map((section, b) => {
                const meta = BRANCH_META[section.label] ?? { icon: "◆", note: "" };
                return (
                  <div className="org-branch" key={section.label} style={{ "--branch": b } as CSSProperties}>
                    <div className="org-branch-card">
                      <span className="org-branch-icon" aria-hidden="true">
                        {meta.icon}
                      </span>
                      <h3 className="org-branch-title">{section.label}</h3>
                      <p className="org-branch-note">{meta.note}</p>
                      <span className="org-branch-count">
                        {String(section.items.length).padStart(2, "0")} skills
                      </span>
                    </div>

                    <ul className="org-leaves">
                      {section.items.map((item, i) => (
                        <li
                          className="org-leaf"
                          key={item}
                          style={{ "--i": i } as CSSProperties}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <p className="org-legend">
          <span aria-hidden="true">✦</span> Soft, core and hard skills — connected to one profile.
        </p>
      </div>
    </section>
  );
}
