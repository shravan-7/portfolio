import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";

// No canonical address: a missing page should not claim one.
export const metadata: Metadata = { title: "Page not found", alternates: { canonical: null } };

export default function NotFound() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Nothing written on this page</h1>
        <p className="lede">
          That address doesn&apos;t match anything here. It may have a typo in it, or the page may have moved.
        </p>
      </header>
      <ul className="plain-list lost">
        <li>
          <Link href="/">The home page</Link>
        </li>
        <li>
          <Link href="/work">Work</Link>, everything I&apos;ve built
        </li>
        <li>
          <Link href="/notes">Notes</Link>, on how things actually work
        </li>
      </ul>
      <p className="lost-write">
        <Link className="more" href="/about#work-with-me">
          Or write to me <Arrow />
        </Link>
      </p>
    </div>
  );
}
