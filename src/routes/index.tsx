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
      "Mahasiswa Sistem Informasi Universitas Bakrie dengan fokus Data Analytics dan Business Analysis.",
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
          "Portfolio Jihan Nabilah Rahman, mahasiswa Sistem Informasi Universitas Bakrie: Data Analytics, BI Dashboards, GIS, dan People Analytics.",
      },
      {
        property: "og:title",
        content: "Jihan Nabilah Rahman — Data & Business Analyst",
      },
      {
        property: "og:description",
        content: "Portfolio 3D interaktif dengan dashboard BI, WebGIS, dan studi kasus analitik.",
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
