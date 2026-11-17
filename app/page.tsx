import Link from "next/link";
import { LAYERS, site } from "@/content/site";
import { getPosts } from "@/lib/posts";
import { getProjects } from "@/lib/projects";
import { Arrow } from "@/components/Arrow";
import { ICON, Mail, MapPin } from "@/components/icons";
import { CopyEmail } from "@/components/CopyEmail";
import { ProjectList } from "@/components/ProjectList";
import { PostList } from "@/components/PostList";

export default function Home() {
  const projects = getProjects();
  const posts = getPosts().slice(0, 3);

  return (
    <>
      <section className="hero">
        <h1>{site.name}</h1>
        <p className="hero-pitch">
          {site.role}. {site.pitch}
        </p>
        <div className="actions">
          <Link className="button" href="/projects">
            View projects
          </Link>
          <Link className="button ghost" href="/contact">
            Get in touch
          </Link>
        </div>
        <p className="hero-facts">
          <span>
            <MapPin {...ICON} />
            {site.location}
          </span>
          <span className="available">{site.availability}</span>
        </p>
      </section>

      <section className="block">
        <div className="block-head">
          <h2>{projects.length === 1 ? "Featured project" : "Selected projects"}</h2>
          {projects.length > 3 && (
            <Link className="more" href="/projects">
              All projects <Arrow />
            </Link>
          )}
        </div>
        <ProjectList projects={projects.slice(0, 3)} lit />
      </section>

      <section className="block">
        <div className="block-head">
          <h2>Across the stack</h2>
          <Link className="more" href="/about">
            More about me <Arrow />
          </Link>
        </div>
        <dl className="pairs layered wide">
          {LAYERS.map((layer) => (
            <div key={layer.id}>
              <dt>{layer.label}</dt>
              <dd>{site.tools[layer.id].join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      {posts.length > 0 && (
        <section className="block">
          <div className="block-head">
            <h2>Recent writing</h2>
            <Link className="more" href="/blog">
              All posts <Arrow />
            </Link>
          </div>
          <PostList posts={posts} />
        </section>
      )}

      <section className="block close">
        <h2>Hiring for a full-stack role?</h2>
        <p>I would like to hear about it. Email is the fastest way to reach me.</p>
        <div className="actions">
          <a className="button" href={`mailto:${site.email}`}>
            <Mail {...ICON} />
            {site.email}
          </a>
          <CopyEmail />
          <Link className="button ghost" href="/resume">
            Read my résumé
          </Link>
        </div>
      </section>
    </>
  );
}
