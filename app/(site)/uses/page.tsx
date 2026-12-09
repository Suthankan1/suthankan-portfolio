import type { Metadata } from "next";
import { usesSections } from "../../../lib/data/uses";
import { createSiteMetadata } from "../../../lib/seo";

export const metadata: Metadata = createSiteMetadata({
  title: "Uses",
  description: "The development tools, hardware, software, and learning resources Suthankan uses.",
  path: "/uses",
});

export default function UsesPage() {
  return (
    <main className="paper-width editorial-page archive-page">
      <header className="archive-header">
        <h1>Uses</h1>
        <p>The tools, hardware, and learning resources I use to develop software and write.</p>
      </header>
      <div className="uses-index">
        {usesSections.map(({ title, items }) => (
          <section key={title}>
            <h2>{title}</h2>
            <ul>
              {items.map((item) => (
                <li key={item.name}>
                  <h3>{item.link ? <a href={item.link}>{item.name} <span aria-hidden="true">↗</span></a> : item.name}</h3>
                  <p>{item.description}</p>
                  {!!item.details?.length && <p className="uses-detail">{item.details.join(" · ")}</p>}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
