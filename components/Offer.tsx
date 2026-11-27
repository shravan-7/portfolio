import { site } from "@/content/site";
import { Arrow } from "@/components/Arrow";
import { CopyEmail } from "@/components/CopyEmail";

// What I take on alongside my job, and how to start. On the home page and on
// About.
export function Offer({
  id,
  heading,
  intro = "I take on a few projects alongside my job:",
}: {
  id: string;
  heading: string;
  intro?: string;
}) {
  return (
    <section className="section offer" id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="section-title">
        {heading}
      </h2>
      <div className="offer-body">
        <p>{intro}</p>
        <ul className="plain-list">
          {site.offer.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong> {item.text}
            </li>
          ))}
        </ul>
        <p>{site.offerClose}</p>
        <p className="offer-actions">
          <a className="email" href={`mailto:${site.email}`}>
            {site.email} <Arrow />
          </a>
          <CopyEmail />
        </p>
      </div>
    </section>
  );
}
