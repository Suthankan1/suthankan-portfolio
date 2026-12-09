import Image from "next/image";
import Link from "next/link";
import { projects, type Project } from "../../../lib/data/projects";
import { getCaseStudy, type CaseStudy } from "../../../lib/data/case-studies";
import { ProjectGallery } from "./ProjectGallery";

const sections = [
  ["context", "Context"],
  ["decisions", "Decision log"],
  ["implementation", "Implementation"],
  ["figures", "Product figures"],
  ["lessons", "Lessons learned"],
];

export function ProjectCaseStudyContent({ project, caseStudy }: { project: Project; caseStudy: CaseStudy }) {
  const related = projects.filter(({ slug }) => slug !== project.slug && getCaseStudy(slug)).slice(0, 3);
  const date = new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(`${project.builtAt}-01T00:00:00Z`));

  return (
    <main className="paper-width case-study editorial-page">
      <article>
        <header className="case-header">
          <nav aria-label="Breadcrumb" className="case-breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/projects">Work</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{project.title}</span>
          </nav>
          <p className="paper-label">{project.category} · <time dateTime={project.builtAt}>{date}</time></p>
          <h1>{project.title}</h1>
          <p className="case-deck">{project.tagline}</p>
          <dl className="case-facts">
            <div><dt>My role</dt><dd>{caseStudy.role}</dd></div>
            <div><dt>Timeline</dt><dd>{caseStudy.timeline}</dd></div>
            <div><dt>Team</dt><dd>{caseStudy.teamSize}</dd></div>
            <div><dt>Status</dt><dd>{project.status}</dd></div>
          </dl>
          {(project.liveUrl || project.githubUrl) && (
            <div className="paper-actions">
              {project.liveUrl && <a className="paper-button" href={project.liveUrl}>Live demo <span aria-hidden="true">↗</span></a>}
              {project.githubUrl && <a className="paper-link" href={project.githubUrl}>Source code <span aria-hidden="true">↗</span></a>}
            </div>
          )}
        </header>
        <figure>
          <div className="work-image case-cover">
            <Image src={project.thumbnail} alt={`${project.title} product preview`} fill
              sizes="(min-width: 1248px) 1152px, 94vw" loading="eager" />
          </div>
          <figcaption className="case-caption">{caseStudy.features.find(({ src }) => src === project.thumbnail)?.caption ?? project.tagline}</figcaption>
        </figure>

        <div className="case-body">
          <aside className="case-sidebar">
            <details className="case-toc-mobile">
              <summary>On this page</summary>
              <nav aria-label="On this page">{sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
            </details>
            <nav className="case-toc-desktop" aria-label="On this page">
              <p className="paper-label">On this page</p>
              {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
            </nav>
          </aside>

          <div className="case-copy">
            <section id="context">
              <h2>Context</h2>
              {caseStudy.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <p>{caseStudy.problem}</p>
            </section>
            <section id="decisions">
              <h2>Decision log</h2>
              {caseStudy.challenges.map(({ title, context, solution }, index) => (
                <details className="decision-entry" open={index === 0} key={title}>
                  <summary>{title}</summary>
                  <dl>
                    <dt>Problem</dt><dd>{context}</dd>
                    <dt>Decision</dt><dd>{solution}</dd>
                  </dl>
                </details>
              ))}
            </section>
            <section id="implementation">
              <h2>Implementation</h2>
              <p>{caseStudy.architecture.description}</p>
              {project.slug === "planora" && (
                <figure className="engineering-figure">
                  <ol>
                    <li><strong>Plan</strong><span>Organize work in the backlog.</span></li>
                    <li><strong>Run</strong><span>Move work through the sprint board.</span></li>
                    <li><strong>Review</strong><span>Check burndown and delivery progress.</span></li>
                  </ol>
                  <figcaption>Planora connects planning, task movement, and sprint reporting in one workspace.</figcaption>
                </figure>
              )}
              <div className="case-table" tabIndex={0} role="region" aria-label="Technology by layer">
                <table>
                  <caption className="sr-only">Technology by layer</caption>
                  <thead><tr><th scope="col">Layer</th><th scope="col">Technology</th><th scope="col">Purpose</th></tr></thead>
                  <tbody>{caseStudy.architecture.stackBreakdown.map(({ layer, technology, purpose }) => (
                    <tr key={layer}><th scope="row">{layer}</th><td>{technology}</td><td>{purpose}</td></tr>
                  ))}</tbody>
                </table>
              </div>
              <details className="architecture-source">
                <summary>Architecture source</summary>
                <pre tabIndex={0}><code>{caseStudy.architecture.diagram}</code></pre>
              </details>
            </section>
            <section id="figures">
              <h2>Product figures</h2>
              <ProjectGallery features={caseStudy.features} />
            </section>
            <section id="lessons">
              <h2>Lessons learned</h2>
              <ul>{caseStudy.lessons.map((lesson) => <li key={lesson}>{lesson}</li>)}</ul>
            </section>
          </div>
        </div>
      </article>
      <section className="case-related">
        <h2>Related work</h2>
        <ul className="writing-index">{related.map(({ slug, title, tagline }) => (
          <li key={slug}><Link href={`/projects/${slug}`}>{title}</Link><p>{tagline}</p></li>
        ))}</ul>
        <Link className="paper-link" href="/projects">All projects <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}
