import Link from "next/link";
import { NewsletterForm } from "../../shared/NewsletterForm";

export function NewsletterPageContent() {
  return (
    <main className="paper-width editorial-page archive-page">
      <header className="archive-header">
        <h1>Newsletter</h1>
        <p>A monthly email about building software, what I’m learning, and the decisions behind my projects.</p>
      </header>
      <section className="newsletter-sheet" aria-label="Subscribe to the newsletter">
        <NewsletterForm />
      </section>
      <Link className="paper-link" href="/blog">Browse past writing <span aria-hidden="true">↗</span></Link>
    </main>
  );
}
