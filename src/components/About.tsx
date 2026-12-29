"use client";

import { useState, type KeyboardEvent } from "react";
import { intro, story } from "@/data/story";
import { TagList } from "./ui";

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

const awards: Entry[] = [
  { title: "3rd place, AI Tools that Earn", place: "Apify, Bengaluru", when: "Nov 2026" },
  { title: "Joint 4th (top 5 PRs), Talk-N-Ops AI Buildathon", place: "Nasiko Labs × Paytm, team of 2", when: "Nov 2026" },
  { title: "2nd place, UI/UX Design Competition", place: "Revelations", when: "2026" },
  {
    title: "3rd place, Coding and Debugging Competition",
    place: "SHELLS 2026, Kristu Jayanti (Deemed to be University)",
    when: "Feb 2026",
  },
];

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

const tabs = ["Story", "Tools", "Awards", "Education"];

export function About() {
  const [active, setActive] = useState(0);
  const [showAll, setShowAll] = useState(false);

  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    let target = active;
    switch (event.key) {
      case "ArrowLeft": target = (active + tabs.length - 1) % tabs.length; break;
      case "ArrowRight": target = (active + 1) % tabs.length; break;
      case "Home": target = 0; break;
      case "End": target = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setActive(target);
    document.getElementById(`tab-${target}`)?.focus();
  }

  const panels = [
    <div className="space-y-3" key="story">
      <h2>From economics to software</h2>
      {story.map(line => <p key={line}>{line}</p>)}
      <Timeline title="Experience" entries={experience} />
    </div>,
    <dl key="tools" className="divide-y divide-line">
      {skills.map(({ group, items }) => (
        <div key={group} className="grid gap-2 py-4 first:pt-0 last:pb-0">
          <dt className="text-ink">{group}</dt>
          <dd><TagList label={group} tags={items} /></dd>
        </div>
      ))}
    </dl>,
    <div key="awards">
      <Timeline title="Awards" entries={showAll ? awards : awards.slice(0, 5)} />
      {awards.length > 5 && (
        <button className="button mt-4" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
          {showAll ? "Show less" : "Show all"}
        </button>
      )}
    </div>,
    <div key="education" className="space-y-6">
      <Timeline title="Education" entries={education} />
      <Timeline title="Certifications" entries={certifications} />
      <Timeline title="Leadership" entries={leadership} />
    </div>,
  ];

  return (
    <>
      <p className="max-w-3xl">{intro}</p>
      <div role="tablist" aria-label="About Kuheli" className="pills">
        {tabs.map((label, index) => (
          <button key={label} role="tab" id={`tab-${index}`} aria-controls={`panel-${index}`}
            aria-selected={active === index} tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)} onKeyDown={navigate}>
            {label}
          </button>
        ))}
      </div>
      {panels.map((panel, index) => (
        <div key={tabs[index]} role="tabpanel" tabIndex={0} hidden={active !== index}
          className="card p-5 sm:p-7" id={`panel-${index}`} aria-labelledby={`tab-${index}`}>
          {panel}
        </div>
      ))}
    </>
  );
}

function Timeline({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <section className="not-first:pt-3">
      <h2 className="mb-3 text-xl">{title}</h2>
      <ul className="divide-y divide-line">
        {entries.map(entry => (
          <li key={entry.title} className="py-3 first:pt-0 last:pb-0">
            <p className="font-medium text-ink">{entry.title}</p>
            <p className="text-[15px]">{entry.place} · {entry.when}</p>
            {entry.detail && <p className="text-sm text-btn">{entry.detail}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
