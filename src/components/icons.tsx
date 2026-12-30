import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

// Meow Hub and Lucide use a 24px grid. Brand marks are from Simple Icons.
function Stroke({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function MoonIcon() {
  return <Stroke><path d="M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z" /></Stroke>;
}

export function SunIcon() {
  return (
    <Stroke>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
    </Stroke>
  );
}

export function GitHubIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </Stroke>
  );
}

export function FileIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </Stroke>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </Stroke>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </Stroke>
  );
}

export function ExternalIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </Stroke>
  );
}

export function ChevronIcon(props: IconProps) {
  return <Stroke {...props}><path d="m9.5 6 6 6-6 6" /></Stroke>;
}

export function PlayIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M9 6.5v11l8.5-5.5z" />
    </Stroke>
  );
}

export function PauseIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M9 6.5v11M15 6.5v11" />
    </Stroke>
  );
}

export function CopyIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <rect width="14" height="14" x="8" y="8" rx="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </Stroke>
  );
}

export function MicIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <rect x="9" y="2" width="6" height="12" rx="3" />
      <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
      <path d="M12 18v4" />
    </Stroke>
  );
}

export function HeartIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 5.3 3.2 1.7-2 3.2-3.2 5.3-3.2 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21Z" />
    </svg>
  );
}


export function HomeIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M3.5 11.2 12 4l8.5 7.2M5.8 9.6V20h12.4V9.6M9.8 20v-5.4h4.4V20" />
    </Stroke>
  );
}

export function WorkIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <rect x="3" y="7.5" width="18" height="12.5" rx="2.8" />
      <path d="M8.8 7.5V6a2 2 0 0 1 2-2h2.4a2 2 0 0 1 2 2v1.5M3 12.5c5.6 2.7 12.4 2.7 18 0M12 13.5v1.6" />
    </Stroke>
  );
}

export function GameIcon() {
  return (
    <Stroke>
      <path d="M7.2 5.8h9.6c2.1 0 3.4 1.6 3.9 4l1.3 6.4c.6 3-2.2 4.1-4.1 2l-2.5-2.8H8.6l-2.5 2.8c-1.9 2.1-4.7 1-4.1-2l1.3-6.4c.5-2.4 1.8-4 3.9-4Z" />
      <path d="M6 10.6h4m-2-2v4m7.2-1h.1m2.2-2.3h.1" />
    </Stroke>
  );
}

export function PenIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="m12 2 9 10-6 7v3H9v-3l-6-7ZM9 19h6m-3 0v-6" />
      <circle cx="12" cy="11.5" r="1.4" />
    </Stroke>
  );
}

export function PersonIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <circle cx="12" cy="7" r="5" />
      <path d="M3 20c0-10 18-10 18 0q0 2-2 2H5q-2 0-2-2Z" />
    </Stroke>
  );
}
