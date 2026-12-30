import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { LumiSection } from "@/components/LumiSection";
import { ProjectRing } from "@/components/ProjectRing";
import { ProjectLink } from "@/components/ProjectTransition";
import { ArtImage } from "@/components/Theme";
import { ArrowRightIcon } from "@/components/icons";
import { CodeLink, LiveLink } from "@/components/ui";
import { caseStudies, designSites, type CaseStudy } from "@/data/projects";
import { profile } from "@/data/profile";
import { homeFacts } from "@/data/story";
import "./home.css";

function ProjectCard({ project }: { project: CaseStudy }) {
  const { media, name, slug, stamp, tagline, stack, code, live, liveLabel } = project;
  const preview = media.kind === "voicenav"
    ? { src: "/media/voicenav-poster.webp", alt: "VoiceNav finding the cheapest water bottle by voice" }
    : media.kind === "video" ? { src: media.poster, alt: media.label } : media;

  return (
    <>
      <ProjectLink slug={slug} name={name} cover />
      <Image className="ring-print" src={preview.src} alt={preview.alt}
        width={960} height={600} draggable={false} unoptimized />
      <div className="ring-copy">
        <span className="ring-stamp" aria-hidden="true">
          <svg viewBox="0 0 50 35" fill="none" stroke="currentColor" strokeWidth="1.6">
            {[5, 12, 19, 26].map(y => <path key={y} d={`M0 ${y} q12 -6 24 0 t24 0`} />)}
          </svg>
          <Image src={`/art/stamp-${stamp}.webp`} width={220} height={260} alt="" draggable={false} unoptimized />
        </span>
        <h3>{name}</h3>
        <p>{tagline}</p>
        <ul aria-label="Built with">
          {stack.slice(0, 4).map(tag => (
            <li key={tag}>{tag === "Chrome extension (MV3)" ? "Chrome MV3" : tag}</li>
          ))}
        </ul>
      </div>
      <div className="ring-links">
        <ProjectLink slug={slug} name={name} primary />
        <CodeLink href={code} name={name} />
        {live && <LiveLink href={live} name={name} label={liveLabel?.replace(/^On /, "")} />}
      </div>
    </>
  );
}

function DesignWall() {
  return (
    <section id="designs" className="home-section" aria-labelledby="designs-title">
      <header>
        <h2 id="designs-title">Designs</h2>
        <span className="home-rule" aria-hidden="true" />
        <Link className="home-all" href="/designs">See all designs <ArrowRightIcon /></Link>
      </header>
      <ul className="home-wall">
        {designSites.map(({ id, name, portrait, live }, index) => (
          <li key={id}>
            <a href={live} aria-label={`Live site for ${name}`}>
              <span className="home-frame">
                <ArtImage className="home-portrait" src={portrait} alt="" width={600} height={800} />
                {/* The night flowers on these frames, in both themes (owner, 30 Dec 2026) */}
                <Image className="home-arch" src={`/art/night/frame-dome-${index % 2 ? "lilac" : "pink"}.webp`}
                  alt="" width={780} height={1300} unoptimized />
              </span>
              <span className="home-plaque">{name}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function HomeAbout() {
  return (
    <section id="about" className="home-section" aria-labelledby="about-title">
      <header>
        <h2 id="about-title">About me</h2>
        <span className="home-rule" aria-hidden="true" />
      </header>
      <div className="home-bio">
        <ArtImage src="/art/kitten-books.webp" alt="" width={840} height={630} />
        <div>
          <h3>I’m {profile.name}</h3>
          <dl>
            {homeFacts.map(({ label, value }) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <div className="home-actions">
            <a className="button primary" href={profile.resume} target="_blank" rel="noopener">Résumé</a>
            <Link className="button" id="contact" href="/contact">Say hello <ArrowRightIcon /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <div className="home-gallery">
        <ProjectRing projects={caseStudies.map(project => ({
          slug: project.slug,
          name: project.name,
          card: <ProjectCard project={project} />,
        }))} />
        <DesignWall />
        <LumiSection />
        <HomeAbout />
      </div>
    </>
  );
}
