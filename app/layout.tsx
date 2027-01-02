import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/instrument-sans";
import { links } from "@/lib/content";
import "./globals.css";

const siteUrl = "https://portfolio.charchitsuthar.workers.dev";
const title = "Charchit Suthar | Backend Developer";
const description =
  "Backend developer based in Mumbai. I design APIs, tune databases and connect systems, from email sync to AI assistants. I can build the frontend too, so features ship end to end.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Charchit Suthar",
    "Charchit Suthar portfolio",
    "Charchit Suthar backend developer",
    "Backend Developer Mumbai",
    "Full-Stack Developer Mumbai",
    "Python",
    "FastAPI",
    "Spring Boot",
    "Next.js",
    "TypeScript",
    "Frappe",
    "RAG",
  ],
  authors: [{ name: "Charchit Suthar", url: siteUrl }],
  creator: "Charchit Suthar",
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Charchit Suthar",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  verification: {
    google: "_U_GiECHIeHavpiHActNjFNIUxM5gVEG6oJcwIyVTkw",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Charchit Suthar",
  url: siteUrl,
  jobTitle: "Backend Developer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mumbai",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "St. Xavier's College, Mumbai",
  },
  worksFor: {
    "@type": "Organization",
    name: "Scalix",
    url: links.scalix,
  },
  sameAs: [links.github, links.gitlab, links.linkedin, links.leetcode],
  knowsAbout: [
    "Backend Development",
    "REST APIs",
    "Database Optimization",
    "Python",
    "TypeScript",
    "Java",
    "FastAPI",
    "Spring Boot",
    "Next.js",
    "RAG",
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
