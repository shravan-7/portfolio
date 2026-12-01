import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Fragment_Mono, Piazzolla, Schibsted_Grotesk } from "next/font/google";
import { site } from "@/content/site";
import { BEFORE_PAINT } from "@/lib/before-paint";
import { Nav } from "@/components/Nav";
import { InkIn } from "@/components/InkIn";
import { JsonLd } from "@/components/JsonLd";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import { OutLink } from "@/components/OutLink";
import "./globals.css";

// The name and page headings.
const serif = Piazzolla({ subsets: ["latin"], axes: ["opsz"], variable: "--font-serif" });
// Its italic, for margin notes, the line on About and notes inside drawings.
// Only some pages have any, so it isn't preloaded on every page.
const serifItalic = Piazzolla({
  subsets: ["latin"],
  style: "italic",
  axes: ["opsz"],
  variable: "--font-serif-italic",
  preload: false,
});
// Everything else.
const sans = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-sans" });
// Code, and the links that stand on their own (the pages in the header among
// them), so it's on every page.
const mono = Fragment_Mono({ subsets: ["latin"], weight: "400", variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  openGraph: { type: "website", siteName: site.name },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "./", types: { "application/rss+xml": "/feed.xml" } },
  title: { default: `${site.name}, ${site.role.toLowerCase()}`, template: `%s | ${site.name}` },
  description: `${site.name} is a ${site.role.toLowerCase()} in ${site.place}. ${site.headline}`,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f5" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0e0e" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${serifItalic.variable} ${sans.variable} ${mono.variable}`}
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
          {/* The name, and the GitHub handle that swaps in when it is pointed
              at. Assistive tech hears only the name. */}
          <Link className="top-name" href="/">
            <span className="name-swap">
              <span className="name-swap-main">{site.name}</span>
              <span className="name-swap-alt" aria-hidden="true">
                @{new URL(site.github).pathname.split("/")[1]}
              </span>
            </span>
          </Link>
          <Nav />
        </header>

        <main id="main">{children}</main>

        <footer className="foot">
          <ul className="foot-links" aria-label="Social profiles">
            <li>
              <OutLink href={site.github} rel="me noopener noreferrer">
                GitHub
              </OutLink>
            </li>
            <li>
              <OutLink href={site.linkedin} rel="me noopener noreferrer">
                LinkedIn
              </OutLink>
            </li>
            <li>
              <OutLink href={site.x} rel="me noopener noreferrer">
                X
              </OutLink>
            </li>
          </ul>
          <ThemeSwitch />
        </footer>
        <InkIn />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Person",
            name: site.name,
            alternateName: site.fullName,
            jobTitle: site.role,
            description: site.headline,
            url: site.url,
            email: `mailto:${site.email}`,
            address: { "@type": "PostalAddress", addressLocality: "Udupi", addressCountry: "IN" },
            sameAs: [site.github, site.linkedin, site.x],
          }}
        />
      </body>
    </html>
  );
}
