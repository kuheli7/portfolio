import type { ReactNode } from "react";

type StaircaseProps = { degrees: ReactNode; children: ReactNode };

export function Staircase({ degrees, children }: StaircaseProps) {
  return (
    <div className="education">
      <section className="degrees">
        <h2 className="sr-only">Education</h2>
        <div className="staircase" aria-hidden="true">
          <svg className="degree-trails" viewBox="0 0 1672 941" preserveAspectRatio="none">
            <path fill="none" stroke="currentColor" strokeWidth="2.6" strokeDasharray="1 8 0 6" strokeLinecap="round"
              d="M749 195C921 87 1181 148 1128 237S1026 177 1143 241Q1272 343 1365 339M632 426C234 473 398 587 422 524M920 658C1096 539 1352 707 1034 794" />
            {[[965, 139], [1230, 301], [515, 444], [1070, 621], [1181, 703]].map(([x, y]) => (
              <path key={x} fill="currentColor" transform={`translate(${x} ${y})`} d="M0 -11Q1 -1 10 0Q1 1 0 11Q-1 1 -10 0Q-1 -1 0 -11" />
            ))}
          </svg>
          <div className="treads" />
        </div>
        {degrees}
      </section>
      <div className="descent">
        {children}
        <div className="cloud-stop" aria-hidden="true">
          <div className="play-cloud"><i /><i /></div>
        </div>
        <div className="pond-stop" aria-hidden="true">
          <div className="pond-paint"><canvas className="pond-water" /></div>
          <div className="flotilla">
            <div className="moon-boat"><i /></div>
          </div>
        </div>
        <div className="yarn-game" aria-hidden="true">
          <svg width="100%" height="100%"><path /></svg>
          <div className="wool" />
        </div>
      </div>
    </div>
  );
}
