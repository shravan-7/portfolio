import { site } from "@/content/site";
import { GithubIcon, ICON, LinkedinIcon, Mail } from "@/components/icons";

const short = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");

// Email, GitHub and LinkedIn as icon links. `full` shows the address or
// handle; otherwise just the channel name. Pass `email={false}` where the
// address already appears beside the list.
export function ContactLinks({ full = false, email = true }: { full?: boolean; email?: boolean }) {
  return (
    <ul className="links">
      {email && (
        <li>
          <a href={`mailto:${site.email}`}>
            <Mail {...ICON} />
            {full ? site.email : "Email"}
          </a>
        </li>
      )}
      <li>
        <a href={site.github}>
          <GithubIcon />
          {full ? short(site.github) : "GitHub"}
        </a>
      </li>
      <li>
        <a href={site.linkedin}>
          <LinkedinIcon />
          {full ? short(site.linkedin) : "LinkedIn"}
        </a>
      </li>
    </ul>
  );
}
