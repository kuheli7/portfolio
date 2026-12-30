import Link from "next/link";
import { ArtImage } from "@/components/Theme";
import { profile } from "@/data/profile";
import { Scene } from "./Scene";

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <Scene />
      <div className="intro">
        <div className="peek">
          <ArtImage src="/art/peek.webp" alt="" width={620} height={532} loading="eager" />
          <ArtImage src="/art/peek-blink.webp" alt="" width={620} height={532} loading="eager" />
        </div>
        <div className="intro-copy">
          <p>Hi, I’m</p>
          <h1 id="hero-title">{profile.name}</h1>
          <p>I build full-stack apps, cloud tools and AI helpers.</p>
        </div>
        <div className="intro-actions">
          <Link className="button primary" href="/work">See my work</Link>
          <a className="button" href={profile.resume} target="_blank" rel="noopener">Résumé</a>
        </div>
      </div>
    </section>
  );
}
