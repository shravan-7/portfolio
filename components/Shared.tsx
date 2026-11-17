import { ViewTransition } from "react";

// A title that carries across a page change: in a row, in a Next link, and
// as the heading of its own page. The browser morphs it from one place to the
// other; browsers without view transitions just change page. Only the title
// of the link that was followed morphs: links pass the same name as their
// transition type, so other titles that happen to be on both pages stay put.
export function Shared({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <ViewTransition name={name} share={{ [name]: "morph", default: "none" }} default="none">
      <span className="shared">{children}</span>
    </ViewTransition>
  );
}
