import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProjectPage } from "@/components/ProjectPage";
import { projects } from "@/data/projects";
import { pageHead, siteUrl } from "@/lib/site";

const findProject = (slug: string) => projects.find((p) => p.slug === slug);

export const Route = createFileRoute("/projects_/$slug")({
  beforeLoad: ({ params }) => {
    if (!findProject(params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const project = findProject(params.slug);
    if (!project) return {};
    const head = pageHead(
      `projects/${project.slug}`,
      `${project.title} — Jihan Nabilah Rahman`,
      project.desc,
    );
    if (project.image) {
      const image = new URL(encodeURI(project.image), siteUrl).href;
      head.meta.push({ property: "og:image", content: image });
    }
    return head;
  },
  component: ProjectRoute,
});

function ProjectRoute() {
  const project = findProject(Route.useParams().slug);
  return project ? <ProjectPage project={project} /> : null;
}
