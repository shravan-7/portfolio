import { ArrowUpRight, ICON } from "@/components/icons";

// An address on another site.
export const isOutside = (href: string) => /^https?:\/\//.test(href);

// A link that leaves the site: it opens in a new tab, says so to assistive
// tech, and carries a small arrow in ink pointing out. lib/markdown.ts writes
// the same link for Markdown.
export function OutLink({
  href,
  className,
  rel = "noopener noreferrer",
  children,
}: {
  href: string;
  className?: string;
  rel?: string;
  children: React.ReactNode;
}) {
  return (
    <a className={className ? `out ${className}` : "out"} href={href} target="_blank" rel={rel}>
      {children}
      <ArrowUpRight className="out-arrow" {...ICON} />
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}
