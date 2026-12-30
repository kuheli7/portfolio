import { ExternalIcon, HomeIcon } from "./icons";
import { LumiFloat } from "./LumiFloat";
import "@/app/lumi.css";

const site = "https://kuheli7.github.io/lumi-baby-moth/";

function LumiLinks() {
  return (
    <div className="lumi-links">
      <a className="button primary" href={site} target="_blank" rel="noopener noreferrer">
        Say hi to Lumi <ExternalIcon aria-hidden="true" />
      </a>
      <a className="lumi-door" href={site + "#attic2"} target="_blank" rel="noopener noreferrer"
        aria-label="Visit my home, Lumi’s attic (opens in a new tab)">
        <HomeIcon aria-hidden="true" /> Visit my home
      </a>
    </div>
  );
}

export function LumiSection() {
  return (
    <section id="fun" className="home-section" aria-labelledby="fun-title">
      <div className="lumi-sky" aria-hidden="true">
        <span className="lumi-wisteria" />
      </div>
      <header>
        <h2 id="fun-title">Just for fun</h2>
        <span className="home-rule" aria-hidden="true" />
      </header>
      <article className="lumi-book">
        <span className="lumi-corners" aria-hidden="true" />
        <span className="lumi-corners lumi-corners-right" aria-hidden="true" />
        <LumiFloat links={<LumiLinks />}>
          <p className="lumi-meta">haX.baby hackathon <span>•</span><span>·</span> October 2026</p>
          <h3>Lumi’s Night Shift</h3>
          <p>
            Lumi is a marshmallow-sized baby moth who starts a new hobby every night and never finishes any.
          </p>
          <p>
            I built Lumi’s homepage with a chat, a 3D attic, a <span className="whitespace-nowrap">mini-game</span> and a guestbook.
          </p>
        </LumiFloat>
      </article>
    </section>
  );
}
