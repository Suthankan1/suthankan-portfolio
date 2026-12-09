"use client";

import { useState } from "react";
import Link from "next/link";
import { formatPostDate } from "../../../lib/blog";
import { externalArticlePlatforms, type ExternalArticle } from "../../../lib/data/external-articles";

export function ExternalArticlesPageContent({ articles }: { articles: readonly ExternalArticle[] }) {
  const [platform, setPlatform] = useState("");
  const matches = platform ? articles.filter((article) => article.platform === platform) : articles;

  return (
    <main className="paper-width editorial-page archive-page">
      <header className="archive-header">
        <Link href="/blog" className="paper-link"><span aria-hidden="true">←</span> All writing</Link>
        <h1>External writing</h1>
        <p>Articles and technical notes I’ve published elsewhere.</p>
      </header>
      <div className="archive-controls">
        <label>Publication<select value={platform} onChange={(event) => setPlatform(event.target.value)}>
          <option value="">All publications</option>
          {externalArticlePlatforms.map((item) => <option key={item}>{item}</option>)}
        </select></label>
      </div>
      <div className="archive-count">
        <p role="status">{matches.length} {matches.length === 1 ? "article" : "articles"}</p>
        {platform && <button type="button" className="paper-link" onClick={() => setPlatform("")}>Clear filter</button>}
      </div>
      {matches.length ? (
        <ul className="writing-index">
          {matches.map((article) => (
            <li key={article.url}>
              <div><time dateTime={article.date}>{formatPostDate(article.date)}</time><p>{article.platform} · {article.readingTime} min read</p></div>
              <div>
                <a href={article.url}>{article.title} <span aria-hidden="true">↗</span></a>
                <p>{article.excerpt}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : <p className="archive-empty">There are no articles for this publication.</p>}
    </main>
  );
}
