import { createFileRoute } from "@tanstack/react-router";
import { ExperiencePage } from "@/components/Portfolio";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/experience")({
  head: () =>
    pageHead(
      "experience",
      "Experience — Jihan Nabilah Rahman",
      "Jihan Nabilah Rahman's experience as an IT Business Analyst Intern, Junior Data Analyst, Teaching Assistant, and IEEE Student Branch HR staff.",
    ),
  component: ExperiencePage,
});
