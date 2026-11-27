import Link from "next/link";
import "./lab.css";

// Design directions kept for later, beside the live site.
const PROTOTYPES = [
  { id: "manual", label: "Product manual" },
  { id: "board", label: "Whiteboard" },
];

// Moves between the prototype home pages and the live one. Only on /lab
// pages, which are not linked from the site, listed in the sitemap or indexed.
export function LabSwitch({ current }: { current: string }) {
  return (
    <nav className="lab-switch" aria-label="Prototypes">
      <span>Prototype</span>
      {PROTOTYPES.map((p) => (
        <Link key={p.id} href={`/lab/${p.id}`} aria-current={current === p.id ? "page" : undefined}>
          {p.label}
        </Link>
      ))}
      <Link href="/">Live site</Link>
    </nav>
  );
}
