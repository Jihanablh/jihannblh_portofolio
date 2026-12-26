import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, Lightbulb, TrendingUp } from "lucide-react";
import { ChipList } from "@/components/DetailDialog";
import { ImageStage } from "@/components/ImageStage";
import { PageShell, ProjectVisual } from "@/components/Portfolio";
import { projectLinkLabel, projects, type Project } from "@/data/projects";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-xl font-semibold">{title}</h2>
      <div className="mt-2 leading-relaxed text-foreground/80">{children}</div>
    </section>
  );
}

/** Approaches written as "step → step → step" read better as a numbered list. */
function Approach({ text }: { text: string }) {
  const steps = text.split("→").map((step) => step.trim());
  if (steps.length === 1) return <p>{text}</p>;
  return (
    <ol className="space-y-3 pt-1">
      {steps.map((step, i) => (
        <li key={step} className="flex gap-3">
          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-cyan/15 text-[13px] font-semibold tabular-nums text-cyan">
            {i + 1}
          </span>
          <span>{step.charAt(0).toUpperCase() + step.slice(1)}</span>
        </li>
      ))}
    </ol>
  );
}

export function ProjectPage({ project }: { project: Project }) {
  const cs = project.caseStudy;
  const images = [
    ...(project.image ? [{ src: project.image, alt: project.title, caption: "Overview" }] : []),
    ...(project.gallery ?? []),
  ];
  const position = projects.indexOf(project);
  const neighbours = [
    { label: "Previous project", item: projects.at(position - 1), icon: ArrowLeft },
    { label: "Next project", item: projects[(position + 1) % projects.length], icon: ArrowRight },
  ];

  return (
    <PageShell page="projects">
      <article className="mx-auto max-w-6xl px-6 pb-12 pt-32 sm:pt-36">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> All projects
        </Link>

        <header className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="max-w-3xl">
            <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <project.icon className="h-4 w-4 text-cyan" /> {project.category}
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{project.desc}</p>
          </div>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[image:var(--gradient-aurora)] px-6 py-3 text-sm font-semibold text-neutral-950 transition-transform hover:scale-[1.03] md:self-auto"
            >
              {projectLinkLabel(project)} <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </header>

        <div className="mt-10">
          {images.length > 0 ? (
            <ImageStage key={project.slug} images={images} aspect="aspect-[16/9] max-h-[70dvh]" />
          ) : (
            <div className="relative h-56 overflow-hidden rounded-2xl border border-border sm:h-72">
              <ProjectVisual p={project} />
            </div>
          )}
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_19rem] lg:gap-16">
          <div className="space-y-10">
            <Section title="The problem">
              <p>{cs.problem}</p>
            </Section>
            <Section title="Objective">
              <p>{cs.objective}</p>
            </Section>
            <Section title="Approach">
              <Approach text={cs.approach} />
            </Section>
            <section className="rounded-2xl bg-cyan/10 p-6">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-cyan">
                <Lightbulb className="h-4 w-4" /> Key insight
              </h2>
              <p className="mt-2 text-lg font-medium leading-relaxed">{cs.insight}</p>
            </section>
            <Section title="Recommendation">
              <p>{cs.recommendation}</p>
            </Section>
            <Section title="Result">
              <p>{cs.impact}</p>
            </Section>
          </div>

          <aside className="order-first space-y-7 border-border lg:order-none lg:border-l lg:pl-8">
            {project.highlight && (
              <div>
                <TrendingUp className="h-5 w-5 text-cyan" />
                <p className="mt-2 font-display text-xl font-semibold leading-snug">
                  {project.highlight}
                </p>
              </div>
            )}
            <div>
              <h2 className="mb-3 text-sm font-medium text-muted-foreground">Tools</h2>
              <ChipList items={cs.tools} />
            </div>
            <div>
              <h2 className="mb-2 text-sm font-medium text-muted-foreground">Data</h2>
              <p className="text-sm leading-relaxed text-foreground/80">{cs.data}</p>
            </div>
          </aside>
        </div>

        <nav
          aria-label="More projects"
          className="mt-20 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
        >
          {neighbours.map(
            ({ label, item, icon: Icon }, i) =>
              item && (
                <Link
                  key={label}
                  to="/projects/$slug"
                  params={{ slug: item.slug }}
                  className={`group flex items-center gap-4 rounded-2xl border border-border p-5 transition-colors hover:border-cyan/40 ${
                    i ? "sm:flex-row-reverse sm:text-right" : ""
                  }`}
                >
                  <Icon className="h-5 w-5 shrink-0 text-cyan" />
                  <span className="min-w-0">
                    <span className="block text-sm text-muted-foreground">{label}</span>
                    <span className="mt-0.5 block font-display font-semibold leading-snug">
                      {item.title}
                    </span>
                  </span>
                </Link>
              ),
          )}
        </nav>
      </article>
    </PageShell>
  );
}
