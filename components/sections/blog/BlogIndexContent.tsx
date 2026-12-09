"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Fuse from "fuse.js";
import { formatPostDate } from "../../../lib/blog";

export type BlogIndexPost = {
  slug: string;
  title: string;
  date: string;
  category: string;
  tags: string[];
  readingTime: number;
  coverImage: string;
  excerpt: string;
  featured: boolean;
};

export function BlogIndexContent({ posts }: { posts: BlogIndexPost[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [tag, setTag] = useState("");
  const categories = [...new Set(posts.map((post) => post.category))].sort();
  const tags = [...new Set(posts.flatMap((post) => post.tags))].sort();
  const search = useMemo(() => new Fuse(posts, { keys: ["title", "excerpt", "tags"], threshold: 0.32, ignoreLocation: true }), [posts]);
  const candidates = query.trim() ? search.search(query.trim()).map(({ item }) => item) : posts;
  const results = candidates.filter((post) => (!category || post.category === category) && (!tag || post.tags.includes(tag)));

  function reset() {
    setQuery("");
    setCategory("");
    setTag("");
  }

  return (
    <main className="paper-width editorial-page archive-page">
      <header className="archive-header">
        <h1>Writing</h1>
        <p>Notes on software, the tools I use, and what I learn as I build.</p>
        <div className="paper-actions">
          <Link className="paper-link" href="/blog/external">External writing <span aria-hidden="true">↗</span></Link>
          <a className="paper-link" href="/rss.xml">RSS</a>
        </div>
      </header>
      <div className="archive-controls">
        <label>Search writing<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
        <label>Topic<select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="">All topics</option>
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select></label>
        <label>Tag<select value={tag} onChange={(event) => setTag(event.target.value)}>
          <option value="">All tags</option>
          {tags.map((item) => <option key={item}>{item}</option>)}
        </select></label>
      </div>
      <div className="archive-count">
        <p role="status">{results.length} {results.length === 1 ? "article" : "articles"}</p>
        {query && <button type="button" className="paper-link" onClick={() => setQuery("")}>Clear search</button>}
        {(category || tag) && <button type="button" className="paper-link" onClick={reset}>Clear filters</button>}
      </div>
      {results.length ? (
        <ul className="writing-index">
          {results.map((post) => (
            <li key={post.slug}>
              <div><time dateTime={post.date}>{formatPostDate(post.date)}</time><p>{post.readingTime} min read</p></div>
              <div>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                <p>{post.excerpt}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="archive-empty">
          <p>No articles match your search.</p>
          {(query || category || tag) && <button type="button" className="paper-link" onClick={reset}>Reset filters</button>}
        </div>
      )}
    </main>
  );
}
