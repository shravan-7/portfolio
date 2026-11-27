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
        <p className="lede">That address doesn&apos;t match anything here. It may have moved when the site was rewritten.</p>
        <p className="lede">
          <Link className="more" href="/">
            Go to the home page <Arrow />
          </Link>
        </p>
      </header>
    </div>
  );
}
