"use client";

import { useShown } from "./useShown";

// A drawn stand-in for VoiceNav (real captures would show personal info): a spoken command, a page of results,
// and the cheapest one picked. Rules → resolver → local LLM is the real order of the pipeline.
export function VoiceNavArt() {
  const [ref, shown] = useShown<HTMLDivElement>(0.35);
  const rows = [
    { price: "₹1,299", pick: false },
    { price: "₹849", pick: true },
    { price: "₹1,560", pick: false },
  ];
  return (
    <div ref={ref} className="frame frame--16x10 frame--hover" role="img" aria-label="Illustration: someone says “open the cheapest one”, and VoiceNav picks the ₹849 result from a list of three">
      <div className="vn" data-playing={shown}>
        <div className="vn__say">
          <span className="vn__mic" />
          <span className="vn__typed">“open the cheapest one”</span>
        </div>
        <div className="vn__list">
          {rows.map((row) => (
            <div className="vn__row" key={row.price}>
              <span className="vn__thumb" />
              <span className="vn__name">
                <span />
                <span />
              </span>
              <span className="vn__price">{row.price}</span>
              {row.pick && (
                <>
                  <span className="vn__ring" />
                  <svg className="vn__cursor" viewBox="0 0 20 20">
                    <path d="M4 2l12 8-5.2 1.2L8.6 17z" fill="var(--ink)" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
                  </svg>
                </>
              )}
            </div>
          ))}
        </div>
        <div className="vn__pipe">
          <b>rules</b>→<b>resolver</b>→<b>local LLM</b>→ click
        </div>
      </div>
    </div>
  );
}
