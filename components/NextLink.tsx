import Link from "next/link";
import { Arrow } from "@/components/Arrow";

// The closing link to the next project or post. The arrow stays on the same
// line as the last word of the title.
export function NextLink({ href, title }: { href: string; title: string }) {
  const words = title.split(" ");
  const last = words.pop();
  return (
    <Link className="next" href={href}>
      <span>Next:</span>
      <span>
        {words.join(" ")}{" "}
        <span className="next-end">
          {last}
          <Arrow />
        </span>
      </span>
    </Link>
  );
}
