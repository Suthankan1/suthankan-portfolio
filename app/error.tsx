"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="paper-width editorial-page archive-page">
      <header className="archive-header">
        <h1>Something went wrong</h1>
        <p>This page couldn’t load. You can try again or return to the homepage.</p>
      </header>
      <div className="paper-actions">
        <button type="button" className="paper-button" onClick={reset}>Try again</button>
        <Link href="/" className="paper-link">Go home</Link>
      </div>
    </main>
  );
}
