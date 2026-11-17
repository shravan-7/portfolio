import type { Metadata } from "next";
import Link from "next/link";

// No canonical address: a missing page should not claim one.
export const metadata: Metadata = { title: "Page not found", alternates: { canonical: null } };

export default function NotFound() {
  return (
    <section className="page">
      <h1>Page not found</h1>
      <p className="lede">That address does not match anything on this site.</p>
      <div className="actions">
        <Link className="button" href="/">
          Go to the home page
        </Link>
      </div>
    </section>
  );
}
