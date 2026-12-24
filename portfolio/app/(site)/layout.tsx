import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { cv, me } from "@/data/cv";
import "./site.css";

const anek = localFont({ src: "../../fonts/anek-latin.woff2", weight: "100 800", declarations: [{ prop: "font-stretch", value: "75% 125%" }], variable: "--anek", display: "swap" });

const title = `${me.name}, ${me.role}`;
const description = "A talent specialist in Dhaka who also builds AI tools for recruiters. Ask his CV a question and it shows you the line it answers from.";

export const metadata: Metadata = {
  metadataBase: new URL(me.url),
  title: { default: title, template: `%s | ${me.name}` },
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: me.name, title, description, images: [{ url: "/share.png", width: 1200, height: 630, alt: "Khaled Seifullaha: I read CVs for a living. This one answers back." }] },
  twitter: { card: "summary_large_image", title, description, images: ["/share.png"] },
};
export const viewport: Viewport = { colorScheme: "light", themeColor: "#c3c6d5" };

const person = {
  "@context": "https://schema.org", "@type": "Person", name: me.name, jobTitle: me.role, url: me.url, email: `mailto:${me.email}`,
  worksFor: { "@type": "Organization", name: "Enroute International Limited" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Jagannath University" },
  address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
  sameAs: [me.linkedin, me.github], description: cv.sum,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={anek.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        {children}
      </body>
    </html>
  );
}
