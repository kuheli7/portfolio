"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLayoutEffect, useRef, ViewTransition, type ReactNode } from "react";
import { ExternalIcon } from "./icons";
import { useReducedMotion } from "./useReducedMotion";

export function ProjectFrame({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <ViewTransition name={`project-${slug}`} default="none"
      share={{ "project-open": "project-frame", default: "none" }}>
      {children}
    </ViewTransition>
  );
}

// Give both renderers the same starting pose. A uniform cover scale keeps the
// artwork proportional and pushes the rounded corners just outside the screen.
function measure(frame: HTMLElement) {
  const rect = frame.getBoundingClientRect();
  const style = getComputedStyle(frame);
  const width = parseFloat(style.width);
  const height = parseFloat(style.height);
  const x = rect.left + (rect.width - width) / 2;
  const y = rect.top + (rect.height - height) / 2;
  const rotation = frame.classList.contains("postcard") ? style.transform : "none";
  const scale = Math.max(innerWidth / width, innerHeight / height) * 1.05;
  const root = document.documentElement.style;
  root.setProperty("--frame-width", `${width}px`);
  root.setProperty("--frame-height", `${height}px`);
  root.setProperty("--frame-radius", style.borderTopLeftRadius);
  root.setProperty("--frame-start", `translate(${x}px, ${y}px) ${rotation === "none" ? "" : rotation}`);
  root.setProperty("--frame-end", `translate(${(innerWidth - width) / 2}px, ${(innerHeight - height) / 2}px) scale(${scale})`);
}

function supportsMorph() {
  return typeof document.startViewTransition === "function" &&
    CSS.supports("view-transition-class: project-frame") &&
    CSS.supports("selector(:active-view-transition-type(project-open))");
}

function cardOverlay(frame: HTMLElement) {
  const overlay = document.createElement("div");
  overlay.className = "project-flip";
  overlay.inert = true;
  // Keep the gallery's inherited colours and row-specific styles without
  // copying hundreds of computed properties for every node on the main thread.
  const context = document.createElement("div");
  const ring = frame.closest(".ring-orbit");
  context.className = ring ? "home-gallery" : "work-page";
  context.style.display = "contents";
  overlay.append(context);
  const parent = ring ?? frame.closest(".postcard-row");
  const holder = parent ? parent.cloneNode(false) as HTMLElement : context;
  if (parent) {
    holder.style.display = "contents";
    if (parent.matches(":nth-child(2)")) context.append(document.createElement("span"));
    context.append(holder);
  }
  if (ring && frame.matches(":nth-child(2)")) holder.append(document.createElement("span"));
  const copy = frame.cloneNode(true) as HTMLElement;
  Object.assign(copy.style, {
    position: "absolute", inset: "0", margin: "0", width: "100%", height: "100%",
    fontSize: getComputedStyle(frame).fontSize, transform: "none", translate: "none", transition: "none",
  });
  holder.append(copy);
  return { overlay, copy };
}

function expandOverlay(frame: HTMLElement, navigate: () => void) {
  if (document.querySelector(".project-flip")) return;
  const { overlay, copy } = cardOverlay(frame);
  document.body.append(overlay);
  copy.animate({ opacity: [1, 0] }, { duration: 510, fill: "forwards" });
  overlay.onanimationend = event => {
    if (event.target === overlay && frame.isConnected && frame.offsetWidth) navigate();
    else if (event.target === overlay) overlay.remove();
  };
}

type Origin = { page: string; href: string; y: number; keyboard: boolean; key?: string };
let opening: Origin | undefined;

function browserHistory() {
  return (window as Window & { navigation?: {
    currentEntry: NavigationHistoryEntry;
    entries(): NavigationHistoryEntry[];
  } }).navigation;
}

// Use the same history traversal as browser Back, including when the reader
// has followed section anchors. Direct visits keep the original Link destination.
export function ProjectBackLink({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  const source = useRef<Origin | undefined>(undefined);
  useLayoutEffect(() => {
    source.current = history.state?.projectFrom;
  }, []);
  return (
    <Link href={href} className={className} onNavigate={event => {
      const origin = source.current ?? history.state?.projectFrom;
      if (!origin || origin.href !== location.pathname) return;
      const nav = browserHistory();
      const entry = nav?.entries().find(item => item.key === origin.key);
      if (nav && (!entry || entry.index >= nav.currentEntry.index)) return;
      event.preventDefault();
      history.go(nav && entry ? entry.index - nav.currentEntry.index : -1);
    }}>{children}</Link>
  );
}

type LinkProps = {
  slug: string;
  name: string;
  primary?: boolean;
  cover?: boolean;
  build?: { category: string; query: string; paused: boolean };
  label?: string;
};

export function ProjectLink({ slug, name, primary, cover, build, label = "Case study" }: LinkProps) {
  const link = useRef<HTMLAnchorElement>(null);
  const router = useRouter();
  const reduced = useReducedMotion();
  const href = build ? `/builds/${slug}` : `/projects/${slug}`;
  const className = build ? "build-link" : cover ? "project-cover" : primary ? "button primary" : "button";
  return (
    <Link href={href} ref={link} className={className}
      tabIndex={cover ? -1 : undefined} aria-hidden={cover}
      transitionTypes={reduced ? undefined : ["project-open"]}
      onNavigate={event => {
        const anchor = link.current;
        const frame = anchor?.closest("article");
        if (!anchor || !frame) return;
        opening = {
          page: location.pathname, href, y: scrollY, keyboard: anchor.matches(":focus-visible"),
          key: browserHistory()?.currentEntry.key,
        };
        history.replaceState({
          ...history.state, projectCard: opening, buildFilters: build,
          featuredSlug: frame.closest(".ring-orbit") ? slug : undefined,
        }, "");
        if (reduced) return;
        measure(frame);
        if (!supportsMorph()) {
          event.preventDefault();
          expandOverlay(frame, () => router.push(href));
        }
      }}>
      {build ? <>{name}<ExternalIcon /></> :
        !cover && <>{label} <ExternalIcon /><span className="sr-only"> about {name}</span></>}
    </Link>
  );
}

// Take the outgoing view before Next swaps routes and the browser restores
// scroll. Its own scrollport also keeps the sticky case-study nav in place.
function keepDetail() {
  const view = document.createElement("div");
  view.className = "project-departure";
  view.inert = true;
  for (const node of document.querySelectorAll("body > :is(.rail, .theme-mobile, main, footer)")) {
    view.append(node.cloneNode(true));
  }
  view.querySelectorAll("[id]").forEach(node => node.removeAttribute("id"));
  document.body.append(view);
  view.scrollTop = scrollY;
  return view;
}

function restoreCard(main: HTMLElement, origin: Origin) {
  const anchor = main.querySelector<HTMLAnchorElement>(`article a[href="${CSS.escape(origin.href)}"]:not(.project-cover)`);
  const frame = anchor?.closest("article");
  if (!anchor || !frame) return;
  window.scrollTo({ top: origin.y, behavior: "instant" });
  if (origin.keyboard || frame.matches(".build-card")) anchor.focus({ preventScroll: true });
  const rect = frame.getBoundingClientRect();
  if (rect.bottom <= 0 || rect.top >= innerHeight) {
    frame.scrollIntoView({ block: "center", behavior: "instant" });
  }
  return frame;
}

function shrink(frame: HTMLElement, view: HTMLElement) {
  measure(frame);
  const { overlay, copy } = cardOverlay(frame);
  overlay.classList.add("project-return");
  document.body.append(overlay);
  const exit = view.animate({ opacity: [1, 0] }, { duration: 125, easing: "ease-out", fill: "both" });
  exit.onfinish = () => view.remove();
  copy.animate({ opacity: [0, 1] }, { delay: 170, duration: 390, easing: "ease-in-out", fill: "both" });
  const settle = overlay.animate({ opacity: [1, 0] }, { delay: 635, duration: 85, fill: "both" });
  settle.onfinish = () => overlay.remove();
  return () => overlay.remove();
}

// History traversals skip React view transitions. Only a matching gallery
// entry gets a reverse flight. Forward, direct links and other routes stay native.
export function ProjectNavigation() {
  const path = usePathname();
  const previous = useRef(path);
  const departure = useRef<HTMLElement | null>(null);
  // Register once, before the router's passive history listener. Installing
  // on the detail route is too late when Next commits during popstate.
  useLayoutEffect(() => {
    function capture(event: PopStateEvent) {
      departure.current?.remove();
      departure.current = null;
      const origin: Origin | undefined = event.state?.projectCard;
      if (origin?.href !== previous.current || origin.page !== location.pathname) return;
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches && supportsMorph()) {
        departure.current = keepDetail();
      }
    }
    window.addEventListener("popstate", capture, true);
    return () => window.removeEventListener("popstate", capture, true);
  }, []);

  useLayoutEffect(() => {
    const from = previous.current;
    previous.current = path;
    const main = document.querySelector("main")!;
    const overlay = document.querySelector(".project-flip:not(.project-return)");
    overlay?.remove();
    const detail = /^\/(projects|builds)\//;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const source = opening;
    opening = undefined;
    const view = departure.current;
    departure.current = null;
    function fade() {
      return main.animate({ opacity: [0, 1] }, { duration: reduced.matches ? 110 : 230, easing: "ease-out" });
    }
    if (detail.test(path)) {
      view?.remove();
      if (source?.page === from && source.href === path) {
        history.replaceState({ ...history.state, projectFrom: source }, "");
      }
      if (overlay) main.classList.add("project-arrival");
      else if (reduced.matches && from !== path) fade();
      return () => main.classList.remove("project-arrival");
    }
    const origin: Origin | undefined = history.state?.projectCard;
    if (origin?.href !== from || origin.page !== path) {
      view?.remove();
      if (detail.test(from) && (path === "/" || path === "/work")) fade();
      return;
    }

    // Begin a fallback fade before the first paint, even if the gallery
    // needs a layout effect to restore its selected card or build filters.
    const fallback = view ? null : fade();
    let clear: (() => void) | undefined;
    const raf = requestAnimationFrame(() => {
      const frame = restoreCard(main, origin);
      if (!view) return;
      if (frame && !reduced.matches) clear = shrink(frame, view);
      else {
        view.remove();
        fade();
      }
    });
    return () => {
      cancelAnimationFrame(raf);
      view?.remove();
      fallback?.cancel();
      clear?.();
    };
  }, [path]);
  return null;
}
