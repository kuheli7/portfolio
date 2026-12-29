import Image from "next/image";
import { ProjectMedia } from "./ProjectMedia";
import { profile } from "@/data/profile";
import { smallProjects } from "@/data/projects";
import { ArrowRightIcon, GitHubIcon } from "./icons";
import { CodeLink, LiveLink, TagList } from "./ui";

export function MoreProjects() {
  return (
    <section aria-labelledby="more-title" className="mt-12">
      <h2 className="mb-5 flex items-center gap-3" id="more-title">
        Smaller builds
        <Image src="/art/scroll.webp" alt="" width={300} height={294} className="h-auto w-[42px]" unoptimized />
      </h2>
      <ul className="grid gap-4">
        {smallProjects.map((project) => (
          <li
            key={project.name}
            className="card grid grid-cols-1 items-center gap-x-6 gap-y-4 p-5 sm:p-6 min-[720px]:grid-cols-[clamp(280px,38%,420px)_minmax(0,1fr)]"
          >
            {project.media && (
              <div className="window relative aspect-[8/5] w-full bg-paper">
                <ProjectMedia media={project.media} preview />
              </div>
            )}
            <div className="flex flex-col gap-4">
              <div>
                {project.kind && <p className="text-sm">{project.kind}</p>}
                <h3 className="mt-1">{project.name}</h3>
                <p className="mt-2 text-soft">{project.summary}</p>
              </div>
              <TagList tags={project.stack} />
              <div className="flex flex-wrap gap-2">
                <CodeLink href={project.code} name={project.name} />
                {project.live && <LiveLink href={project.live} name={project.name} label={project.liveLabel} />}
                {project.liveNote && <p className="w-full text-sm text-soft">{project.liveNote}</p>}
              </div>
            </div>
          </li>
        ))}
        <li className="flex">
          <a
            href={profile.github}
            className="group card card-hover flex flex-1 flex-wrap items-center justify-center gap-3 p-6 text-center"
          >
            <GitHubIcon className="text-xl text-soft transition-colors group-hover:text-btn" />
            <span className="font-serif text-lg text-ink">Everything else is on GitHub</span>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-btn">
              github.com/kuheli7 <ArrowRightIcon />
            </span>
          </a>
        </li>
      </ul>
    </section>
  );
}
