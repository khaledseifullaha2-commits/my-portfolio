import type { Metadata, Viewport } from "next";
import { Newsreader, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import AiAssistant from "@/components/AiAssistant";
import { site } from "@/data/site";

const fontEditorial = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

const fontBody = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const fontCode = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-code",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://khaledseifullaha.vercel.app"),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Khaled Seifullaha",
    "Talent Specialist",
    "Executive Talent Specialist",
    "Talent Acquisition",
    "Recruitment Operations",
    "HR",
    "Dhaka",
    "Bangladesh",
    "Candidate Sourcing",
    "HR Automation",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description: site.description,
    images: [
      {
        url: "/hero.jpg",
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.description,
    images: ["/hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0e0e0d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fontEditorial.variable} ${fontBody.variable} ${fontCode.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: site.name,
              jobTitle: site.role,
              email: `mailto:${site.email}`,
              telephone: site.phone,
              url: "https://khaledseifullaha.vercel.app",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Dhaka",
                addressCountry: "BD",
              },
              sameAs: [site.github, site.linkedin],
              knowsAbout: [
                "Talent Acquisition",
                "Recruitment Operations",
                "Human Resource Management",
                "AI Productivity Tools",
                "Candidate Sourcing",
              ],
            }),
          }}
        />
        <ScrollProgress />
        <CustomCursor />
        <header className="site-header">
          <Navbar />
        </header>
        <main className="relative z-10 flex-1 pt-16">{children}</main>
        <Footer />
        <AiAssistant />
      </body>
    </html>
  );
}
