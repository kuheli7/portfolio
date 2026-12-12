import { caseStudies } from "@/data/projects";

const lines = [
  { text: "economics", x: 34, y: 34, delay: 1.0 },
  { text: "+ code", x: 8, y: 78, delay: 1.45 },
];

export function Hero() {
  return (
    <section className="hero wrap enter" aria-labelledby="hero-title">
      <div className="hero__top">
        <div>
          <p className="hero__intro label">
            <span className="dash" aria-hidden="true" />
            Kuheli Begum · full-stack and backend developer
          </p>
          <h1 id="hero-title" className="display">
            <span className="line">
              <span>I build software</span>
            </span>
            <span className="line">
              <span>
                that <span className="mark-hl">adds up</span>.
              </span>
            </span>
          </h1>
        </div>

        {/* The whole story as a sum, written in pen */}
        <div className="hero__sum" aria-hidden="true">
          <svg viewBox="0 0 230 168">
            {lines.map((l) => (
              <text key={l.text} x={l.x} y={l.y} fontSize="30" style={{ animationDelay: `${l.delay}s` }}>
                {l.text}
              </text>
            ))}
            <path
              className="stroke"
              d="M6 100c40-2.6 98-3.8 168-1.8"
              fill="none"
              stroke="var(--pen)"
              strokeWidth="1.8"
              strokeLinecap="round"
              style={{ animationDelay: "1.85s" }}
            />
            <text x="22" y="142" fontSize="30" style={{ animationDelay: "2.15s" }}>
              = hi, I’m Kuheli
            </text>
          </svg>
        </div>
      </div>

      <div className="hero__bottom">
        <p>
          <strong>MCA at CHRIST University, Bengaluru</strong>, after five years of economics. I build backends, data tools and the
          odd interface, and I check that the numbers in them are right.
        </p>
        <p>
          <span className="label">Latest</span>
          <br />
          3rd place at Apify’s AI Tools that Earn, Bengaluru, November 2026, for{" "}
          <a className="ink-link ink-link--dotted ink-link--inline" href="#work-app-review-battlecard">
            {caseStudies[1].name}
          </a>
          .
        </p>
        <div className="hero__actions">
          <a className="btn btn--solid" href="#work">
            See my work <span className="arrow" aria-hidden="true">↓</span>
          </a>
          <a className="btn btn--line" href="#contact">
            Email me
          </a>
        </div>
      </div>
    </section>
  );
}
