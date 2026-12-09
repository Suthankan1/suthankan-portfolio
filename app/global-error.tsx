"use client";

import Link from "next/link";
import "../styles/globals.css";

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en">
      <body>
        <main className="paper-width editorial-page archive-page">
          <header className="archive-header">
            <h1>Something went wrong</h1>
            <p>The site couldn’t load. You can try again or return to the homepage.</p>
          </header>
          <div className="paper-actions">
            <button className="paper-button" type="button" onClick={reset}>Try again</button>
            <Link className="paper-link" href="/">Go home</Link>
          </div>
        </main>
      </body>
    </html>
  );
}
