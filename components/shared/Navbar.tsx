"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { CvDownloadButton } from "./CvDownloadButton";

const links = [
  { label: "Work", href: "/projects" },
  { label: "Writing", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const open = openPath === pathname;

  return (
    <header className="site-header" id="top" onKeyDown={(event) => {
      if (event.key === "Escape" && open && !(event.target as HTMLElement).closest("dialog")) {
        setOpenPath(null);
        menuButton.current?.focus();
      }
    }}>
      <div className="paper-width site-masthead">
        <a className="skip-link" href="#content">Skip to content</a>
        <Link className="site-wordmark" href="/" onClick={() => setOpenPath(null)}>Suthankan</Link>
        <button type="button" className="header-search" onClick={() => {
          setOpenPath(null);
          window.dispatchEvent(new Event("open-command-palette"));
        }}>Search</button>
        <button type="button" ref={menuButton} className="header-menu" aria-expanded={open}
          aria-controls="primary-navigation" onClick={() => setOpenPath(open ? null : pathname)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="primary-navigation" aria-label="Primary" className="site-nav" data-open={open}>
          {links.map(({ href, label }) => (
            <Link key={href} href={href} onClick={() => setOpenPath(null)}
              aria-current={pathname === href ? "page" : pathname.startsWith(href + "/") ? "location" : undefined}>
              {label}
            </Link>
          ))}
          <CvDownloadButton variant="ghost" size="sm" />
        </nav>
      </div>
    </header>
  );
}
