import type { Metadata } from "next";
import { site } from "@/content/site";
import { ContactLinks } from "@/components/ContactLinks";
import { CopyEmail } from "@/components/CopyEmail";
import { ICON, Mail, MapPin } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact",
  description: `How to reach ${site.name}.`,
};

export default function Contact() {
  return (
    <section className="page">
      <h1>Get in touch</h1>
      <p className="lede">{site.availability}. Email is the fastest way to reach me.</p>
      <div className="actions">
        <a className="button" href={`mailto:${site.email}`}>
          <Mail {...ICON} />
          {site.email}
        </a>
        <CopyEmail />
      </div>
      <div className="contact-more">
        <ContactLinks full email={false} />
        <p className="side-fact">
          <MapPin {...ICON} />
          {site.location}
        </p>
      </div>
    </section>
  );
}
