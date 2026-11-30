import type { Metadata } from "next";
import Link from "next/link";
import { shaped } from "@/content/shaped";
import { Arrow } from "@/components/Arrow";
import { isOutside, OutLink } from "@/components/OutLink";

export const metadata: Metadata = {
  title: "What shaped how I build",
  description: "Books, papers, talks and bugs that changed how Shravan Kumar builds software, with a line on why.",
};

export default function ShapedPage() {
  return (
    <div className="page">
      <header className="page-head">
        <p className="back">
          <Link href="/about">
            <Arrow back />
            About
          </Link>
        </p>
        <h1>What shaped how I build</h1>
        <p className="lede">Books, papers, talks and bugs that changed how I work, with a line on why each one mattered.</p>
      </header>
      <ol className="til-list">
        {shaped.map((item) => (
          <li key={item.title}>
            <p className="shaped-kind">
              {item.kind}
              {item.by && ` · ${item.by}`}
            </p>
            <h2 className="shaped-title">{item.title}</h2>
            <p>{item.why}</p>
            {item.href &&
              (isOutside(item.href) ? (
                <OutLink className="til-link" href={item.href}>
                  Read it
                </OutLink>
              ) : (
                <Link className="til-link" href={item.href}>
                  {item.href.startsWith("/notes/") ? "Read the note" : "Read it"} <Arrow />
                </Link>
              ))}
          </li>
        ))}
      </ol>
    </div>
  );
}
