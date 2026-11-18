import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Funnel_Display, Funnel_Sans, Martian_Mono } from "next/font/google";
import { site } from "@/content/site";
import { Nav } from "@/components/Nav";
import { LitStack } from "@/components/LitStack";
import { JsonLd } from "@/components/JsonLd";
import { ContactLinks } from "@/components/ContactLinks";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import "./globals.css";

const display = Funnel_Display({ subsets: ["latin"], variable: "--font-display" });
const sans = Funnel_Sans({ subsets: ["latin"], variable: "--font-sans" });
// Only code uses this face, so pages without code never download it.
const mono = Martian_Mono({ subsets: ["latin"], variable: "--font-mono", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  openGraph: { type: "website", siteName: site.name },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "./", types: { "application/rss+xml": "/feed.xml" } },
  title: { default: `${site.name}, ${site.role.toLowerCase()}`, template: `%s | ${site.name}` },
  description: `${site.name} is a ${site.role.toLowerCase()}. ${site.pitch}`,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f6f2" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0b0a" },
  ],
  colorScheme: "light dark",
};

// Runs before the first paint, so neither the theme nor the phone header jumps.
const BEFORE_PAINT = `(function(){var r=document.documentElement;r.dataset.js="";try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")r.dataset.theme=t}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
      // The script below marks <html> before React loads.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: BEFORE_PAINT }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="top" style={{ viewTransitionName: "site-header" }}>
          <Link className="top-name" href="/">
            {site.name}
          </Link>
          <Nav />
        </header>

        <main id="main">{children}</main>

        <footer className="foot">
          <span>
            {site.name}, {site.role.toLowerCase()}
          </span>
          <div className="foot-end">
            <ContactLinks />
            <ThemeSwitch />
          </div>
        </footer>
        <LitStack />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Person",
            name: site.name,
            jobTitle: site.role,
            description: site.pitch,
            url: site.url,
            email: `mailto:${site.email}`,
            sameAs: [site.github, site.linkedin],
          }}
        />
      </body>
    </html>
  );
}
