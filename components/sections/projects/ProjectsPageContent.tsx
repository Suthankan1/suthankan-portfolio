"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Fuse from "fuse.js";
import { getCaseStudy } from "../../../lib/data/case-studies";
import { projects, type Project } from "../../../lib/data/projects";

const categories = ["All", "Full Stack", "AI / ML", "Academic", "Open Source"] as const;
const search = new Fuse(projects, {
  keys: ["title", "tagline", "description", "stack", "category"],
  threshold: 0.35,
});

function matchesCategory(project: Project, category: string) {
  switch (category) {
    case "Full Stack": return project.category === "Web App" || project.stack.some((item) => item.toLowerCase().includes("full stack"));
    case "AI / ML": return project.category === "AI/ML" || /\b(ai|fastapi|langchain|pgvector)\b/i.test([project.tagline, project.description, ...project.stack].join(" "));
    case "Academic": return project.category === "Academic";
    case "Open Source": return Boolean(project.githubUrl);
    default: return true;
  }
}

export function ProjectsPageContent() {
  const params = useSearchParams();
  const query = params.get("q") ?? "";
  const requestedCategory = params.get("category");
  const category = categories.find((item) => item === requestedCategory) ?? "All";
  const sort = params.get("sort") === "newest" ? "newest" : "featured";
  const view = params.get("view") === "grid" ? "grid" : "list";

  function update(values: Record<string, string>) {
    const next = new URLSearchParams(window.location.search);
    for (const [key, value] of Object.entries(values)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    const serialized = next.toString();
    window.history.replaceState(null, "", serialized ? `?${serialized}` : window.location.pathname);
  }

  const results = useMemo(() => {
    const candidates = query.trim() ? search.search(query.trim()).map(({ item }) => item) : projects;
    return candidates.filter((project) => matchesCategory(project, category)).sort((a, b) =>
      sort === "newest" ? b.builtAt.localeCompare(a.builtAt) :
        Number(b.flagship) - Number(a.flagship) || Number(b.featured) - Number(a.featured));
  }, [query, category, sort]);

  return (
    <main className="paper-width editorial-page archive-page">
      <header className="archive-header">
        <h1>Work</h1>
        <p>Software projects, from product interfaces to the systems behind them.</p>
      </header>
      <div className="archive-controls">
        <label>Search projects<input type="search" value={query} onChange={(event) => update({ q: event.target.value })} /></label>
        <label>Category<select value={category} onChange={(event) => update({ category: event.target.value === "All" ? "" : event.target.value })}>
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select></label>
        <label>Sort<select value={sort} onChange={(event) => update({ sort: event.target.value === "featured" ? "" : "newest" })}>
          <option value="featured">Featured</option><option value="newest">Newest</option>
        </select></label>
        <label>View<select value={view} onChange={(event) => update({ view: event.target.value === "grid" ? "grid" : "" })}>
          <option value="list">List</option><option value="grid">Grid</option>
        </select></label>
      </div>
      <div className="archive-count">
        <p role="status">{results.length} {results.length === 1 ? "project" : "projects"}</p>
        {query && <button type="button" className="paper-link" onClick={() => update({ q: "" })}>Clear search</button>}
      </div>
      {results.length === 0 ? (
        <div className="archive-empty">
          <p>No projects match your search.</p>
          <button type="button" className="paper-link" onClick={() => update({ q: "", category: "", sort: "" })}>Reset filters</button>
        </div>
      ) : (
        <ul className="project-index" data-view={view}>
          {results.map((project) => <ProjectEntry key={project.slug} project={project} />)}
        </ul>
      )}
    </main>
  );
}

function ProjectEntry({ project }: { project: Project }) {
  const caseStudy = getCaseStudy(project.slug);
  const cover = (
    <div className="work-image"><Image src={project.thumbnail} alt="" fill sizes="(min-width: 768px) 440px, 90vw" /></div>
  );
  const href = caseStudy ? `/projects/${project.slug}` : project.liveUrl ?? project.githubUrl;

  return (
    <li>
      <article>
        <div>
          {href ? <Link href={href} tabIndex={-1} aria-hidden="true">{cover}</Link> : cover}
        </div>
        <div>
          <p className="paper-label">{project.category} · {project.status}</p>
          <h2>{href ? <Link href={href}>{project.title}</Link> : project.title}</h2>
          <p className="index-description">{project.tagline}</p>
          <p className="index-stack">{project.stack.join(" · ")}</p>
          <div className="paper-actions">
            {caseStudy && <Link className="paper-link" href={`/projects/${project.slug}`}>Read case study <span className="sr-only">· {project.title}</span></Link>}
            {project.liveUrl && <a className="paper-link" href={project.liveUrl}>Live demo <span className="sr-only">· {project.title}</span> <span aria-hidden="true">↗</span></a>}
            {project.githubUrl && <a className="paper-link" href={project.githubUrl}>Source code <span className="sr-only">· {project.title}</span> <span aria-hidden="true">↗</span></a>}
          </div>
        </div>
      </article>
    </li>
  );
}
