import type { Metadata, Viewport } from "next";
import Link from "next/link";
import localFont from "next/font/local";
import { me } from "@/data/cv";
import "./poster.css";

const editorial = localFont({ src: [{ path: "../../fonts/newsreader.woff2", style: "normal" }, { path: "../../fonts/newsreader-italic.woff2", style: "italic" }], weight: "200 800", variable: "--font-editorial", display: "swap" });
const body = localFont({ src: "../../fonts/plus-jakarta-sans.woff2", weight: "200 800", variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(me.url),
  alternates: { canonical: "/job-poster" },
  openGraph: { type: "website", url: "/job-poster", siteName: me.name, images: [{ url: "/share.png", width: 1200, height: 630 }] },
};
export const viewport: Viewport = { colorScheme: "dark", themeColor: "#0e0e0d" };

export default function PosterLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${editorial.variable} ${body.variable}`}>
      <body className="min-h-screen antialiased">
        <header className="mx-auto flex max-w-[1600px] items-center justify-between px-5 pt-6">
          <Link href="/#work" className="py-2 text-sm text-muted hover:text-foreground">Back to {me.name}</Link>
          <Link href="/#ask" className="py-2 text-sm text-muted hover:text-foreground">Ask Khaled PA</Link>
        </header>
        <main className="relative z-10">{children}</main>
      </body>
    </html>
  );
}
