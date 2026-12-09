import Link from "next/link";

export default function NotFound() {
  return (
    <main className="paper-width editorial-page archive-page">
      <p className="paper-label">404</p>
      <header className="archive-header">
        <h1>Page not found</h1>
        <p>The address may have changed. You can return home or browse the project index.</p>
      </header>
      <div className="paper-actions">
        <Link className="paper-button" href="/">Go home</Link>
        <Link className="paper-link" href="/projects">Browse work</Link>
      </div>
    </main>
  );
}
