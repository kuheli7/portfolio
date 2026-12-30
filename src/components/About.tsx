"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { intro, story } from "@/data/story";
import { TagList } from "./ui";
import { Staircase } from "./Staircase";
import { ArtImage, useTheme } from "./Theme";
import { WorkIcon } from "./icons";
import { AboutWalk } from "./AboutWalk";
import type { createWalk } from "./aboutMotion";

const skills = [
  { group: "Languages", items: ["Java", "Python", "JavaScript", "TypeScript", "C"] },
  { group: "Full stack", items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS", "Node.js", "Express", "FastAPI", "Flask", "REST APIs"] },
  { group: "Cloud and DevOps", items: ["AWS (Lambda, S3)", "Docker", "GitHub Actions", "Git"] },
  { group: "Data and AI", items: ["PostgreSQL", "MongoDB", "MySQL", "pandas", "scikit-learn", "LightGBM", "SHAP", "Ollama (local LLMs)"] },
];

type Entry = { title: string; place: string; when: string; detail?: string };

const experience: Entry[] = [
  { title: "Back End Developer Intern", place: "Springer Capital · remote, part-time", when: "Oct 2026 – present" },
];

const education: Entry[] = [
  {
    title: "Master of Computer Applications (MCA)",
    place: "CHRIST (Deemed to be University), Bengaluru",
    when: "2025 – 2027",
    detail: "CGPA 9.2 / 10 so far",
  },
  {
    title: "M.A. Economics",
    place: "Visva-Bharati University, West Bengal",
    when: "2023 – 2025",
    detail: "CGPA 8.8 / 10 · 2nd rank in the department",
  },
  {
    title: "B.A. (Honours) Economics",
    place: "Visva-Bharati University, West Bengal",
    when: "2020 – 2023",
    detail: "CGPA 8.4 / 10 · 3rd rank in the department",
  },
];

const awards = [
  { badge: "ai-tools", rank: "3rd", title: "AI Tools that Earn", place: "Apify, Bengaluru", when: "Nov 2026" },
  { badge: "talk-n-ops", rank: "Joint 4th", title: "Talk-N-Ops AI Buildathon", place: "Nasiko Labs × Paytm, team of 2 · top 5 PRs", when: "Nov 2026" },
  { badge: "uiux", rank: "2nd", title: "UI/UX Design Competition", place: "Revelations", when: "2026" },
  {
    badge: "coding",
    rank: "3rd",
    title: "Coding and Debugging Competition",
    place: "SHELLS 2026, Kristu Jayanti (Deemed to be University)",
    when: "Feb 2026",
  },
] as const;

function AwardBadge({ badge }: { badge: typeof awards[number]["badge"] }) {
  const theme = useTheme();
  if (theme !== "light") {
    return <ArtImage className="award-badge" src={`/art/badge-${badge}.webp`} alt="" width={260} height={260} />;
  }

  // Square viewports into the original 1576 × 1044 illustration.
  const view = {
    "ai-tools": "36 0 500 500",
    "talk-n-ops": "840 524 500 500",
    uiux: "1056 6 500 500",
    coding: "241 518 500 500",
  };
  return (
    <svg className="award-badge" aria-hidden="true" viewBox={view[badge]} overflow="hidden">
      <image href="/art/awards-daylight.webp" width={1576} height={1044} />
    </svg>
  );
}

const certifications: Entry[] = [
  { title: "AWS Academy Graduate: Cloud Foundations", place: "AWS Academy", when: "2026" },
  { title: "Programming in Java", place: "NPTEL", when: "2025" },
  { title: "Data Analytics with Python", place: "NPTEL", when: "2025" },
  { title: "Intermediate Object-Oriented Programming in Python", place: "DataCamp", when: "2025" },
];

const leadership: Entry[] = [
  { title: "Class Representative, MCA", place: "CHRIST (Deemed to be University)", when: "Aug 2025 – Sep 2026" },
  { title: "Documentation Volunteer", place: "Gateways 2025, CHRIST (Deemed to be University)", when: "2025" },
  { title: "Event Coordinator, Alumni Meet", place: "Visva-Bharati University", when: "2024" },
];

const tabs = [
  { label: "Story", path: "M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14" },
  { label: "Tools", path: "m14 7-9 9a2.1 2.1 0 1 0 3 3l9-9a5 5 0 0 0 5-6l-3 3-2-2 3-3a5 5 0 0 0-6 5ZM9 11 5 7H3L2 4l2-2 3 1v2l4 4m4 4 6 6-3 3-6-6" },
  { label: "Awards", path: "M6 3h12v6a6 6 0 0 1-12 0V3Zm0 2H2v2a5 5 0 0 0 5 5m11-7h4v2a5 5 0 0 1-5 5m-5 3v3m-4 3h8m-7 0 3-3 3 3" },
  { label: "Education", path: "m1 9 11-5 11 5-11 5L1 9Zm4 2v6q7 5 14 0v-6m3-1v6" },
];

function emphasize(text: string, name: string) {
  const index = text.indexOf(name);
  if (index < 0) return text;
  return <>{text.slice(0, index)}<strong>{name}</strong>{text.slice(index + name.length)}</>;
}

export function About() {
  const [active, setActive] = useState(0);

  const ride = useRef<ReturnType<typeof createWalk> | null>(null);

  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    const current = tabs.findIndex((_, i) => event.currentTarget.id === `tab-${i}`);
    let target = current;
    switch (event.key) {
      case "ArrowLeft": target = (current + tabs.length - 1) % tabs.length; break;
      case "ArrowRight": target = (current + 1) % tabs.length; break;
      case "Home": target = 0; break;
      case "End": target = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    ride.current?.select(target);
    document.getElementById(`tab-${target}`)?.focus({ preventScroll: true });
  }

  const panels = [
    <div className="about-story" key="story">
      <h2>From economics to software</h2>
      {story.map(line => <p key={line}>{emphasize(line, "CostLens")}</p>)}
      <Experience />
    </div>,
    <dl key="tools" className="divide-y divide-line">
      {skills.map(({ group, items }) => (
        <div key={group} className="grid gap-2 py-4 first:pt-0 last:pb-0">
          <dt className="text-ink">{group}</dt>
          <dd><TagList label={group} tags={items} /></dd>
        </div>
      ))}
    </dl>,
    <Stationery key="awards" title="Awards">
      {awards.map(award => (
        <li key={award.badge}>
          <AwardBadge badge={award.badge} />
          <div>
            <h3>{award.title}</h3>
            <p>{award.place}</p>
          </div>
          <div className="award-result">
            <strong>{award.rank}{award.rank !== "Joint 4th" && <span className="sr-only"> place</span>}</strong>
            <p>{award.when}</p>
          </div>
        </li>
      ))}
    </Stationery>,
    <Staircase key="education" degrees={
      <ol>
        {education.map(entry => (
          <li className="card" key={entry.title}>
            <div className="about-trim" aria-hidden="true">
              {["tl", "tr", "bl", "br"].map(corner => (
                <ArtImage key={corner} className={corner} src="/art/card-corner.webp" alt="" width={160} height={160} />
              ))}
            </div>
            <span>{entry.when}</span>
            <h3>{entry.title}</h3>
            <p>{entry.place}</p>
            <p>{entry.detail}</p>
            <i className="row-spark" aria-hidden="true" />
          </li>
        ))}
      </ol>
    }>
      <RecordCard title="Certifications" entries={certifications} />
      <RecordCard title="Leadership" entries={leadership} />
    </Staircase>,
  ];

  const sections = panels.map((panel, index) => (
    <div key={tabs[index].label} role="tabpanel" tabIndex={active === index ? 0 : -1}
      aria-hidden={active !== index} inert={active !== index}
      className={index < 2 ? "about-card" : undefined}
      id={`panel-${index}`} aria-labelledby={`tab-${index}`}>
      {index < 2 && (
        <div className="about-trim" aria-hidden="true">
          {["tl", "tr", "bl", "br"].map(corner => (
            <ArtImage key={corner} className={corner} src="/art/card-corner.webp" alt="" width={160} height={160} />
          ))}
          <ArtImage className="bookmark" src="/art/bookmark.webp" alt="" width={70} height={150} />
        </div>
      )}
      {panel}
    </div>
  ));

  return (
    <div className="about-copy">
      <AboutWalk rideRef={ride} onStop={setActive} />
      <div className="about-tour">
        <div className="about-stop">
          <div className="about-heading">
            <h1>
              <span className="sr-only">About</span>
              <ArtImage src="/art/about-title.webp" alt="" width={1800} height={320} loading="eager" />
              <svg className="about-stars" viewBox="0 0 92 60" aria-hidden="true">
                <path d="m7 52 10-21 40-15 28-9" fill="none" stroke="currentColor" strokeWidth=".7" />
                <path fill="currentColor" d="m7 48 1 3 3 1-3 1-1 3-1-3-3-1 3-1Zm10-22 1 4 4 1-4 1-1 4-1-4-4-1 4-1Zm68-24 1 4 4 1-4 1-1 4-1-4-4-1 4-1Z" />
                <circle cx="57" cy="16" r="1.6" fill="currentColor" />
              </svg>
            </h1>
            <p className="about-intro">{emphasize(intro, "Kuheli Begum")}</p>
            <div role="tablist" aria-label="About Kuheli" className="pills">
              {tabs.map(({ label, path }, index) => (
                <button key={label} role="tab" id={`tab-${index}`} aria-controls={`panel-${index}`}
                  aria-selected={active === index} tabIndex={active === index ? 0 : -1}
                  onClick={() => ride.current?.select(index)} onKeyDown={navigate}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7}
                    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={path} />
                  </svg>
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="about-panels">{sections.slice(0, 3)}</div>
        </div>
      </div>
      {sections[3]}
    </div>
  );
}

function GoldStar() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="gold-star">
      <path d="M10 1Q11 9 19 10Q11 11 10 19Q9 11 1 10Q9 9 10 1Z"
        fill="#fff1bb" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" />
    </svg>
  );
}

function Stationery({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="about-stationery">
      <div className="stationery-trim" aria-hidden="true">
        <ArtImage src="/art/stationery-sprig.webp" alt="" width={432} height={348} />
        <ArtImage src="/art/stationery-sprig.webp" alt="" width={432} height={348} />
        <span className="stationery-ribbon"><GoldStar /></span>
      </div>
      <h2><GoldStar />{title}<GoldStar /></h2>
      <ul>{children}</ul>
    </section>
  );
}

function RecordCard({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <Stationery title={title}>
      {entries.map(entry => (
        <li key={entry.title}>
          <GoldStar />
          <div>
            <h3>{entry.title}</h3>
            <p>{entry.place}</p>
          </div>
          <span className="record-date">{entry.when}</span>
          <i className="row-spark" aria-hidden="true" />
        </li>
      ))}
    </Stationery>
  );
}

function Experience() {
  return (
    <section className="about-timeline">
      <h2><WorkIcon />Experience<span aria-hidden="true" /></h2>
      <ul className="divide-y divide-line">
        {experience.map(entry => (
          <li key={entry.title} className="py-3 first:pt-0 last:pb-0">
            <p className="font-semibold text-ink">{entry.title}</p>
            <p>{entry.place} · <span className="inline-block">{entry.when}</span></p>
            {entry.detail && <p className="text-sm text-btn">{entry.detail}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
