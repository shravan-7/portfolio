import { site } from "@/content/site";
import { Arrow } from "@/components/Arrow";
import { CopyEmail } from "@/components/CopyEmail";

// The way to get in touch, where a reader finishes a story or a note, so
// nobody has to scroll back up to find it.
export function Closing({ heading, text }: { heading: string; text: string }) {
  return (
    <section className="part closing" aria-labelledby="closing">
      <h2 id="closing">{heading}</h2>
      <div className="part-body">
        <p>{text}</p>
        <p className="offer-actions">
          <a className="write big" href={`mailto:${site.email}`}>
            {site.email} <Arrow />
          </a>
          <CopyEmail />
        </p>
      </div>
    </section>
  );
}
