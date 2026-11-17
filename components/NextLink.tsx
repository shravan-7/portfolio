import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { Shared } from "@/components/Shared";

// The closing link to the next project or post. The arrow stays on the same
// line as the last word of the title, which morphs into the next page's heading.
export function NextLink({ href, title, name }: { href: string; title: string; name: string }) {
  const words = title.split(" ");
  const last = words.pop();
  return (
    <Link className="next" href={href} transitionTypes={[name]}>
      <span>Next:</span>
      <Shared name={name}>
        {words.join(" ")}{" "}
        <span className="next-end">
          {last}
          <Arrow />
        </span>
      </Shared>
    </Link>
  );
}
