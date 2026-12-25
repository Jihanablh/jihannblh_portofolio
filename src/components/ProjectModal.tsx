import type { ReactNode } from "react";
import { ExternalLink, Lightbulb, TrendingUp } from "lucide-react";
import { ChipList, DetailDialog } from "@/components/DetailDialog";
import { ImageStage } from "@/components/ImageStage";
import { DialogTitle } from "@/components/ui/dialog";
import { projectLinkLabel, type Project } from "@/data/projects";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="font-display text-lg font-semibold">{title}</h3>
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

export function ProjectModal({
  project,
  open,
  onClose,
}: {
  project: Project | null;
  open: boolean;
  onClose: () => void;
}) {
  if (!project) return null;
  const cs = project.caseStudy;
  const images = [
    ...(project.image ? [{ src: project.image, alt: project.title, caption: project.title }] : []),
    ...(project.gallery ?? []),
  ];

  return (
    <DetailDialog
      open={open}
      onClose={onClose}
      icon={project.icon}
      label={project.category}
      width="max-w-5xl"
    >
      <div className="p-6 sm:p-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
          <div className="max-w-2xl">
            <DialogTitle className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              {project.title}
            </DialogTitle>
            <p className="mt-3 leading-relaxed text-muted-foreground">{project.desc}</p>
          </div>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[image:var(--gradient-aurora)] px-5 py-2.5 text-sm font-semibold text-neutral-950 transition-transform hover:scale-[1.03] md:self-auto"
            >
              {projectLinkLabel(project)} <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>

        {images.length > 0 && (
          <div className="mt-7">
            <ImageStage key={project.slug} images={images} aspect="aspect-[16/9] max-h-[52dvh]" />
          </div>
        )}

        <div className="mt-9 grid gap-10 lg:grid-cols-[1fr_17rem] lg:gap-12">
          <div className="space-y-8">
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
              <h3 className="flex items-center gap-2 text-sm font-semibold text-cyan">
                <Lightbulb className="h-4 w-4" /> Key insight
              </h3>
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
              <h3 className="mb-3 text-sm font-medium text-muted-foreground">Tools</h3>
              <ChipList items={cs.tools} />
            </div>
            <div>
              <h3 className="mb-2 text-sm font-medium text-muted-foreground">Data</h3>
              <p className="text-sm leading-relaxed text-foreground/80">{cs.data}</p>
            </div>
          </aside>
        </div>
      </div>
    </DetailDialog>
  );
}
