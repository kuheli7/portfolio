import { designSites } from "@/data/projects";
import { ScrollPreview } from "./ScrollPreview";
import { CodeLink, LiveLink, TagList, Window } from "./ui";

export function Designs() {
  return (
    <ul className="design-grid">
      {designSites.map(site => (
        <li key={site.name} id={site.id} className="card card-hover p-4">
          <Window>
            <ScrollPreview
              alt={site.desktop.alt ?? `Homepage preview of ${site.name}`}
              still={site.desktop.src}
              animated={site.scroll}
              width={site.desktop.width}
              height={site.desktop.height}
            />
          </Window>
          <h2 className="mt-4 text-[19px]">{site.name}</h2>
          <p className="mt-1 text-[15px]">{site.tagline}</p>
          <details className="text-sm">
            <summary className="w-fit cursor-pointer py-3 text-btn">Details</summary>
            <div className="mb-4 space-y-3">
              <p>{site.summary}</p>
              {site.stack && <TagList tags={site.stack} />}
            </div>
          </details>
          <div className="flex flex-wrap gap-2">
            <LiveLink href={site.live} name={site.name} label="Visit" />
            <CodeLink href={site.code} name={site.name} />
          </div>
        </li>
      ))}
    </ul>
  );
}
