import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/Portfolio";
import { siteUrl } from "@/lib/site";

// Structured data so search engines can link this site to Jihan's other profiles.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl,
  mainEntity: {
    "@type": "Person",
    name: "Jihan Nabilah Rahman",
    url: siteUrl,
    description:
      "Information Systems student at Universitas Bakrie focused on Data Analytics, Business Intelligence, and Business Analysis.",
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Universitas Bakrie",
    },
    sameAs: ["https://www.linkedin.com/in/jihan-nabilah-057318357", "https://github.com/Jihanablh"],
  },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jihan Nabilah Rahman — Data Analyst & Business Analyst" },
      {
        name: "description",
        content:
          "Portfolio of Jihan Nabilah Rahman, Information Systems student at Universitas Bakrie: Data Analytics, Business Intelligence, Business Analysis, and GIS.",
      },
      {
        property: "og:title",
        content: "Jihan Nabilah Rahman — Data & Business Analyst",
      },
      {
        property: "og:description",
        content: "Interactive 3D portfolio with BI dashboards, WebGIS, and analytics case studies.",
      },
      { property: "og:url", content: siteUrl },
    ],
    links: [{ rel: "canonical", href: siteUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(personJsonLd),
      },
    ],
  }),
  component: HomePage,
});
