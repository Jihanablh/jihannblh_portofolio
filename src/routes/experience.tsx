import { createFileRoute } from "@tanstack/react-router";
import { ExperiencePage } from "@/components/Portfolio";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/experience")({
  head: () =>
    pageHead(
      "experience",
      "Experience — Jihan Nabilah Rahman",
      "Pengalaman Jihan Nabilah Rahman sebagai IT Business Analyst, Junior Data Analyst, Teaching Assistant, dan staf HR IEEE Student Branch.",
    ),
  component: ExperiencePage,
});
