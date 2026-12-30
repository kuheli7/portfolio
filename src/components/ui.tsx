import { ArtImage } from "@/components/Theme";
import type { ReactNode } from "react";
import { ExternalIcon, GitHubIcon } from "./icons";

export function PageTitle({ title, art }: { title: string; art: string }) {
  return (
    <header className="page-title">
      <h1>{title}</h1>
      <ArtImage src={`/art/${art}.webp`} alt="" width={art === "quill" ? 116 : 52} height={48}
        className="h-12 object-contain" loading="eager" />
    </header>
  );
}

export function TagList({ tags, label = "Built with" }: { tags: string[]; label?: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li key={tag} className="rounded-full bg-lilac px-2.5 py-0.5 text-sm">
          {tag}
        </li>
      ))}
    </ul>
  );
}

export function CodeLink({ href, name }: { href: string; name: string }) {
  return (
    <a href={href} className="button">
      <GitHubIcon /> Code<span className="sr-only"> for {name} on GitHub</span>
    </a>
  );
}

export function LiveLink({ href, name, label = "Live demo" }: { href: string; name: string; label?: string }) {
  return (
    <a href={href} className="button">
      <ExternalIcon /> {label}
      <span className="sr-only"> of {name}</span>
    </a>
  );
}

// The little three-dot browser window that frames every demo
export function Window({ label, children, className = "" }: { label?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`window ${className}`}>
      <div className="window-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        {label && <span className="ml-auto truncate pl-2">{label}</span>}
      </div>
      {children}
    </div>
  );
}
