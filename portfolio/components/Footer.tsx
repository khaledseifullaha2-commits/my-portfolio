import Link from "next/link";
import FooterYear from "./FooterYear";
import SmartLink from "./SmartLink";
import { site, nav, cvPath } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <p className="text-lg font-semibold tracking-tight text-foreground">
            Khaled<span className="text-accent">.</span>
          </p>
          <nav
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
            aria-label="Footer"
          >
            {nav.map((item) => (
              <SmartLink key={item.href} href={item.href} className="footer-link">
                {item.label}
              </SmartLink>
            ))}
            <a href={cvPath} className="footer-link">
              Download CV
            </a>
          </nav>
          <div className="flex items-center justify-center gap-5">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              GitHub
            </a>
            <Link href="/contact" className="footer-link">
              Let&apos;s Talk
            </Link>
          </div>
        </div>

        <div className="footer-meta">
          <p className="text-center font-mono text-xs text-muted md:text-right">
            © <FooterYear /> {site.name} · {site.role}
          </p>
        </div>
      </div>
    </footer>
  );
}
