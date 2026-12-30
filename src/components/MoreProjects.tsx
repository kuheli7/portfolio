"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import { profile } from "@/data/profile";
import { smallProjects } from "@/data/projects";
import { ArrowRightIcon, GitHubIcon, PauseIcon, PlayIcon } from "./icons";
import { ProjectFrame, ProjectLink } from "./ProjectTransition";
import { ArtImage, useTheme } from "./Theme";

// These four have a softer morning painting for the light theme; night keeps the original.
const nightPreviews = new Set(["model-switch", "hubspot-etl", "sales-pulse", "dsa"]);

const filters = ["All", "Web", "AI", "Data", "Games"];
const defaults = { category: "All", query: "", paused: false };

// Read this gallery entry on mount. Work remounts on a history traversal.
const subscribe = () => () => {};
const savedFilters = (): typeof defaults => history.state?.buildFilters ?? defaults;

export function MoreProjects() {
  const restored = useSyncExternalStore(subscribe, savedFilters, () => defaults);
  const [selection, setSelection] = useState<typeof defaults | null>(null);
  const { category, query, paused } = selection ?? restored;
  const theme = useTheme();
  const search = query.trim().toLowerCase();
  const results = smallProjects.filter(project =>
    (category === "All" || project.categories.includes(category)) &&
    [project.name, project.caption, project.line, ...project.stack].join(" ").toLowerCase().includes(search)
  );

  return (
    <section aria-labelledby="more-title" className="smaller-builds">
      <h2 id="more-title">
        <span className="sr-only">Smaller builds</span>
        <ArtImage src="/art/builds-title.webp" alt="" width={1800} height={400} />
      </h2>
      <div className="build-tools">
        <div role="group" aria-label="Filter builds">
          {filters.map(filter => (
            <button key={filter} aria-pressed={category === filter} onClick={() => setSelection({ category: filter, query, paused })}>
              {filter === "All" ? `All ${smallProjects.length}` : filter}
            </button>
          ))}
        </div>
        <div className="build-search">
          <label>
            <span className="sr-only">Search builds</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
            </svg>
            <input type="search" placeholder="Search builds" value={query}
              onChange={event => setSelection({ category, query: event.target.value, paused })} />
          </label>
          <button className="build-playback" onClick={() => setSelection({ category, query, paused: !paused })}
            title={paused ? "Play previews" : "Pause previews"} aria-label={paused ? "Play previews" : "Pause previews"}>
            {paused ? <PlayIcon /> : <PauseIcon />}
          </button>
        </div>
      </div>
      <p role="status" aria-live="polite" className={results.length ? "sr-only" : "build-empty"}>
        {results.length ? `${results.length} ${results.length === 1 ? "build" : "builds"}` : "No builds match"}
      </p>
      <ul className="build-grid">
        {results.map(project => {
          const path = theme === "dark" && nightPreviews.has(project.stamp) ? `/media/builds/night/${project.stamp}` : `/media/builds/${project.stamp}`;
          return (
            <li key={project.stamp}>
              <ProjectFrame slug={project.stamp}>
                <article className="build-card" data-build={project.stamp}>
                  <picture key={path}>
                    {!paused && <source media="(prefers-reduced-motion: no-preference)" srcSet={`${path}-scroll.webp`} />}
                    <Image src={`${path}-poster.webp`} width={480} height={240} alt="" unoptimized />
                  </picture>
                  <div className="build-copy">
                    <h3><ProjectLink slug={project.stamp} name={project.name} build={{ category, query, paused }} /></h3>
                    <p>{project.caption}</p>
                  </div>
                </article>
              </ProjectFrame>
            </li>
          );
        })}
      </ul>
      <a className="build-github" href={profile.github}>
        <GitHubIcon /> Everything else is on GitHub <span>github.com/kuheli7</span> <ArrowRightIcon />
      </a>
    </section>
  );
}
