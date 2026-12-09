import type { Metadata } from "next";
import type { Viewport } from "next";
import { allPosts } from "contentlayer/generated";
import { bodyFont, displayFont, monoFont } from "../lib/fonts";
import { Navbar } from "../components/shared/Navbar";
import { Footer } from "../components/shared/Footer";
import { CommandPalette } from "../components/shared/CommandPalette";
import { Providers } from "./providers";
import { Analytics } from "@vercel/analytics/react";
import { getCaseStudy } from "../lib/data/case-studies";
import { projects } from "../lib/data/projects";
import "../styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.suthankan.tech"),
  title: {
    default: "Suthankan",
    template: "%s | Suthankan",
  },
  description:
    "Selected software projects, engineering case studies, and technical writing by Suthankan.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  openGraph: {
    title: "Suthankan",
    description:
      "Software projects, case studies, and technical writing by Suthankan.",
    siteName: "Suthankan",
    type: "website",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.suthankan.tech",
    images: [
      {
        url: `/og?${new URLSearchParams({
          title: "Suthankan",
          description: "Full-stack development, technical writing, projects, and product engineering.",
          type: "default",
        }).toString()}`,
        width: 1200,
        height: 630,
        alt: "Suthankan portfolio preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Suthankan",
    description:
      "Software projects, case studies, and technical writing by Suthankan.",
    images: [
      `/og?${new URLSearchParams({
        title: "Suthankan",
        description: "Full-stack development, technical writing, projects, and product engineering.",
        type: "default",
      }).toString()}`,
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
};

function Links() {
  return (
    <>
      <link rel="me" href="https://github.com/Suthankan1" />
      <link rel="me" href="https://www.linkedin.com/in/suthankan/" />
      <link rel="me" href="https://x.com/B_Suthankan" />
    </>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const paletteProjects = projects.map((project) => ({
    slug: project.slug,
    title: project.title,
    category: project.category,
    href: getCaseStudy(project.slug) ? `/projects/${project.slug}` : `/projects?q=${encodeURIComponent(project.title)}`,
  }));
  const palettePosts = allPosts
    .filter((post) => post.published)
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      date: post.date,
      category: post.category,
    }));

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bodyFont.variable} ${displayFont.variable} ${monoFont.variable} h-full antialiased`}
    >
      <head>
        <Links />
      </head>
      <body className="min-h-full flex flex-col">
        <Providers>
          <Navbar />
          <CommandPalette projects={paletteProjects} posts={palettePosts} />
          <div id="content" tabIndex={-1} className="flex-1">{children}</div>
          <Footer />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
