import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Funnel_Display, Funnel_Sans, Martian_Mono } from "next/font/google";
import { site } from "@/content/site";
import { Nav } from "@/components/Nav";
import { LitStack } from "@/components/LitStack";
import { JsonLd } from "@/components/JsonLd";
import { ContactLinks } from "@/components/ContactLinks";
import "./globals.css";

const display = Funnel_Display({ subsets: ["latin"], variable: "--font-display" });
const sans = Funnel_Sans({ subsets: ["latin"], variable: "--font-sans" });
const mono = Martian_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  openGraph: { type: "website", siteName: site.name },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "./", types: { "application/rss+xml": "/feed.xml" } },
  title: { default: `${site.name}, ${site.role.toLowerCase()}`, template: `%s | ${site.name}` },
  description: `${site.name} is a ${site.role.toLowerCase()}. ${site.pitch}`,
};

export const viewport: Viewport = { themeColor: "#0a0b0a", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
      // The script below marks <html> before React loads.
      suppressHydrationWarning
    >
      <head>
        {/* Marks that scripts run, before the first paint, so the phone
            header can fold its links into a menu without a jump. */}
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.dataset.js=""' }} />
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
          <ContactLinks />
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
