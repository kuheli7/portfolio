import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import { ProjectPainting } from "@/components/ProjectPainting";
import { ProjectMedia } from "@/components/ProjectMedia";
import { ProjectBackLink, ProjectFrame } from "@/components/ProjectTransition";
import { CodeLink, LiveLink, TagList, Window } from "@/components/ui";
import { caseStudies, getCaseStudy } from "@/data/projects";

// Only published case studies exist; any other slug is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.tagline,
  };
}

const JUMPS = [
  ["problem", "Problem"],
  ["how", "How it works"],
  ["results", "Results"],
  ["limits", "Limits"],
  ["stack", "Built with"],
] as const;

export default async function CaseStudyPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) notFound();

  const next = caseStudies[(caseStudies.indexOf(project) + 1) % caseStudies.length];

  return (
    <article className="case-study mx-auto max-w-[840px] px-4 pt-8 pb-20 sm:px-6">
      <ProjectBackLink
        href="/work"
        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-soft transition-colors hover:text-btn"
      >
        <ArrowLeftIcon /> All projects
      </ProjectBackLink>

      <header className="card mt-5 flow-root p-5 sm:p-6">
        <ProjectFrame slug={slug}>
          <div className="project-paper" aria-hidden="true" />
        </ProjectFrame>
        <div className="float-right ml-3 w-20 sm:w-32"><ProjectPainting slug={slug} eager /></div>
        <p className="text-sm text-soft">
          {project.kind} · {project.period}
        </p>
        <h1 className="mt-2 clear-both sm:clear-none">{project.name}</h1>
        <p className="project-intro mt-3 font-medium">{project.tagline}</p>
        <p className="project-intro mt-3">{project.summary}</p>

        {project.stats.length > 0 && (
          <dl className="mt-6 grid gap-3 sm:grid-cols-3">
            {project.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse rounded-2xl bg-paper p-4">
                <dt className="mt-1 text-sm leading-snug text-soft">{stat.label}</dt>
                <dd className="font-serif text-xl leading-tight text-ink">{stat.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {project.highlights && <div className="mt-6"><TagList tags={project.highlights} label="Highlights" /></div>}
        {project.status && <p className="mt-4 text-soft italic">{project.status}</p>}

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <CodeLink href={project.code} name={project.name} />
          {project.live && <LiveLink href={project.live} name={project.name} label={project.liveLabel} />}
        </div>
        {project.liveNote && <p className="mt-2 text-sm">{project.liveNote}</p>}
      </header>

      <nav aria-label="On this page" className="z-20 mt-6 bg-paper py-3 sm:sticky sm:top-0">
        <ul className="flex flex-wrap gap-2 text-sm font-medium whitespace-nowrap">
          {JUMPS.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="inline-flex min-h-11 items-center rounded-xl border border-line bg-surface px-3 py-2 text-soft transition-colors hover:border-btn hover:text-btn"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-6">
        <Window label={`${project.slug}.demo`}>
          <ProjectMedia media={project.media} />
        </Window>
      </div>

      <Section id="problem" title="The problem">
        <p>{project.problem}</p>
      </Section>

      <Section id="how" title="How it works">
        <ol className="relative space-y-4 before:absolute before:top-4 before:bottom-4 before:left-[1.05rem] before:w-0.5 before:border-l-2 before:border-dashed before:border-line">
          {project.approach.map((step, i) => (
            <li key={step.title} className="relative flex gap-4">
              <span
                aria-hidden="true"
                className="relative z-10 grid size-9 shrink-0 place-items-center rounded-full bg-moon font-serif text-base text-ink ring-4 ring-paper"
              >
                {i + 1}
              </span>
              <div className="card min-w-0 flex-1 p-5">
                <p className="font-medium text-ink">{step.title}</p>
                <p className="mt-1.5">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="results" title={project.resultsTitle ?? "Results"}>
        <BulletList items={project.results} />
      </Section>

      <Section id="limits" title="Limits and what’s not proven yet">
        <BulletList items={project.limits} />
      </Section>

      <Section id="stack" title="Built with">
        <TagList tags={project.stack} />
      </Section>

      <nav aria-label="More case studies" className="mt-16 flex flex-wrap justify-between gap-4 border-t border-line pt-8">
        <ProjectBackLink href="/work" className="inline-flex min-h-11 items-center gap-1.5 font-medium text-soft transition-colors hover:text-btn">
          <ArrowLeftIcon /> All projects
        </ProjectBackLink>
        <Link href={`/projects/${next.slug}`} className="card card-hover max-w-sm p-5">
          <span className="inline-flex items-center gap-1.5 text-sm text-soft">
            Next case study <ArrowRightIcon />
          </span>
          <span className="mt-1 block font-serif text-xl leading-tight text-ink">{next.name}</span>
          <span className="mt-1 block text-sm leading-snug text-soft">{next.tagline}</span>
        </Link>
      </nav>
    </article>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mt-[var(--section-gap)] scroll-mt-6 sm:scroll-mt-24">
      <h2 className="mb-5">{title}</h2>
      {children}
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="card flex gap-3 p-5">
          <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 rounded-full bg-edge" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
