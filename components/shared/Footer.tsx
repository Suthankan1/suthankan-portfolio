"use client";

import Link from "next/link";
import { useTheme } from "next-themes";

const pages = [
  ["Work", "/projects"], ["Writing", "/blog"], ["About", "/about"], ["Contact", "/contact"],
  ["Services", "/services"], ["Uses", "/uses"], ["Certificates", "/certificates"],
  ["Newsletter", "/newsletter"], ["RSS", "/rss.xml"],
];

export function Footer() {
  const { setTheme } = useTheme();
  return (
    <footer className="site-footer">
      <div className="paper-width">
        <div className="footer-index">
          <div>
            <Link className="site-wordmark" href="/">Suthankan</Link>
            <ul aria-label="Elsewhere">
              <li><a href="https://github.com/Suthankan1">GitHub</a></li>
              <li><a href="https://www.linkedin.com/in/suthankan/">LinkedIn</a></li>
              <li><a href="https://x.com/B_Suthankan">X</a></li>
              <li><a href="mailto:Suthankanbala2019@gmail.com">Email</a></li>
              <li><a href="tel:+94719386979">Phone</a></li>
            </ul>
          </div>
          <nav aria-label="Footer">
            <ul>{pages.map(([label, href]) => (
              <li key={href}>{href === "/rss.xml" ? <a href={href}>{label}</a> : <Link href={href}>{label}</Link>}</li>
            ))}</ul>
          </nav>
        </div>
        <div className="footer-colophon">
          <div className="reading-theme" role="group" aria-label="Reading theme">
            <button type="button" data-reading-theme="light" onClick={() => setTheme("light")}>Light</button>
            <button type="button" data-reading-theme="dark" onClick={() => setTheme("dark")}>Night</button>
          </div>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}
