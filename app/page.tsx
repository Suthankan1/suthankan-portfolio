import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { allPosts } from "contentlayer/generated";
import { CvDownloadButton } from "../components/shared/CvDownloadButton";
import { formatPostDate } from "../lib/blog";
import { projects } from "../lib/data/projects";

export const metadata: Metadata = {
  title: { absolute: "Suthankan — Software Projects and Technical Writing" },
  description: "Selected software projects, engineering case studies, and technical writing by Suthankan.",
  alternates: { canonical: "/" },
};

const featuredWork = [
  {
    slug: "planora",
    headline: "From backlog to sprint review",
    caption: "Planora brings backlog grooming, sprint planning, and delivery tracking into the same workspace.",
  },
  {
    slug: "mindtrack",
    headline: "Connecting mobile logs and web analytics",
    caption: "MindTrack pairs quick mood logging on mobile with longer-term trends on the web.",
  },
];

export default function Home() {
  const posts = allPosts.filter((post) => post.published)
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date)).slice(0, 3);

  return (
    <main className="paper-width portfolio-home">
      <section className="home-cover" aria-labelledby="cover-title">
        <p className="paper-label">Software engineering · Sri Lanka</p>
        <h1 id="cover-title">Suthankan<span aria-hidden="true">.</span></h1>
        <div className="cover-intro">
          <p>I build full-stack software and write about the decisions that go into it.</p>
          <div className="paper-actions">
            <a className="paper-button" href="#selected-work">View selected work <span aria-hidden="true">↓</span></a>
            <CvDownloadButton variant="ghost" size="md" />
          </div>
        </div>
      </section>

      <section className="home-section" id="selected-work" aria-labelledby="work-title">
        <div className="section-heading">
          <h2 id="work-title">Selected work</h2>
          <Link className="paper-link" href="/projects">All projects <span aria-hidden="true">↗</span></Link>
        </div>
        {featuredWork.map(({ slug, headline, caption }, index) => {
          const project = projects.find((entry) => entry.slug === slug);
          if (!project) return null;
          return (
            <article key={slug} className={index === 0 ? "work-feature" : "work-feature work-feature-compact"}>
              <figure>
                <div className="work-image">
                  <Image src={project.thumbnail} alt={`${project.title} product preview`} fill
                    sizes={index === 0 ? "(min-width: 1000px) 760px, 100vw" : "(min-width: 768px) 480px, 100vw"}
                    loading={index === 0 ? "eager" : "lazy"} />
                </div>
                <figcaption>{caption}</figcaption>
              </figure>
              <div className="work-note">
                <p className="paper-label">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="work-headline">{headline}</p>
                <Link className="paper-link" href={`/projects/${slug}`}>Read the {project.title} case study <span aria-hidden="true">↗</span></Link>
              </div>
            </article>
          );
        })}
      </section>

      <section className="home-section" aria-labelledby="writing-title">
        <div className="section-heading">
          <h2 id="writing-title">Recent writing</h2>
          <Link className="paper-link" href="/blog">All writing <span aria-hidden="true">↗</span></Link>
        </div>
        <ul className="writing-index">
          {posts.map((post) => (
            <li key={post.slug}>
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <div>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                <p>{post.excerpt}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-section home-contact" aria-labelledby="contact-title">
        <h2 id="contact-title">About &amp; contact</h2>
        <div>
          <p>I’m a software developer and IT undergraduate from Sri Lanka. My work spans product interfaces, backend systems, and the tools that help ship them.</p>
          <div className="paper-actions">
            <Link className="paper-link" href="/about">About me <span aria-hidden="true">↗</span></Link>
            <Link className="paper-link" href="/contact">Get in touch <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
