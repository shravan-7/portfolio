import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { Closing } from "@/components/Closing";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Uses",
  description: "The machine, editor and tools Shravan Kumar builds with every day.",
};

// What I build with. Change it when the setup changes; it's read off the
// machine, so keep it to what's really in use.
const uses: { area: string; items: { title: string; text: string }[] }[] = [
  {
    area: "Machine",
    items: [
      { title: "ASUS Vivobook 14", text: ", with an Intel Core i5-12500H, 16 GB of memory and Iris Xe graphics." },
      {
        title: "Arch Linux",
        text: "with GNOME on Wayland. Tiling Shell tiles the windows, and GSConnect links my phone.",
      },
    ],
  },
  {
    area: "Editing",
    items: [
      { title: "Zed", text: ", my main editor, with Vim keys and JetBrains Mono." },
      { title: "VS Code and Neovim", text: "alongside it." },
    ],
  },
  {
    area: "Terminal",
    items: [
      { title: "Ghostty", text: ", in Catppuccin Mocha with JetBrains Mono." },
      { title: "zsh", text: "with Starship, zoxide and fzf; eza and bat in place of ls and cat; tmux for sessions." },
      { title: "lazygit, yazi, btop", text: "for git, files and the machine; gh and gh-dash for GitHub." },
      { title: "Claude Code", text: "in the terminal, with a custom status line." },
    ],
  },
  {
    area: "Building",
    items: [
      { title: "Go, TypeScript, Java and Python", text: ", with pnpm, Maven and uv." },
      { title: "Docker and the AWS CLI", text: ", DBeaver for databases, Postman for APIs." },
    ],
  },
  {
    area: "Writing things down",
    items: [{ title: "Obsidian", text: "for notes." }],
  },
];

const slug = (area: string) => `uses-${area.toLowerCase().replace(/\W+/g, "-")}`;

export default function UsesPage() {
  return (
    <div className="page">
      <header className="page-head">
        <p className="back">
          <Link href="/about">
            <Arrow back />
            About
          </Link>
        </p>
        <h1>Uses</h1>
        <p className="lede">The machine, the editor and the tools I build with every day.</p>
      </header>
      {uses.map((group) => (
        <section key={group.area} className="section" aria-labelledby={slug(group.area)}>
          <h2 id={slug(group.area)} className="section-title">
            {group.area}
          </h2>
          <ul className="plain-list">
            {group.items.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                {item.text.startsWith(",") ? "" : " "}
                {item.text}
              </li>
            ))}
          </ul>
        </section>
      ))}
      {/* The way to write, as at the end of Work and every story. */}
      <Closing heading="Have something to build?" text={site.offerClose} />
    </div>
  );
}
