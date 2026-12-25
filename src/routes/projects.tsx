import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage } from "@/components/Portfolio";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/projects")({
  head: () =>
    pageHead(
      "projects",
      "Projects — Jihan Nabilah Rahman",
      "Kumpulan project dan case study Jihan Nabilah Rahman: data analytics, business intelligence, text mining, WebGIS, dan business analysis.",
    ),
  component: ProjectsPage,
});
