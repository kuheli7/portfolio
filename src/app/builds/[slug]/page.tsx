import { notFound } from "next/navigation";
import { ArrowLeftIcon } from "@/components/icons";
import { ProjectBackLink, ProjectFrame } from "@/components/ProjectTransition";
import { ArtImage } from "@/components/Theme";
import { CodeLink, LiveLink } from "@/components/ui";
import { buildStories } from "@/data/builds";
import { smallProjects } from "@/data/projects";
import { BuildPhoto, Walkthrough } from "./details";
import "./build.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return smallProjects.map(({ stamp }) => ({ slug: stamp }));
}

function getBuild(slug: string) {
  const project = smallProjects.find(item => item.stamp === slug);
  const story = buildStories[slug];
  if (!project || !story) notFound();
  return { project, story };
}

export async function generateMetadata({ params }: PageProps<"/builds/[slug]">) {
  const { project, story } = getBuild((await params).slug);
  return { title: project.name, description: story.lead };
}

function BackToWork() {
  return <ProjectBackLink className="build-back" href="/work#more-title"><ArrowLeftIcon /> Back to Work</ProjectBackLink>;
}

export default async function BuildPage({ params }: PageProps<"/builds/[slug]">) {
  const { slug } = await params;
  const { project, story } = getBuild(slug);
  const split = Math.max(project.name.lastIndexOf(" ") + 1, project.name.search(/[a-z][A-Z]/) + 1);

  return (
    <article className="build-page">
      <ProjectFrame slug={slug}>
        <div className="project-paper" aria-hidden="true" />
      </ProjectFrame>
      <div className="build-sheet">
        <BackToWork />
        <header className="build-intro">
          <div>
            <p className="build-occasion">{story.occasion ?? project.kind}</p>
            <h1>{project.name.slice(0, split)}<em>{project.name.slice(split)}</em></h1>
            <p className="build-lead">{story.lead}</p>
            <h2>The problem</h2>
            <p>{story.problem}</p>
            <div className="build-actions">
              {project.live && <LiveLink href={project.live} name={project.name} label={project.liveLabel} />}
              <CodeLink href={project.code} name={project.name} />
            </div>
            {project.liveNote && <p className="build-note">{project.liveNote}</p>}
          </div>
          <BuildPhoto slug={slug} name={project.name} photo={story.photo} />
        </header>
        <Walkthrough steps={story.steps} />
        <div className="build-notes">
          <section>
            <h2>{story.noteTitle}</h2>
            <p>{story.note}</p>
          </section>
          <section>
            <h2>Built with</h2>
            <ul>{project.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
            <ArtImage src="/art/kitten-books.webp" width={460} height={320} alt="" />
          </section>
        </div>
        <BackToWork />
      </div>
    </article>
  );
}
