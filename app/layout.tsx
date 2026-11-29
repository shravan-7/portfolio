import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Fragment_Mono, Piazzolla, Schibsted_Grotesk } from "next/font/google";
import { site } from "@/content/site";
import { TAB_ICONS } from "@/lib/tab-icon";
import { Nav } from "@/components/Nav";
import { InkIn } from "@/components/InkIn";
import { JsonLd } from "@/components/JsonLd";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import { GithubIcon, ICON, LinkedinIcon, Mail, Rss } from "@/components/icons";
import "./globals.css";

// Page headings and margin notes.
const serif = Piazzolla({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-serif",
});
// Everything else.
const sans = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-sans" });
// Code. Only stories and notes have any, so it isn't preloaded on every page.
const mono = Fragment_Mono({ subsets: ["latin"], weight: "400", variable: "--font-mono", preload: false });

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

// Runs before the first paint, so the theme never flashes, and puts in the
// tab's icon for the theme on screen (components/ThemeSwitch.tsx keeps it in
// step after that). It also marks the first move to another page of the
// site, so pages fade in when you move between them but the first page shows
// at once, and opens folded sections (the résumé) before printing, so a
// printed page carries all of it.
const BEFORE_PAINT = `(function(){var r=document.documentElement;r.dataset.js="";try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")r.dataset.theme=t}catch(e){}var i=document.createElement("link");i.rel="icon";i.type="image/svg+xml";i.dataset.tabIcon="";i.href=${JSON.stringify(TAB_ICONS)}[r.dataset.theme||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")];document.head.appendChild(i);function m(){r.dataset.navigated=""}addEventListener("click",function(e){if(e.target.closest&&e.target.closest("a[href^='/']"))m()},true);addEventListener("popstate",m);addEventListener("beforeprint",function(){document.querySelectorAll("details").forEach(function(d){d.open=true})})})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const year = new Date().getFullYear();
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} ${mono.variable}`}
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
          <p className="foot-sign">
            {site.name} · {year}
          </p>
          <ul className="foot-links">
            <li>
              <a href={`mailto:${site.email}`}>
                <Mail {...ICON} />
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.github}>
                <GithubIcon />
                GitHub
              </a>
            </li>
            <li>
              <a href={site.linkedin}>
                <LinkedinIcon />
                LinkedIn
              </a>
            </li>
            <li>
              <a href="/feed.xml">
                <Rss {...ICON} />
                Notes feed
              </a>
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
            sameAs: [site.github, site.linkedin],
          }}
        />
      </body>
    </html>
  );
}
