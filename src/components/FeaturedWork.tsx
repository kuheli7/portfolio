import Link from "next/link";
import { caseStudies } from "@/data/projects";
import { ArrowRightIcon } from "./icons";
import { ProjectPainting } from "./ProjectPainting";
import { CodeLink, LiveLink, TagList } from "./ui";

export function FeaturedWork() {
  return (
    <section className="grid gap-4" aria-label="Featured projects">
      {caseStudies.map(project => (
        <article key={project.slug} className="card project">
          <header>
            <ProjectPainting slug={project.slug} />
            <div>
              <h2>{project.name}</h2>
              <p className="mt-1 text-[15px]">{project.kind}</p>
              <p className="text-sm">{project.period}</p>
            </div>
          </header>
          <div>
            <p>{project.tagline}</p>
            <div className="mt-3"><TagList tags={project.stack} /></div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href={`/projects/${project.slug}`} className="button">
                Case study <ArrowRightIcon />
                <span className="sr-only"> for {project.name}</span>
              </Link>
              <CodeLink href={project.code} name={project.name} />
              {project.live && <LiveLink href={project.live} name={project.name} label={project.liveLabel} />}
            </div>
            {project.liveNote && <p className="mt-2 text-sm">{project.liveNote}</p>}
          </div>
        </article>
      ))}
    </section>
  );
}
