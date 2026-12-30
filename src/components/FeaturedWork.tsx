import Image from "next/image";
import { caseStudies } from "@/data/projects";
import { ArtImage } from "./Theme";
import { ProjectFrame, ProjectLink } from "./ProjectTransition";
import { MountedPreview } from "./ProjectMedia";
import { CodeLink, LiveLink } from "./ui";

const rows = [caseStudies.slice(0, 2), caseStudies.slice(2, 3), caseStudies.slice(3)];
const curve = "M0 2 Q112 59 335 54 T660 46 T985 54 Q1208 59 1320 2";

function FairyLights() {
  return (
    <svg className="twine" aria-hidden="true" viewBox="0 0 1320 68" preserveAspectRatio="none">
      <path d={curve} />
      <path className="bulbs" d={curve} strokeLinecap="round" strokeDasharray=".1 89" strokeDashoffset="-35" />
    </svg>
  );
}

export function FeaturedWork() {
  return (
    <section className="postcards" aria-label="Featured projects">
      {rows.map(projects => (
        <div className="postcard-row" key={projects[0].slug}>
          <FairyLights />
          {projects.length === 1 && (
            <div className="postcard-friends" aria-hidden="true">
              <span><ArtImage src="/art/starhug.webp" width={760} height={566} alt="" /></span>
              <ArtImage src="/art/whale-small.webp" width={800} height={640} alt="" />
            </div>
          )}
          {projects.map(project => (
            <ProjectFrame key={project.slug} slug={project.slug}>
              <article className="postcard">
                <ProjectLink name={project.name} slug={project.slug} cover />
                <FairyLights />
                <span className="pegs" aria-hidden="true" />
                <div className="postcard-print">
                  <MountedPreview media={project.media} />
                  {project.liveNote && <p>{project.liveNote}</p>}
                </div>
                <div className="postcard-copy">
                  <div className="postmark" aria-hidden="true">
                    <svg viewBox="0 0 50 35" fill="none" stroke="currentColor">
                      {[5, 12, 19, 26].map(y => <path key={y} d={`M0 ${y} q12 -6 24 0 t24 0`} />)}
                    </svg>
                    <Image src={`/art/stamp-${project.stamp}.webp`} width={220} height={260} alt="" unoptimized />
                  </div>
                  <h2>{project.name}</h2>
                  <p>{project.tagline}</p>
                  <p className="postcard-tags">{project.stack.slice(0, 3).join(" · ")}</p>
                  <div className="postcard-links">
                    <ProjectLink name={project.name} slug={project.slug} label="More" />
                    <CodeLink href={project.code} name={project.name} />
                    {project.live && <LiveLink href={project.live} name={project.name} label={project.liveLabel?.replace(/^On /, "")} />}
                  </div>
                </div>
              </article>
            </ProjectFrame>
          ))}
        </div>
      ))}
    </section>
  );
}
