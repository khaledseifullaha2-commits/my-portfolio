"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

export default function ThreeDCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<NodeListOf<HTMLElement> | null>(null);
  const [dhakaTime, setDhakaTime] = useState<string>("");
  const [copied, setCopied] = useState(false);

  // Hydration-safe live Dhaka clock
  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Dhaka",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());
      setDhakaTime(formatted);
    };

    updateClock();
    const id = setInterval(updateClock, 30_000);
    return () => clearInterval(id);
  }, []);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = cardRef.current;
    if (!card) return;
    if (!itemsRef.current) {
      itemsRef.current = card.querySelectorAll<HTMLElement>("[data-z]");
    }

    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const x = px - 0.5;
    const y = py - 0.5;

    // Update specular glare position
    card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
    card.style.setProperty("--glare-o", "1");

    // Weighted studio tilt (Â±8 deg feels refined, not wobbly)
    card.style.transform = `rotateX(${(y * -8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg)`;

    itemsRef.current.forEach((el) => {
      el.style.transform = `translateZ(${el.getAttribute("data-z")}px)`;
    });
  };

  const onLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--glare-o", "0");
    card.style.transform = "rotateX(0deg) rotateY(0deg)";
    card.querySelectorAll<HTMLElement>("[data-z]").forEach((el) => {
      el.style.transform = "translateZ(0px)";
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <div className="td-scene w-full max-w-[440px] mx-auto">
      <div
        ref={cardRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="td-card corner-frame"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Specular champagne glare overlay */}
        <div className="td-glare" aria-hidden="true" />

        {/* Top editorial bar with live Dhaka time */}
        <div className="td-header" data-z="30">
          <p className="td-eyebrow">{site.name}</p>
          <span className="td-clock" aria-label="Local time in Dhaka, Bangladesh">
            <span className="status-dot" aria-hidden="true" />
            Dhaka {dhakaTime ? `Â· ${dhakaTime}` : "Â· GMT+6"}
          </span>
        </div>

        {/* Natural workplace portrait (swap src to /hero.jpg if you add a dark portrait later) */}
        <div className="td-media" data-z="60">
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <Image
              src="/khaled-at-work.jpg"
              alt={`${site.name} â€” ${site.role}`}
              fill
              sizes="(max-width: 768px) 100vw, 420px"
              className="object-cover object-[72%_22%] scale-[1.08]"
              priority
            />
            <div className="td-media-vignette" aria-hidden="true" />
          </div>
        </div>

        {/* Primary route actions */}
        <div className="td-actions" data-z="26">
          <Link href="/skills-services" className="btn btn-primary flex-1">
            View Services
          </Link>
          <Link href="/contact" className="btn btn-secondary flex-1">
            Get in Touch
          </Link>
        </div>

        {/* Quick 1-click email copy strip */}
        <div className="td-quick-row" data-z="18">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="td-copy-btn"
            aria-live="polite"
          >
            <span className="truncate">{site.email}</span>
            <span className={`td-copy-pill ${copied ? "is-copied" : ""}`}>
              {copied ? "Copied âœ“" : "Copy"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
