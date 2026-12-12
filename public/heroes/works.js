// The works list, shared by works.html and the bottom of the hero page.
// Put <div class="works" data-works> where it should appear; this fills it in.
(() => {
const root = document.querySelector('[data-works]');
root.insertAdjacentHTML('beforeend', `<div class="wrap">
  <main>
    <section class="intro">
      <div class="intro-text">
        <h1><span class="sr-only">Things I’ve built.</span><span aria-hidden="true">${['Things', 'I’ve'].map((w, j) => `<span class="wd">${[...w].map((ch, i) => `<span class="c" style="--k:${j * 7 + i}">${ch}</span>`).join('')}</span>`).join(' ')} <span class="wd"><em class="grad b">built</em><span class="c" style="--k:16">.</span></span></span></h1>
        <p class="lede">AI tools, full-stack apps, a few shop sites and one very small moth.</p>
        <div class="filters" role="group" aria-label="Filter projects" id="filters"></div>
      </div>
      <div class="world" id="world" aria-label="All projects, turning. Drag to spin, tap one to jump to it."><div class="world-tilt"><div class="world-track" aria-hidden="true"></div><div class="world-band" id="band"></div></div><p class="world-cap" id="worldCap" aria-live="polite"></p></div>
    </section>

    <section class="group" data-group="studies">
      <div class="group-head"><h2>Case studies</h2></div>
      <div id="studies"></div>
    </section>

    <section class="group" data-group="builds">
      <div class="group-head"><h2>More builds</h2><p>hackathons, team work, smaller apps</p></div>
      <div class="grid" id="builds"></div>
    </section>

    <section class="group" data-group="design">
      <div class="group-head"><h2>Design previews</h2><p>shop and brand sites, design first</p></div>
      <div class="sites" id="design"></div>
    </section>

    <section class="group" data-group="fun">
      <div class="group-head"><h2>Just for fun</h2><p>a small world</p></div>
      <div id="fun"></div>
    </section>

    <div class="chapter" id="chapter">
      <section class="ch" id="about" data-acc="201,174,252" aria-labelledby="aboutH">
        <h2 class="sr-only" id="aboutH">About me</h2>
        <div class="about-top">
          <div class="about-words">
            <p class="statement" data-play="words"><span class="sw"><span style="--i:0">I</span></span> <span class="sw"><span style="--i:1">came</span></span> <span class="sw"><span style="--i:2">to</span></span> <span class="sw"><span style="--i:3">code</span></span> <span class="sw"><span style="--i:4">from</span></span> <span class="sw"><span style="--i:5">economics,</span></span> <span class="sw"><span style="--i:6">and</span></span> <span class="sw"><span style="--i:7">I</span></span> <span class="sw"><span style="--i:8">still</span></span> <span class="sw"><span style="--i:9">check</span></span> <span class="sw"><span style="--i:10">that</span></span> <span class="sw"><span style="--i:11">the</span></span> <span class="sw"><span style="--i:12">numbers</span></span> <span class="sw"><em style="--i:13">add up.</em></span></p>
            <p class="about-p">I studied Economics at Visva-Bharati University in West Bengal, then moved to Bengaluru in 2025 for an MCA at CHRIST University. Now I build full-stack apps and AI tools, the kind that have to be right, not just look right. This year a lot of my weekends went to hackathons.</p>
          </div>
          <figure class="receipt" data-play="receipt">
            <div class="rc-slot" aria-hidden="true"></div>
            <div class="rc-clip"><div class="rc-paper">
              <p class="rc-head"><b>Kuheli Begum</b><span>Bengaluru, <span id="rcDate"></span></span></p>
              <ul class="rc-lines" id="rcNums"></ul>
              <ul class="rc-lines rc-words">
                <li><span>Right now</span><b>Back End Developer Intern, Springer Capital</b></li>
                <li><span>Looking for</span><b>Full-stack and SDE roles</b></li>
                <li><span>Off the clock</span><b>Drawing and music</b></li>
              </ul>
              <p class="rc-total"><span>Total</span><b>it adds up</b></p>
              <span class="rc-stamp" aria-hidden="true">✓ checked</span>
            </div></div>
          </figure>
        </div>
        <div class="ask">
          <div class="ask-head"><span class="ask-av" aria-hidden="true">K</span><div><b>Ask me something</b><span>Tap a question</span></div></div>
          <div class="ask-log" id="askLog" aria-live="polite"><p class="msg k">Hi! I’m Kuheli. Tap a question and I’ll answer.</p></div>
          <div class="ask-qs" id="askQs" role="group" aria-label="Questions"></div>
        </div>
      </section>

      <section class="ch" id="tools" data-acc="160,185,255" aria-labelledby="toolsH">
        <div class="sec-head" data-play="head"><h2 id="toolsH">Tools<sup id="toolsN"></sup></h2><p class="ch-lede">Point at a tool (or tap it) to see where I used it. The bigger the name, the more projects it shows up in.</p></div>
        <div class="kit">
          <div class="kit-wall" id="kitWall" data-play="kit" role="group" aria-label="Tools"></div>
          <div class="kit-card" id="kitCard" aria-live="polite"></div>
        </div>
      </section>

      <section class="ch" id="education" data-acc="201,174,252" aria-labelledby="eduH">
        <div class="sec-head" data-play="head"><h2 id="eduH">Education</h2><p class="ch-lede">Where I’m studying now.</p></div>
        <article class="edu" id="edu">
          <div class="edu-main">
            <h3>Master of Computer Applications</h3>
            <p>CHRIST (Deemed to be University), Bengaluru, June 2025 to April 2027</p>
          </div>
          <div class="edu-cgpa"><b id="cgpa" aria-hidden="true">9.2</b><span class="sr-only">CGPA 9.2</span><span>CGPA out of 10, so far</span></div>
          <div class="batt" id="batt" data-play="edu" aria-hidden="true"><div class="batt-cells" id="battCells"></div><span class="batt-nub"></span></div>
          <p class="batt-cap" id="battCap"></p>
          <p class="edu-also">I was also the Class Representative for the MCA batch from August 2025 to September 2026, and a documentation volunteer at Gateways 2025.</p>
        </article>
      </section>

      <section class="ch" id="achievements" data-acc="255,190,225" aria-labelledby="achH">
        <div class="sec-head" data-play="head"><h2 id="achH">Achievements<sup id="winsN"></sup></h2><p class="ch-lede" id="yearCap">A busy year of competitions and hackathons.</p></div>
        <div class="year" id="year" data-play="year" aria-hidden="true"></div>
        <p class="year-key" aria-hidden="true"><span class="hack">Hackathons and ideathons</span><span class="contest">College contests</span></p>
        <ol class="wins" id="wins"></ol>
      </section>

      <section class="ch" id="attic" data-acc="225,185,255" aria-labelledby="atticNode">
        <div class="sec-head" data-play="head"><h2 id="atticNode">Lumi’s attic</h2><p class="ch-lede">One more thing before you go.</p></div>
        <div class="ch-body">
          <div class="attic">
            <div class="attic-text">
              <h3>There’s a moth upstairs</h3>
              <p>Lumi lives in the attic with a pile of half-finished hobbies. Flick the light switch, tuck Lumi into bed, or stay for a game or two.</p>
              <div class="links">
                <a class="btn btn--solid" href="https://kuheli7.github.io/lumi-baby-moth/#attic2" target="_blank" rel="noopener">Go up to the attic ↗</a>
                <a class="btn btn--ghost" href="https://kuheli7.github.io/lumi-baby-moth/#play" target="_blank" rel="noopener">Play with Lumi ↗</a>
              </div>
            </div>
    <a class="attic-art" href="https://kuheli7.github.io/lumi-baby-moth/#attic2" target="_blank" rel="noopener" aria-label="Lumi’s attic (opens in a new tab)">
          <svg viewBox="0 0 400 300" aria-hidden="true">
            <defs><radialGradient id="aw" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff3fb"/><stop offset=".5" stop-color="#e3cfff"/><stop offset="1" stop-color="#b9a0f5"/></radialGradient>
              <radialGradient id="ag" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#c9aefc" stop-opacity=".55"/><stop offset="1" stop-color="#c9aefc" stop-opacity="0"/></radialGradient>
              <clipPath id="awc"><circle cx="200" cy="172" r="58"/></clipPath><clipPath id="arc"><path d="M30 262 L200 40 L370 262 Z"/></clipPath></defs>
            <g class="attic-stars"><circle cx="40" cy="40" r="1.6"/><circle cx="352" cy="58" r="1.3"/><circle cx="90" cy="96" r="1"/><circle cx="318" cy="22" r="1.1"/><circle cx="20" cy="150" r="1.2"/><circle cx="380" cy="140" r="1.4"/></g>
            <path class="attic-roof" d="M30 262 L200 40 L370 262 Z"/>
            <circle class="attic-glow" cx="200" cy="172" r="120" clip-path="url(#arc)"/>
            <circle class="attic-win" cx="200" cy="172" r="58"/>
            <image class="attic-lumi" href="/media/lumi/curious.svg" x="142" y="116" width="116" height="116" clip-path="url(#awc)"/>
            <circle class="attic-frame" cx="200" cy="172" r="58"/>
            <g class="attic-lights"><circle cx="50.4" cy="235.4" r="2.2"/><circle cx="74.2" cy="204.3" r="2.2"/><circle cx="98.0" cy="173.2" r="2.2"/><circle cx="121.8" cy="142.1" r="2.2"/><circle cx="145.6" cy="111.0" r="2.2"/><circle cx="169.4" cy="80.0" r="2.2"/><circle cx="349.6" cy="235.4" r="2.2"/><circle cx="325.8" cy="204.3" r="2.2"/><circle cx="302.0" cy="173.2" r="2.2"/><circle cx="278.2" cy="142.1" r="2.2"/><circle cx="254.4" cy="111.0" r="2.2"/><circle cx="230.6" cy="80.0" r="2.2"/></g>
            <path class="attic-floor" d="M10 262 H390"/>
          </svg>
          <span class="attic-say">meow? …moths don’t meow. hi!</span>
        </a>
          </div>
        </div>
      </section>
    </div>
  </main>

  <footer class="end" id="contact">
    <h2>Want to build something together?</h2>
    <p class="end-sub">I’m looking for full-stack and SDE roles, and I’d love to hear what your team is building.</p>
    <div class="links">
      <a class="btn btn--solid" href="mailto:kuheli350@gmail.com">Email me</a>
      <a class="btn btn--ghost" href="https://www.linkedin.com/in/kuheli-begum/" target="_blank" rel="noopener">LinkedIn ↗</a>
      <a class="btn btn--ghost" href="https://github.com/kuheli7" target="_blank" rel="noopener">GitHub ↗</a>
    </div>
    <small>Kuheli Begum, Bengaluru</small>
  </footer>
</div>`);
const RENDER = 'Hosted on a free Render instance, so the first load can take about 30 seconds.';
const STUDIES = [
  { name: 'CostLens', kind: 'Cloud · AWS cost analysis', period: 'Oct 2026 – now', tags: ['ai', 'fullstack'],
    tagline: 'Explains why an AWS bill changed, down to the resource and the CloudTrail event, every morning on Slack.',
    stats: [['240/240', 'injected incidents traced to the right root cause'], ['To the cent', 'usage vs price split, checked by property tests'], ['720/720', 'invented facts caught by the validator, per test tier']],
    note: 'Results are on synthetic billing data. Not yet run against a live AWS account.',
    stack: ['Python', 'FastAPI', 'AWS Lambda', 'EventBridge', 'CloudTrail', 'React', 'Slack'],
    code: 'https://github.com/kuheli7/costLens',
    media: { video: '/media/costlens.mp4', poster: '/media/costlens-poster.webp', label: 'CostLens dashboard demo on synthetic data' } },
  { name: 'App Review Battlecard', kind: 'Data and AI · Apify Actor', period: 'Nov 2026', tags: ['ai', 'fullstack'],
    tagline: 'Reads your rivals’ latest app reviews and shows where their users are angry this week, and where yours are. 3rd at Apify’s AI Tools that Earn, Bengaluru.',
    stats: [['~15 s', 'from app names to a finished battlecard'], ['$0.49', 'per battlecard on the Apify Store'], ['73–90%', 'agreement when a second AI pass re-labels a sample']],
    stack: ['TypeScript', 'Node.js', 'Apify SDK', 'Crawlee', 'OpenRouter', 'Vitest'],
    code: 'https://github.com/kuheli7/app-review-battlecard', live: 'https://apify.com/kuheli7/app-review-battlecard', liveLabel: 'On Apify Store',
    media: { img: '/media/battlecard-report.webp', alt: 'Battlecard report for Swiggy vs Zomato: the share of recent 1–2★ reviews, star mix and reply rates' } },
  { name: 'VoiceNav', kind: 'Accessibility · Browser extension + local AI', period: 'Oct 2026 – now', tags: ['ai'],
    tagline: 'Hands-free browsing by voice: say “open the cheapest one” and it clicks the right link. No cloud, no API cost.',
    stats: [['64% → 94%', 'command accuracy on a 50-command dev set'], ['82%', 'on 28 held-out commands it was never tuned on'], ['72/74', 'checks passed on 14 popular Indian websites']],
    stack: ['JavaScript', 'Chrome extension (MV3)', 'Python', 'FastAPI', 'Ollama', 'Qwen2.5-3B', 'Whisper'],
    code: 'https://github.com/kuheli7/VoiceNav',
    media: { voice: true } },
  { name: 'CreditLens', kind: 'Data and ML · Credit risk', period: 'Sep 2026', tags: ['ai', 'fullstack'],
    tagline: 'Credit risk scoring that shows its reasons, with readable policy rules and plain-English questions turned into checked SQL.',
    stats: [['0.233', 'holdout PR-AUC, against a 0.081 no-skill baseline'], ['0.728', 'holdout ROC-AUC'], ['144', 'engineered features from 122 raw columns']],
    stack: ['Python', 'FastAPI', 'LightGBM', 'SHAP', 'Groq', 'SQLite', 'Docker'],
    code: 'https://github.com/kuheli7/credit-risk-platform', live: 'https://creditlens-credit-risk-platform.onrender.com/?page=scoring', liveNote: RENDER,
    media: { video: '/media/creditlens.mp4', poster: '/media/creditlens-poster.webp', label: 'CreditLens demo: scoring an applicant and reading the SHAP explanation' } },
  { name: 'Policy Tree Editor', kind: 'Frontend · Visual editor', period: 'Oct 2026', tags: ['frontend'],
    tagline: 'A drag-and-drop editor for compliance policy trees that won’t let you build a broken one.',
    stats: [['0', 'cycles or orphans let through: the store refuses them'], ['1 step', 'per drag or edit in undo, not per keystroke'], ['Strict', 'TypeScript, zod-checked JSON import']],
    stack: ['Next.js', 'TypeScript', 'React Flow', 'Zustand', 'dagre', 'zod'],
    code: 'https://github.com/kuheli7/tree-editor', live: 'https://tree-editor-glynac.vercel.app/tree',
    media: { video: '/media/tree-editor.mp4', poster: '/media/tree-editor-poster.webp', label: 'Policy Tree Editor demo: properties, search, templates, auto-layout and dark mode' } },
];
const BUILDS = [
  { name: 'Sketch-to-Play', kind: 'Hackathon · Gemini 4 Sprints', tags: ['ai', 'frontend'], pos: 'center', glow: '190,150,255',
    sum: 'Draw a game level on paper, snap a photo and play it in the browser. Gemini reads the sketch into a grid, a solver checks the level can be finished, and you can fix tiles before you play. A typed or spoken idea works too.',
    stack: ['Node.js', 'Express', 'Gemini API', 'Canvas', 'Three.js'], code: 'https://github.com/kuheli7/sketch-to-play', live: 'https://sketch-to-play.vercel.app/',
    video: '/media/works/sketch-demo.mp4', poster: '/media/works/sketch-demo-poster.webp', label: 'Sketch-to-Play demo: notebook drawings of a witch, a crayon maze and a race track turned into games and played', img: '/media/works/sketch-to-play.webp', alt: 'Sketch-to-Play home: Draw. Generate. Play., with a sketchbook turning into a 3D world' },
  { name: 'SecondEar', kind: 'Hackathon · PromptWars × Quad', tags: ['ai', 'fullstack'], glow: '110,175,255',
    sum: 'A calm second opinion for someone a scammer is pushing right now. Paste a message, share a screenshot or voice note, or let it listen to a call: it gives a plain verdict and the words to end the call. Offline rules set a safety floor, so a tricked model can never call an OTP request safe. English and five Indian languages.',
    stack: ['Node.js', 'Express', 'Gemini API', 'PWA'], code: 'https://github.com/kuheli7/secondear', live: 'https://secondear-app.vercel.app',
    video: '/media/works/secondear-scroll.mp4', poster: '/media/works/secondear-scroll-poster.webp', label: 'SecondEar home page scrolling', img: '/media/secondear.webp', alt: 'SecondEar home page: “Is this a scam?” with call and message options' },
  { name: 'MindCare', kind: 'Team project · Full stack', tags: ['fullstack'], glow: '110,205,155',
    sum: 'A mental well-being platform for students, with assessments for stress, anxiety, depression, burnout and sleep. I built the assessment flows, JWT authentication with bcrypt-hashed passwords, and the REST APIs.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'], code: 'https://github.com/kuheli7/MindCare', live: 'https://mindcaree.netlify.app/',
    video: '/media/mindcare.mp4', poster: '/media/mindcare-poster.webp', label: 'MindCare demo: the home page and the list of assessments' },
  { name: 'Model Switch Verdict', kind: 'Open source · Team of 2', tags: ['ai'],
    sum: 'A pull request to Nasiko, built with Saurabh for the Talk-N-Ops buildathon (joint 4th). An eval command answers “is the cheaper model safe to switch to?” with SAFE, NOT SAFE or NOT ENOUGH DATA, and can block a bad switch in CI.',
    stack: ['Rust', 'Statistics', 'CI'], code: 'https://github.com/Nasiko-Labs/nasiko/pull/379', codeLabel: 'Pull request' },
  { name: 'HubSpot Deals ETL', kind: 'Backend · Data pipeline', tags: ['fullstack'],
    sum: 'Pulls HubSpot CRM deals into PostgreSQL with dlt. Scans checkpoint as they go, so they pause, resume and recover after a crash without skipping data. Tokens are encrypted at rest.',
    stack: ['Python', 'Flask-RESTX', 'dlt', 'PostgreSQL', 'Docker'], code: 'https://github.com/kuheli7/hubspot-deals-etl' },
];
const DESIGN = [
  { name: 'Gulab & Co.', kind: 'Handmade mithai', tags: ['design', 'frontend'], glow: '196,58,64', url: 'gulab-and-co-sweet.vercel.app', sum: 'A sweet shop where customers build a festive dabba (gift box) and send the order on WhatsApp.',
    code: 'https://github.com/kuheli7/Gulab-and-Co', live: 'https://gulab-and-co-sweet.vercel.app', img: '/media/gulab-scroll.webp', still: '/media/gulab-desktop.webp', alt: 'Gulab & Co. site scrolling' },
  { name: 'Sip & Sage', kind: 'Slow coffee, good company', tags: ['design', 'frontend'], glow: '214,160,96', url: 'sip-and-sage-cafe.vercel.app', sum: 'A calm, photo-led café menu with a cart, per-table QR codes and a dark or light theme.',
    code: 'https://github.com/kuheli7/sip-and-sage-cafe', live: 'https://sip-and-sage-cafe.vercel.app', img: '/media/sip-scroll.webp', still: '/media/sip-desktop.webp', alt: 'Sip & Sage site scrolling' },
  { name: 'Brew & Bounce', kind: 'Big coffee. Bigger moods.', tags: ['design', 'frontend'], glow: '246,96,128', url: 'brew-and-bounce.vercel.app', sum: 'A playful café with chunky shadows, coupons and a WhatsApp hand-off that types out the whole order.',
    code: 'https://github.com/kuheli7/brew-and-bounce', live: 'https://brew-and-bounce.vercel.app', img: '/media/brew-scroll.webp', still: '/media/brew-desktop.webp', alt: 'Brew & Bounce site scrolling' },
  { name: 'Terac Studio Merch', kind: 'A merch drop for a design studio', tags: ['frontend', 'design'], glow: '70,96,255', url: 'terac-studio-merch.vercel.app',
    sum: 'Hackathon build: a campaign film that fills the screen as you scroll and close-up hotspots on the hoodie. Photos are AI renders.',
    code: 'https://github.com/kuheli7/terac-studio-merch', live: 'https://terac-studio-merch.vercel.app',
    video: '/media/works/terac-scroll.mp4?v=3', poster: '/media/works/terac-scroll-poster.webp?v=3', label: 'Terac Studio Merch site scrolling' },
];
const FUN = { name: 'Lumi’s Night Shift', kind: 'A tiny moth with so much sky', tags: ['design', 'frontend'],
  sum: 'A small interactive world: Lumi has moods, eats cookies, plays a game and tells a bedtime story, all in a starry browser sky. This Lumi is a little preview: tap Lumi and see what happens.',
  live: 'https://kuheli7.github.io/lumi-baby-moth/' };

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ext = 'target="_blank" rel="noopener"';
const stackList = (s) => `<ul class="stack">${s.map((t) => `<li>${t}</li>`).join('')}</ul>`;
const links = (p, solidLive = true) => `<div class="links">
  ${p.live ? `<a class="btn ${solidLive ? 'btn--solid' : 'btn--ghost'}" href="${p.live}" ${ext}>${p.liveLabel || 'Live'} ↗</a>` : ''}
  ${p.code ? `<a class="btn btn--ghost" href="${p.code}" ${ext}>${p.codeLabel || 'Code'} ↗</a>` : ''}
  ${p.liveNote ? `<span class="live-note">${p.liveNote}</span>` : ''}</div>`;
function mediaHTML(m) {
  if (m.voice) return `<div class="media voice" role="img" aria-label="VoiceNav: a spoken command goes through rules, a resolver and a local model, then clicks the link">
    <q>open the cheapest one</q><div class="wave" aria-hidden="true">${Array.from({ length: 14 }, (_, i) => `<i style="animation-delay:${(i * 0.08).toFixed(2)}s"></i>`).join('')}</div>
    <div class="pipe" aria-hidden="true"><span>speech</span><span>rules</span><span>resolver</span><span>local LLM</span><span>click ✓</span></div></div>`;
  if (m.video) return `<div class="media"><video muted loop playsinline preload="none" poster="${m.poster}" aria-label="${m.label}" data-src="${m.video}"></video></div>`;
  const src = reduce && m.still ? m.still : m.img;
  return `<div class="media"><img src="${src}" alt="${m.alt}" loading="lazy" decoding="async"></div>`;
}

document.getElementById('studies').innerHTML = STUDIES.map((p) => `
  <article class="study reveal" data-tags="${p.tags}">
    ${mediaHTML(p.media)}
    <div>
      <p class="kind">${p.kind} · ${p.period}</p>
      <h3>${p.name}</h3>
      <p class="tagline">${p.tagline}</p>
      <div class="stats">${p.stats.map(([v, l]) => `<div class="stat"><b>${v}</b><span>${l}</span></div>`).join('')}</div>
      ${p.note ? `<p class="note">${p.note}</p>` : ''}
      ${stackList(p.stack)}
      ${links(p)}
    </div>
  </article>`).join('');

const hostOf = (u) => u.replace(/^https?:\/\//, '').replace(/\/$/, '');
const card = (p, i) => p.video ? `
  <article class="build reveal" data-tags="${p.tags}" style="--glow:${p.glow};--i:${i}">
    <a class="site-frame" href="${p.live}" ${ext} aria-label="Open ${p.name} (new tab)">
      <span class="site-bar" aria-hidden="true"><i></i><i></i><i></i><span class="url">${hostOf(p.live)}</span></span>
      <video muted loop playsinline preload="none" poster="${p.poster}" aria-label="${p.label}" data-src="${p.video}"></video>
    </a>
    <div class="build-body">
      <p class="kind">${p.kind}</p>
      <h3>${p.name}</h3>
      <p class="sum">${p.sum}</p>
      ${stackList(p.stack)}
      ${links(p, false)}
    </div>
  </article>` : `
  <article class="mini reveal" data-tags="${p.tags}" style="--i:${i}">
    <div><p class="kind">${p.kind}</p><h3>${p.name}</h3></div>
    <p class="sum">${p.sum}</p>
    <div class="mini-foot">${stackList(p.stack)}${links(p, false)}</div>
  </article>`;
document.getElementById('builds').innerHTML = BUILDS.map(card).join('');
const site = (p, i) => `
  <article class="site reveal" data-tags="${p.tags}" style="--glow:${p.glow};--i:${i}">
    <a class="site-frame" href="${p.live}" ${ext} aria-label="Open ${p.name} (new tab)">
      <span class="site-bar" aria-hidden="true"><i></i><i></i><i></i><span class="url">${p.url}</span></span>
      ${p.video ? `<video muted loop playsinline preload="none" poster="${p.poster}" aria-label="${p.label}" data-src="${p.video}"></video>`
        : `<img src="${reduce && p.still ? p.still : p.img}" alt="${p.alt}" loading="lazy" decoding="async">`}
    </a>
    <div class="site-cap">
      <div><h3>${p.name}</h3><p class="kind">${p.kind}</p></div>
      <p class="sum">${p.sum}</p>
      <p class="site-links"><a href="${p.live}" ${ext}>Visit ↗</a><a href="${p.code}" ${ext}>Code ↗</a></p>
    </div>
  </article>`;
document.getElementById('design').innerHTML = DESIGN.map(site).join('');
document.getElementById('fun').innerHTML = `
  <article class="fun reveal" data-tags="${FUN.tags}">
    <div class="lumi-box" id="lumiBox">
      <span class="lumi-stars" aria-hidden="true">${Array.from({ length: 26 }, () => `<i style="left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 78).toFixed(1)}%;animation-delay:${(Math.random() * 4).toFixed(2)}s"></i>`).join('')}</span>
      <svg class="lumi-cloud" viewBox="0 -26 320 146" overflow="visible" aria-hidden="true"><defs><linearGradient id="lc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7f2ff"/><stop offset="1" stop-color="#d6c8f4"/></linearGradient></defs><path fill="url(#lc)" d="M40 104c-22 0-36-14-36-31s15-30 34-29c4-20 22-33 42-30 10-17 30-26 51-21 16 3 28 13 34 27 14-9 34-8 47 3 9-6 21-8 32-4 19 6 30 24 27 43 15 3 25 16 25 30 0 7-5 12-12 12H40z"/></svg>
      <button class="lumi-home" id="lumiHome" type="button" aria-label="Let Lumi out. Lumi will follow your cursor.">
        <img src="/media/lumi/curious.svg" alt="" width="150" height="150" draggable="false">
      </button>
      <p class="lumi-hint" id="lumiHint" aria-live="polite">tap Lumi ✦</p>
    </div>
    <div><p class="kind">${FUN.kind}</p><h3 class="fun-title">${FUN.name}</h3>
      <p class="tagline">${FUN.sum}</p>${links(FUN)}</div>
  </article>`;

// After the work, one chapter. Facts come from src/data/story.ts and the resume only; no prize amounts.
// Jump to a project card from anywhere in the chapter (shows all projects first, so a filter never hides it).
const jumpTo = (id) => {
  const el = document.getElementById(id); if (!el) return;
  const all = document.querySelector('.chip[data-f="all"]');
  if (all && all.getAttribute('aria-pressed') !== 'true') all.click();
  requestAnimationFrame(() => el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }));
};
const cardId = (name) => 'p-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
root.addEventListener('click', (e) => { const j = e.target.closest('[data-jump]'); if (!j) return; e.preventDefault(); jumpTo(j.dataset.jump); });

// Ask me: tap a question, the answer types itself (in its own box; the page never scrolls)
(() => {
  const ASK = [
    ['Why code, after economics?', 'Economics left me with a habit of checking that the numbers actually add up, and it shows up in almost everything I build. Why I switched is a longer story. I’ll tell it if you ask.'],
    ['What are you building now?', 'CostLens. It explains why an AWS bill changed, down to the resource and the CloudTrail event. So far it runs on synthetic billing data. Since October 2026 I’m also a Back End Developer Intern at Springer Capital.'],
    ['Any wins so far?', '3rd at Apify’s AI Tools that Earn, a top performer at Gemini 4 Sprints, joint 4th at the Talk-N-Ops AI Buildathon, top 3 at the Shikshagraha Youth Ideathon, 2nd in the UI/UX Design Competition at Revelations, and 3rd in Coding and Debugging at SHELLS 2026.'],
    ['Who is Lumi?', 'A baby moth who starts a new hobby every night and never finishes any. Lumi’s personality comes from my own pile of half-finished hobbies: beads, art, a guitar I played for a little while. Say hi in “Just for fun”.'],
    ['Off the clock?', 'I draw and listen to music. Someday I’d like to see blue, blue oceans in the Andamans, quiet, quiet mountains in Ladakh and cherry blossoms in Kyoto.'],
    ['Mango or grapes?', 'Depends on the mood.'],
    ['Are you open to work?', 'Yes! I’m looking for full-stack and SDE roles, and I’d love to hear what your team is building. My email is just below.'],
  ];
  const log = document.getElementById('askLog'), qs = document.getElementById('askQs');
  qs.innerHTML = ASK.map(([q], i) => `<button class="ask-q" type="button" data-q="${i}">${q}</button>`).join('');
  let busy = false;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const down = () => { log.scrollTop = log.scrollHeight; };
  const say = (cls, text) => { const p = document.createElement('p'); p.className = 'msg ' + cls; p.textContent = text; log.appendChild(p); down(); return p; };
  qs.addEventListener('click', async (e) => {
    const b = e.target.closest('.ask-q'); if (!b || busy) return;
    busy = true; qs.classList.add('busy'); b.classList.add('used');
    const [q, a] = ASK[b.dataset.q];
    say('you', q);
    if (reduce) { say('k', a); busy = false; qs.classList.remove('busy'); return; }
    await wait(250);
    const p = say('k typing', ''); p.innerHTML = '<i></i><i></i><i></i>'; p.setAttribute('aria-hidden', 'true');
    await wait(550 + Math.min(500, a.length * 3));
    p.classList.remove('typing'); p.textContent = '';
    const words = a.split(' ');
    for (let i = 1; i <= words.length; i++) { p.textContent = words.slice(0, i).join(' '); down(); await wait(26); }
    p.removeAttribute('aria-hidden');
    busy = false; qs.classList.remove('busy');
  });
})();

// Shared numbers for this chapter, all counted from the data above (nothing typed in by hand twice)
const PLAY = {};
const TOOL_USES = new Map();
(() => {
  const CANON = { 'Express.js': 'Express', 'React.js': 'React', 'Chrome extension (MV3)': 'Chrome extensions' };
  const SKIP = new Set(['zod', 'dagre', 'dlt', 'CI', 'Statistics', 'Qwen2.5-3B', 'Canvas']);
  [...STUDIES, ...BUILDS].forEach((p) => (p.stack || []).forEach((t) => {
    t = CANON[t] || t; if (SKIP.has(t)) return;
    if (!TOOL_USES.has(t)) TOOL_USES.set(t, []);
    TOOL_USES.get(t).push(p.name);
  }));
})();
const WINS = [
  { place: '3rd', title: 'AI Tools that Earn, Apify', short: 'Apify', sub: 'Bengaluru, with', project: 'App Review Battlecard', when: 'Nov 2026', kind: 'hack', photo: null },
  { place: 'Top', pre: 'performer', title: 'Gemini 4 Sprints', short: 'Gemini', sub: 'with', project: 'Sketch-to-Play', when: 'Nov 2026', kind: 'hack', photo: null },
  { place: '4th', pre: 'joint', title: 'Talk-N-Ops AI Buildathon', short: 'Talk-N-Ops', sub: 'a pull request to Nasiko:', project: 'Model Switch Verdict', when: 'Nov 2026', kind: 'hack', photo: null },
  { place: 'Top 3', title: 'Youth Ideathon, Shikshagraha', short: 'Ideathon', sub: 'idea selected in the top 3', when: 'Sep 2026', kind: 'hack', photo: null },
  { place: '2nd', title: 'UI/UX Design Competition', short: 'UI/UX', sub: 'Revelations 2026', when: 'Mar 2026', kind: 'contest', photo: null },
  { place: '3rd', title: 'Coding & Debugging Competition', short: 'Coding', sub: 'SHELLS 2026, Kristu Jayanti', when: 'Feb 2026', kind: 'contest', photo: null },
];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const countUp = (el, to, dec = 0, ms = 1000) => {
  if (reduce) { el.textContent = to.toFixed(dec); return; }
  const t0 = performance.now();
  const step = (t) => { const k = Math.min(1, (t - t0) / ms); el.textContent = (to * (1 - Math.pow(1 - k, 3))).toFixed(dec); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
};

// About: a receipt prints out of the slot and the numbers tally up, because I still check that they add up
(() => {
  const nums = document.getElementById('rcNums'); if (!nums) return;
  document.getElementById('rcDate').textContent = new Date().toLocaleString('en-GB', { month: 'short', year: 'numeric' });
  const year = WINS[0].when.slice(-4);
  const L = [['Projects on this page', STUDIES.length + BUILDS.length + DESIGN.length + 1, 0],
    [`Wins in ${year}`, WINS.filter((w) => w.when.endsWith(year)).length, 0],
    ['Tools used in them', TOOL_USES.size, 0], ['CGPA, MCA', 9.2, 1]];
  nums.innerHTML = L.map(([k, v, d]) => `<li><span>${k}</span><b data-n="${v}" data-dec="${d}">${v.toFixed(d)}</b></li>`).join('');
  PLAY.receipt = (el) => el.querySelectorAll('[data-n]').forEach((n, i) => setTimeout(() => countUp(n, +n.dataset.n, +n.dataset.dec, 700), reduce ? 0 : 650 + i * 160));
})();

// Tools: every tool from the project stacks above, sized in three steps by how many projects use it.
// Pointing at one (or tapping it) lights the tools it was used alongside and lists those projects on the side.
(() => {
  const wall = document.getElementById('kitWall'), card = document.getElementById('kitCard');
  if (!wall || !card) return;
  const CERT = { Python: 'Certificates: Intermediate OOP in Python, DataCamp (2025), and Data Analytics with Python, NPTEL (2025).',
    Java: 'Certificate: Programming in Java, NPTEL (2025).', 'AWS Lambda': 'Certificate: AWS Academy Cloud Foundations (2026).' };
  const RESUME = ['Java', 'C', 'MySQL', 'YOLO', 'Git', 'GitHub', 'HTML', 'CSS'];
  const tools = [...TOOL_USES.entries()].map(([name, ps]) => ({ name, ps })).sort((x, y) => y.ps.length - x.ps.length || x.name.localeCompare(y.name));
  RESUME.forEach((name) => { if (!TOOL_USES.has(name)) tools.push({ name, ps: [] }); });
  const size = (t) => t.ps.length >= 3 ? 'l' : t.ps.length === 2 ? 'm' : 's';
  wall.innerHTML = tools.map((t, i) => `<button class="kt ${size(t)}${t.ps.length ? '' : ' resume'}" type="button" data-t="${i}" style="--k:${i}" aria-pressed="false">${t.name}</button>`).join('');
  const btns = [...wall.children];
  let sel = Math.max(0, tools.findIndex((t) => t.name === 'Python'));
  const show = (i) => {
    const t = tools[i], near = new Set();
    t.ps.forEach((pn) => tools.forEach((o, k) => { if (o.ps.includes(pn)) near.add(k); }));
    wall.classList.add('focus');
    btns.forEach((b, k) => { b.classList.toggle('on', k === i); b.classList.toggle('near', k !== i && near.has(k)); });
    const n = t.ps.length;
    card.innerHTML = `<p class="kc-name">${t.name}</p>
      <p class="kc-count">${n ? `Used in ${n} ${n === 1 ? 'project' : 'projects'} on this page` : 'On my resume, not in a project on this page yet'}</p>
      ${n ? `<div class="kc-projects">${t.ps.map((pn) => `<a href="#${cardId(pn)}" data-jump="${cardId(pn)}">${pn}</a>`).join('')}</div>` : ''}
      ${CERT[t.name] ? `<p class="kc-cert">${CERT[t.name]}</p>` : ''}`;
  };
  btns.forEach((b, i) => {
    b.addEventListener('click', () => { sel = i; btns.forEach((x, k) => x.setAttribute('aria-pressed', k === i)); show(i); });
    b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') show(i); });
    b.addEventListener('focus', () => show(i));
  });
  wall.addEventListener('pointerleave', () => show(sel));
  btns[sel].setAttribute('aria-pressed', 'true'); show(sel);
  document.getElementById('toolsN').textContent = TOOL_USES.size;
})();

// Education: the MCA as a battery of six trimesters, filling up to today, and the CGPA counting up
(() => {
  const cells = document.getElementById('battCells'); if (!cells) return;
  const start = new Date(2025, 5, 1), end = new Date(2027, 3, 30), N = 6;
  const k = Math.max(0, Math.min(1, (Date.now() - start) / (end - start)));
  const cur = Math.min(N - 1, Math.floor(k * N));
  cells.innerHTML = Array.from({ length: N }, (_, c) => {
    const f = Math.max(0, Math.min(1, k * N - c));
    return `<span class="cell${c === cur && k < 1 ? ' now' : ''}" style="--c:${c};--f:${f.toFixed(3)}"><i></i><em>T${c + 1}${c === cur && k < 1 ? ', now' : ''}</em></span>`;
  }).join('');
  document.getElementById('battCap').innerHTML = k >= 1 ? '<b>All six trimesters done</b>' : `<b>Trimester ${cur + 1} of ${N}</b>, about ${Math.round(k * 100)}% of the way`;
  const g = document.getElementById('cgpa');
  if (!reduce) g.textContent = '0.0';
  PLAY.edu = () => countUp(g, 9.2, 1, 1200);
})();

// Achievements: the year as twelve months, each win dropping into its month; the list below has the details.
// A win can carry a photo later: set photo to its path under /media and it appears beside the row.
(() => {
  const yr = document.getElementById('year'), list = document.getElementById('wins'); if (!yr || !list) return;
  const year = WINS[0].when.slice(-4);
  const by = MONTHS.map(() => []);
  WINS.forEach((w, i) => by[MONTHS.indexOf(w.when.slice(0, 3))].push(i));
  let d = 0;
  const order = WINS.map((w, i) => i).reverse();
  const delay = new Map(order.map((i) => [i, d++]));
  // only the months with a win get a column, so the shelf shows what happened, not the gaps between
  const live = MONTHS.map((m, mi) => mi).filter((mi) => by[mi].length);
  yr.style.setProperty('--n', live.length);
  yr.innerHTML = live.map((mi) => `<div class="mo"><div class="mo-stack">${by[mi].slice().reverse().map((i) =>
    `<span class="tile ${WINS[i].kind}" data-w="${i}" style="--d:${delay.get(i)}"><b>${WINS[i].place}</b><small><span class="t-long">${WINS[i].title}</span><span class="t-short">${WINS[i].short}</span></small></span>`).join('')}</div><span class="mo-l">${MONTHS[mi]}<span> ${year}</span></span></div>`).join('');
  const busiest = by.reduce((a, b, i) => (b.length > by[a].length ? i : a), 0);
  const MONTH_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const words = ['', 'one', 'two', 'three', 'four', 'five', 'six'];
  document.getElementById('winsN').textContent = WINS.length;
  if (by[busiest].length > 1) document.getElementById('yearCap').textContent = `A busy ${year}: ${WINS.length} wins, ${words[by[busiest].length] || by[busiest].length} of them in ${MONTH_LONG[busiest]} alone.`;
  list.innerHTML = WINS.map((w, i) => `
    <li class="win ${w.kind}${w.photo ? ' has-photo' : ''}" data-w="${i}"><span class="win-place"><em>${w.place}</em>${w.pre ? `<small>${w.pre}</small>` : ''}</span>
      <span class="win-what"><b>${w.title}</b><span>${w.sub}${w.project ? ` <a href="#${cardId(w.project)}" data-jump="${cardId(w.project)}">${w.project}</a>` : ''}</span></span>
      <time>${w.when}</time>${w.photo ? `<img class="win-photo" src="${w.photo}" alt="${w.title}" loading="lazy" decoding="async">` : ''}</li>`).join('');
  const tiles = [...yr.querySelectorAll('.tile')], rows = [...list.children];
  const hot = (i, on) => { tiles.forEach((t) => t.classList.toggle('hot', on && +t.dataset.w === i)); rows.forEach((r, k) => r.classList.toggle('hot', on && k === i)); };
  const pick = (box, sel) => {
    box.addEventListener('pointerover', (e) => { const t = e.target.closest(sel); if (t) hot(+t.dataset.w, true); });
    box.addEventListener('pointerout', (e) => { const t = e.target.closest(sel); if (t) hot(+t.dataset.w, false); });
  };
  pick(yr, '.tile'); pick(list, '.win');
  yr.addEventListener('click', (e) => {
    const t = e.target.closest('.tile'); if (!t) return;
    const r = rows[+t.dataset.w]; r.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
    r.classList.remove('flash'); void r.offsetWidth; r.classList.add('flash');
  });
})();

// Each graphic plays once, the first time it comes into view (or at once if it is already above the fold),
// then stays still. Nothing here runs on scroll.
(() => {
  const els = [...root.querySelectorAll('.chapter [data-play]')];
  const go = (el) => { el.classList.add('play'); const f = PLAY[el.dataset.play]; if (f) f(el); };
  if (reduce || !('IntersectionObserver' in window)) { els.forEach(go); return; }
  const pio = new IntersectionObserver((ens) => ens.forEach((en) => {
    if (en.isIntersecting || en.boundingClientRect.bottom < 0) { pio.unobserve(en.target); go(en.target); }
  }), { rootMargin: '0px 0px -12% 0px' });
  els.forEach((el) => pio.observe(el));
})();

// Lumi's attic: the window lights and Lumi peeks out once the attic is properly on screen
(() => {
  const at = document.getElementById('attic');
  if (reduce) { at.classList.add('on'); return; }
  const io4 = new IntersectionObserver(([en]) => { if (en.isIntersecting) { at.classList.add('on'); io4.disconnect(); } }, { threshold: 0.55 });
  io4.observe(at);
})();

// Lumi comes out of the box and behaves like on Lumi's own site (kuheli7/lumi-baby-moth, js/home.js):
// it follows the cursor (slowly, starry-eyed, facing it), smiles when it gets there, holds still under the
// mouse so pokes land, giggles at pokes, gets hurt at 4 and flops at 6, and chases a light tapped in its sky.
(() => {
  const box = document.getElementById('lumiBox'), home = document.getElementById('lumiHome'), hint = document.getElementById('lumiHint');
  const sec = box.closest('section') || box, sc = document.scrollingElement;
  const ART = (m) => `/media/lumi/${m}.svg`;
  ['starry-fly', 'happy', 'excited', 'shy', 'hurt', 'flop'].forEach((m) => { new Image().src = ART(m); });
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const LINES = {
    out: ['tap the sky and i’ll chase the light. i can’t help it. moth.', 'Ooh, shiny. New hobby!', 'want to play? i’m very good at catching stars. (i’m okay at it.)'],
    light: ['ooh, shiny!!', 'got it! (i don’t know what to do with it.)', 'SHINY. mine now.', 'moth rule no. 1: go to the light.'],
    poke: { happy: ['hehe! that tickles.'], excited: ['boop received!!'], shy: ['eep! hehe…'] },
    hurt: ['…ow. my feelings are very soft. like my fluff.', 'please. i am only marshmallow-sized.', '*sniff* that one was a bit much.'],
    flop: ['*flops dramatically* x_x', 'Lumi has played dead.'],
    stillFlop: ['(still flopped.)', 'x_x …'],
    forgive: ['…okay. i’m okay now. gentle boops only.', 'i forgive you. it’s a moth thing.'],
  };
  const POKE_MOODS = ['happy', 'excited', 'shy'];

  const fly = document.createElement('div');
  fly.className = 'lumi-fly'; fly.setAttribute('aria-hidden', 'true');
  fly.innerHTML = `<span class="lumi-glow"></span><span class="lumi-twinkles">${'<i></i>'.repeat(4)}</span>
    <div class="lumi-body"><img src="${ART('starry-fly')}" alt="" draggable="false"></div><p class="lumi-say"></p>`;
  document.body.appendChild(fly);
  const body = fly.querySelector('.lumi-body'), img = body.querySelector('img'), bubble = fly.querySelector('.lumi-say');

  // 4 small stars that glow, fade, and come back somewhere else around Lumi
  fly.querySelectorAll('.lumi-twinkles i').forEach((t, i) => {
    const move = () => {
      const a = Math.random() * Math.PI * 2, r = 30 + Math.random() * 18;   // % of the box from its centre
      t.style.left = `${50 + Math.cos(a) * r}%`; t.style.top = `${48 + Math.sin(a) * r * 0.85}%`;
      t.style.setProperty('--s', (0.6 + Math.random() * 0.6).toFixed(2));
      t.style.animationDuration = `${(2.4 + Math.random() * 1.6).toFixed(2)}s`;
    };
    move(); t.style.animationDelay = `${(-i * 0.8).toFixed(1)}s`; t.addEventListener('animationiteration', move);
  });

  const S = 172, MAX = 230;
  const st = { out: false, going: false, raf: 0, last: 0, x: 0, y: 0, vx: 0, vy: 0, cx: 0, cy: 0, seen: false, hold: false,
    reached: false, face: 1, mood: '', moodUntil: 0, pokes: 0, calm: 0, light: null, sayTimer: 0, lastSpark: 0 };
  const homeSpot = () => { const r = home.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2 + sc.scrollTop]; };

  function setArt(m) { const src = ART(m); if (!img.src.endsWith(src)) img.src = src; }
  function say(text) {
    bubble.textContent = text; bubble.classList.remove('on'); void bubble.offsetWidth; bubble.classList.add('on');
    clearTimeout(st.sayTimer); st.sayTimer = setTimeout(() => bubble.classList.remove('on'), 2800);
  }
  const moodFor = (m, ms) => { st.mood = m; st.moodUntil = performance.now() + ms; };
  const bump = () => { body.classList.remove('squish'); void body.offsetWidth; body.classList.add('squish'); };

  function poke() {
    bump();
    if (st.mood === 'flop') { say(pick(LINES.stillFlop)); return; }
    st.pokes++;
    clearInterval(st.calm); st.calm = setInterval(calmDown, 3500);
    if (st.pokes >= 6) { moodFor('flop', 1e9); say(pick(LINES.flop)); setTimeout(revive, 6000); }
    else if (st.pokes >= 4) { moodFor('hurt', 1e9); say(pick(LINES.hurt)); }
    else { const m = POKE_MOODS[(st.pokes - 1) % 3]; moodFor(m, 1600); say(pick(LINES.poke[m])); }
  }
  function calmDown() {
    if (st.mood === 'flop') return;
    st.pokes = Math.max(0, st.pokes - 1);
    if (st.pokes <= 2 && st.mood === 'hurt') { st.mood = ''; say(pick(LINES.forgive)); }
    if (!st.pokes) clearInterval(st.calm);
  }
  function revive() { if (st.mood !== 'flop') return; st.mood = ''; st.pokes = 0; say(pick(LINES.forgive)); }

  function spark(px, py) {
    const s = document.createElement('i'); s.className = 'lumi-spark';
    s.style.left = px + 'px'; s.style.top = py + 'px';
    s.style.setProperty('--dx', `${(Math.random() - 0.5) * 24}px`); s.style.setProperty('--dy', `${10 + Math.random() * 20}px`);
    document.body.appendChild(s); setTimeout(() => s.remove(), 1100);
  }
  function dropLight() { if (!st.light) return; const el = st.light.el; st.light = null; el.classList.add('gone'); setTimeout(() => el.remove(), 400); }

  function loop(now) {
    const dt = Math.min(0.05, (now - st.last) / 1000 || 1 / 60); st.last = now;
    const sy = sc.scrollTop, r = sec.getBoundingClientRect();
    if (!st.going && (r.top > innerHeight - 120 || r.bottom < 120)) callHome();      // scrolled away: home
    if (st.moodUntil && now > st.moodUntil) { st.mood = ''; st.moodUntil = 0; }
    const flopped = st.mood === 'flop';
    let tx, ty, cap = MAX;
    if (st.going) { [tx, ty] = homeSpot(); cap = 520; }
    else if (st.light) { tx = st.light.x; ty = st.light.y - 20; cap = 420; }
    else if (st.hold || flopped) { tx = st.x; ty = st.y + (flopped ? 30 : 0); }
    else { tx = st.cx + 46; ty = st.cy + sy - 34; }                               // beside the cursor, never on it
    if (!st.going) {
      tx = Math.max(r.left + 60, Math.min(r.right - 60, tx));
      ty = Math.max(r.top + sy + 70, Math.min(r.bottom + sy - 70, ty));
    }
    const dx = tx - st.x, dy = ty - st.y, dist = Math.hypot(dx, dy) || 1;
    const want = Math.min(cap, dist * 1.5), k = Math.min(1, dt * 2.4);
    st.vx += (dx / dist * want - st.vx) * k; st.vy += (dy / dist * want - st.vy) * k;
    st.x += st.vx * dt; st.y += st.vy * dt;
    const speed = Math.hypot(st.vx, st.vy);

    // got the light?
    if (st.light && dist < 26) { dropLight(); moodFor('happy', 1600); say(pick(LINES.light)); }
    else if (st.light && now - st.light.born > 5000) dropLight();
    // smile when it reaches the cursor
    if (!st.light && !st.hold) st.reached = st.reached ? dist < 70 : dist < 26 && speed < 50;
    // face the way it's heading (or the cursor, when still)
    const look = Math.abs(st.vx) > 25 ? st.vx : (st.cx - st.x);
    if (look < -20) st.face = -1; else if (look > 20) st.face = 1;
    body.style.setProperty('--face', st.face);

    setArt(st.mood || (st.light || st.going ? 'starry-fly' : st.reached ? 'happy' : 'starry-fly'));
    fly.classList.toggle('happy', !st.mood && st.reached && !st.light);
    const bob = flopped ? 0 : Math.sin(now / 520) * (st.reached ? 3 : 6), tilt = Math.max(-14, Math.min(14, st.vx * 0.06));
    fly.style.transform = `translate(${st.x - S / 2}px, ${st.y - sy - S / 2 + bob}px)`;
    body.style.rotate = `${flopped ? 0 : tilt}deg`;
    if (speed > 70 && now - st.lastSpark > 140) { st.lastSpark = now; spark(st.x - st.vx * 0.08, st.y - sy + 34 + bob); }
    if (st.going && dist < 6) { land(); return; }
    st.raf = requestAnimationFrame(loop);
  }
  function letOut() {
    if (st.out) return; Object.assign(st, { out: true, going: false, vx: 0, vy: 0, mood: '', pokes: 0, reached: false });
    [st.x, st.y] = homeSpot();
    if (!st.seen) { st.cx = st.x; st.cy = st.y - sc.scrollTop - 90; st.seen = true; }
    fly.classList.add('on'); box.classList.add('out');
    home.setAttribute('aria-label', 'Call Lumi home');
    hint.textContent = 'tap the sky for a light · poke Lumi · tap here to call Lumi home';
    setTimeout(() => st.out && say(pick(LINES.out)), 500);
    cancelAnimationFrame(st.raf); st.last = 0; st.raf = requestAnimationFrame(loop);
  }
  function callHome() { if (!st.out || st.going) return; st.going = true; st.hold = false; dropLight(); bubble.classList.remove('on'); hint.textContent = 'coming home…'; }
  function land() {
    st.out = false; st.going = false; fly.classList.remove('on', 'happy'); box.classList.remove('out');
    home.setAttribute('aria-label', 'Let Lumi out. Lumi will follow your cursor.');
    hint.textContent = 'tap Lumi ✦';
  }
  if (reduce) { hint.textContent = 'Lumi stays home when motion is reduced.'; return; }

  addEventListener('pointermove', (e) => {
    st.cx = e.clientX; st.cy = e.clientY; st.seen = true;
    // hold still under the mouse, so pokes land
    if (st.out && !st.going && e.pointerType === 'mouse') {
      const r = body.getBoundingClientRect();
      st.hold = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)) < r.width * 0.36;
    }
  });
  body.addEventListener('click', (e) => { e.stopPropagation(); if (st.out && !st.going) poke(); });
  home.addEventListener('click', (e) => { e.stopPropagation(); st.out ? callHome() : letOut(); });
  box.addEventListener('click', (e) => { if (st.out) { e.stopPropagation(); callHome(); } });
  // tap Lumi's sky (this section) and a light appears; Lumi goes starry and chases it
  sec.addEventListener('click', (e) => {
    if (!st.out || st.going || e.target.closest('a, button, .lumi-box')) return;
    if (st.mood === 'flop') { say('x_x (too flopped to chase lights.)'); return; }
    if (st.mood === 'hurt') { say('*sniff* not now, shiny thing.'); return; }
    dropLight();
    const el = document.createElement('span'); el.className = 'lumi-light';
    el.style.left = e.pageX + 'px'; el.style.top = e.pageY + 'px';
    document.body.appendChild(el);
    st.light = { el, x: e.pageX, y: e.pageY, born: performance.now() }; st.hold = false; st.mood = ''; st.moodUntil = 0;
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') callHome(); });
})();

// One colour per project: the circle's glow and the background clouds take it on
const ACCENTS = { 'CostLens': '120,165,255', 'App Review Battlecard': '255,170,215', 'VoiceNav': '170,140,250', 'CreditLens': '110,205,175',
  'Policy Tree Editor': '140,150,255', 'Sketch-to-Play': '190,150,255', 'SecondEar': '110,175,255', 'MindCare': '110,205,155',
  'Model Switch Verdict': '200,160,255', 'HubSpot Deals ETL': '235,160,230', 'Gulab & Co.': '255,160,200', 'Sip & Sage': '215,175,250',
  'Brew & Bounce': '250,155,205', 'Terac Studio Merch': '100,120,255', 'Lumi’s Night Shift': '225,185,255' };

// The world: the projects on a level circle, every card facing you. It turns one project at a time:
// a pause on each, then a smooth glide to the next. The card in front grows a little, catches a sheen of
// light, and tints the glow behind the circle with its own colour. Hover pauses; drag to spin; tap to jump.
(() => {
  const slug = (t) => 'p-' + t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const thumbOf = (p) => p.still || p.img || p.poster || (p.media && (p.media.img || p.media.poster)) || null;
  const OFF_WORLD = ['Model Switch Verdict', 'HubSpot Deals ETL', 'Gulab & Co.', 'Brew & Bounce'];   // kept in the list, not on the circle
  const ACCENT = ACCENTS;
  const items = [...STUDIES, ...BUILDS, ...DESIGN, FUN].filter((p) => !OFF_WORLD.includes(p.name)).map((p) => ({ name: p.name, kind: p.kind,
    thumb: p.name === FUN.name ? null : thumbOf(p), pos: p.pos, voice: !!(p.media && p.media.voice), id: slug(p.name), acc: ACCENT[p.name] || '157,128,240' }));
  document.querySelectorAll('[data-tags] h3').forEach((h) => { const a = h.closest('[data-tags]'); if (a && !a.id) a.id = slug(h.textContent); });
  const world = document.getElementById('world'), band = document.getElementById('band'), cap = document.getElementById('worldCap');
  const glow = document.createElement('div'); glow.className = 'world-glow'; glow.setAttribute('aria-hidden', 'true'); world.prepend(glow);
  const N = items.length, STEP = 360 / N, HOLD = 2600;
  // phones get the light picture, wider screens a sharp one
  const inner = (it) => it.thumb ? `<picture><source media="(min-width: 901px)" srcset="/media/thumbs/${it.id}-lg.webp"><img src="/media/thumbs/${it.id}.webp"${it.pos ? ` style="object-position:${it.pos};scale:1.4"` : ''} alt="" loading="lazy" decoding="async" draggable="false"></picture>`
    : it.name === FUN.name ? '<img src="/media/lumi/starry.svg" alt="" draggable="false">'
    : it.voice ? `<b class="vn">VoiceNav</b><span class="wave">${Array.from({ length: 7 }, (_, k) => `<i style="animation-delay:${(k * 0.1).toFixed(1)}s"></i>`).join('')}</span>`
    : `<span>${it.name}</span>`;
  band.innerHTML = items.map((it, i) => `<a class="mem${it.thumb ? '' : ' txt'}${it.voice ? ' voice-mem' : ''}${it.name === FUN.name ? ' lumi' : ''}" href="#${it.id}" data-i="${i}" aria-label="${it.name}">${inner(it)}</a>`).join('');
  const mems = [...band.children];
  let R = 0;
  const size = () => { R = world.clientWidth * (world.clientWidth < 420 ? 0.33 : 0.39); world.style.setProperty('--r', R + 'px'); };
  size(); addEventListener('resize', size);
  const mod = (n) => ((n % N) + N) % N;
  let a = 0, goal = 0, v = 0, hover = -1, drag = null, last = 0, since = 0, front = -1, open = reduce ? 1 : 0, openAt = 0, ready = false;
  const intro = world.closest('.intro');
  addEventListener('works:go', () => { openAt = performance.now(); a = 75; goal = 0; v = 0; });   // starts a quarter turn back and glides home
  function show(i) {
    if (front === i) return; front = i;
    mems.forEach((m, k) => m.classList.toggle('front', k === i));
    glow.style.color = `rgb(${items[i].acc})`;
    dispatchEvent(new CustomEvent('works:front', { detail: items[i].acc }));
    cap.innerHTML = `<b>${items[i].name}</b><span>${items[i].kind}</span>`;
    cap.classList.remove('in'); void cap.offsetWidth; cap.classList.add('in');
  }
  let seen = true;
  new IntersectionObserver(([en]) => { seen = en.isIntersecting; }).observe(world);
  function frame(now) {
    requestAnimationFrame(frame);
    if ((!seen && !drag) || document.hidden) { last = 0; return; }        // off screen: no work at all
    const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now;
    if (open < 1) { if (!openAt) return; open = Math.min(1, (now - openAt) / (N * 70 + 900)); since = 0; }
    if (!drag) {
      if (hover < 0 && !reduce) { since += dt * 1000; if (since > HOLD) { since = 0; goal -= STEP; } }
      const k = 26, c = 2 * Math.sqrt(k) * 0.92;                            // a soft spring: glide, settle, no wobble
      v += (k * (goal - a) - c * v) * dt; a += v * dt;
    }
    mems.forEach((m, i) => {
      const th = i * STEP + a, r = th * Math.PI / 180, f = Math.cos(r);
      const q = open >= 1 ? 1 : Math.min(1, Math.max(0, (now - openAt - i * 70) / 900)), e = 1 - (1 - q) ** 3;   // this card's arrival   // f: 1 = facing you, -1 = far side
      m.style.transform = `translate3d(${(Math.sin(r) * R).toFixed(1)}px, ${((1 - e) * 70).toFixed(1)}px, ${(f * R - (1 - e) * 160).toFixed(1)}px) scale(${((1 + 0.07 * Math.max(0, f) ** 12) * (0.8 + 0.2 * e)).toFixed(4)})`;
      // front half solid; the back half only a faint, soft hint that the circle carries on behind
      const u = Math.max(0, Math.min(1, f / 0.55)), op = f >= 0 ? 0.3 + 0.7 * u * u * (3 - 2 * u) : Math.max(0.04, 0.3 * (1 + f) ** 2.2);
      m.style.opacity = (op * e).toFixed(3);
      const back = f < 0.15;                                               // a class flip, not a per-frame filter: cheap to draw
      if (m._back !== back) { m._back = back; m.classList.toggle('back', back); }
    });
    if (!ready && open >= 1 && Math.abs(goal - a) < 4) { ready = true; world.classList.add('ready'); }
    if (ready) show(hover >= 0 ? hover : mod(Math.round(-a / STEP)));      // name and colour only once the cards have landed
  }
  requestAnimationFrame(frame);
  const goTo = (i) => { const cur = Math.round(-a / STEP); let d = mod(i - cur); if (d > N / 2) d -= N; goal = -(cur + d) * STEP; since = 0; };
  band.addEventListener('pointerover', (e) => { const m = e.target.closest('.mem'); if (m) hover = +m.dataset.i; });
  band.addEventListener('pointerout', (e) => { if (!e.relatedTarget || !band.contains(e.relatedTarget)) { hover = -1; since = 0; } });
  band.addEventListener('focusin', (e) => { const m = e.target.closest('.mem'); if (m) { hover = +m.dataset.i; goTo(hover); } });
  band.addEventListener('focusout', () => { hover = -1; });
  // drag to spin; on release it settles on the nearest project. A drag never counts as a click.
  world.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, a, moved: false, id: e.pointerId, lx: e.clientX, lt: performance.now(), vel: 0 }; });
  addEventListener('pointermove', (e) => {
    if (!drag) return; const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 5 && !drag.moved) { drag.moved = true; world.setPointerCapture(drag.id); world.classList.add('dragging'); }
    if (drag.moved) { const t = performance.now(); drag.vel = (e.clientX - drag.lx) / Math.max(1, t - drag.lt) * 0.35 * 1000; drag.lx = e.clientX; drag.lt = t; a = drag.a + dx * 0.35; }
  });
  addEventListener('pointerup', () => { if (!drag) return; const moved = drag.moved;
    if (moved) { v = drag.vel; goal = Math.round((a + drag.vel * 0.25) / STEP) * STEP; since = 0;
      world.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); }, { capture: true, once: true }); }
    drag = null; world.classList.remove('dragging'); });
  // swipe sideways on a trackpad (or shift + wheel) to turn it; one project per swipe
  let wheelLock = 0;
  world.addEventListener('wheel', (e) => {
    const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
    if (!dx) return; e.preventDefault();
    const now = performance.now(); if (now - wheelLock < 450 || Math.abs(dx) < 4) return; wheelLock = now;
    goal += dx > 0 ? -STEP : STEP; since = 0;
  }, { passive: false });
  band.addEventListener('click', (e) => {
    const m = e.target.closest('.mem'); if (!m) return; e.preventDefault();
    const el = document.getElementById(m.getAttribute('href').slice(1));
    if (el) { el.hidden = false; el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }); el.classList.add('in', 'flash'); setTimeout(() => el.classList.remove('flash'), 1600); }
  });
})();

// The background: a few soft colour clouds drifting slowly on black. Their colour eases toward the
// project you're looking at (the one in front of the circle at the top, then whichever project is mid-screen).
(() => {
  const cv = document.createElement('canvas'); cv.className = 'works-bg'; cv.setAttribute('aria-hidden', 'true'); root.prepend(cv);
  const g = cv.getContext('2d'), page = root.classList.contains('page'), SC = 0.3;   // drawn at 30% size, softened, so no grain
  let W = 0, H = 0;
  const size = () => { W = cv.width = Math.ceil(innerWidth * SC); H = cv.height = Math.ceil(innerHeight * SC); };
  size(); addEventListener('resize', size);
  const parse = (s) => s.split(',').map(Number);
  let cur = parse('157,128,240'), want = cur.slice(), worldAcc = cur.slice(), inIntro = true;
  addEventListener('works:front', (e) => { worldAcc = parse(e.detail); if (inIntro) want = worldAcc; });
  const io2 = new IntersectionObserver((es) => es.forEach((en) => {
    if (!en.isIntersecting) return;
    if (en.target.classList.contains('intro')) { inIntro = true; want = worldAcc; return; }
    inIntro = false;
    if (en.target.dataset.acc) { want = parse(en.target.dataset.acc); return; }
    const n = en.target.querySelector('h3')?.textContent; if (ACCENTS[n]) want = parse(ACCENTS[n]);
  }), { rootMargin: '-45% 0px -45% 0px' });
  document.querySelectorAll('.works .intro, [data-tags], .works [data-acc]').forEach((el) => io2.observe(el));
  const mixc = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
  const LILAC = [157, 128, 240], BLUE = [120, 160, 255], PINK = [255, 170, 210];
  const BLOBS = [ { a: .00, b: .9, s1: .045, s2: .037, r: .52, c: (c) => c, al: .17 },
                  { a: 2.1, b: .3, s1: .031, s2: .052, r: .46, c: (c) => mixc(c, LILAC, .5), al: .13 },
                  { a: 4.2, b: 2.6, s1: .058, s2: .029, r: .42, c: (c) => mixc(c, BLUE, .45), al: .10 },
                  { a: 1.3, b: 5.0, s1: .026, s2: .044, r: .38, c: (c) => mixc(c, PINK, .5), al: .08 } ];
  // the cursor: the clouds lean towards it, and a click sends a soft ripple out
  const fine = matchMedia('(pointer: fine)').matches;
  const m = { x: -1, y: -1, sx: -1, sy: -1, on: 0, want: 0 }, waves = [];
  if (fine) {
    addEventListener('pointermove', (e) => { m.x = e.clientX * SC; m.y = e.clientY * SC; if (m.sx < 0) { m.sx = m.x; m.sy = m.y; } m.want = 1; }, { passive: true });
    document.addEventListener('pointerleave', () => { m.want = 0; });
  }
  addEventListener('pointerdown', (e) => {
    if (reduce || e.target.closest('a, button, input, video, .mem, .lumi-box, .lumi-body, .world, .ask, .kit, .receipt, .year, .attic-art')) return;
    waves.push({ x: e.clientX * SC, y: e.clientY * SC, t: 0 }); if (waves.length > 4) waves.shift();
  }, { passive: true });
  let last = 0, t = Math.random() * 100;
  function draw(now) {
    requestAnimationFrame(draw);
    if (now - last < 33) return;                                        // ~30 frames a second is plenty
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    // only show once the works are on screen (under the hero, the hero comes first)
    const top = root.getBoundingClientRect().top, vis = page ? 1 : Math.max(0, Math.min(1, (innerHeight * 0.9 - top) / (innerHeight * 0.6)));
    cv.style.opacity = vis.toFixed(3);
    if (!vis || document.hidden) return;
    if (!reduce) t += dt;
    cur = mixc(cur, want, Math.min(1, dt * 0.9));                      // the colour eases over a couple of seconds
    cv.dataset.acc = want.join(',');
    g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H); g.globalCompositeOperation = 'lighter';
    m.on += (m.want - m.on) * Math.min(1, dt * 2.5);
    m.sx += (m.x - m.sx) * Math.min(1, dt * 3.2); m.sy += (m.y - m.sy) * Math.min(1, dt * 3.2);
    BLOBS.forEach((b, i) => {
      // each cloud wanders on its own loop (two waves mixed, so the path never quite repeats) and breathes in and out
      let x = W * (0.5 + 0.36 * Math.sin(t * b.s1 * 11 + b.a) + 0.12 * Math.sin(t * b.s2 * 17 + b.b)),
          y = H * (0.5 + 0.34 * Math.sin(t * b.s2 * 11 + b.b) + 0.12 * Math.cos(t * b.s1 * 15 + b.a));
      const r = Math.max(W, H) * b.r * (1 + 0.16 * Math.sin(t * 0.55 + b.a * 2)), lean = m.on * (0.22 - i * 0.04);          // each cloud leans a little less than the one before
      x += (m.sx - x) * lean; y += (m.sy - y) * lean;
      const c = b.c(cur).map(Math.round).join(','), gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, `rgba(${c},${b.al})`); gr.addColorStop(0.5, `rgba(${c},${b.al * 0.4})`); gr.addColorStop(1, `rgba(${c},0)`);
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
    });
    for (let i = waves.length - 1; i >= 0; i--) {                           // click ripples, softened by the blur
      const w = waves[i]; w.t += dt; const k = w.t / 1.8;
      if (k >= 1) { waves.splice(i, 1); continue; }
      const c = mixc(cur, LILAC, 0.3).map(Math.round).join(','), e = 1 - (1 - k) ** 3;
      g.beginPath(); g.arc(w.x, w.y, 4 + e * Math.max(W, H) * 0.3, 0, 6.2832);
      g.strokeStyle = `rgba(${c},${0.32 * (1 - k)})`; g.lineWidth = 2 + 10 * (1 - k); g.stroke();
    }
  }
  requestAnimationFrame(draw);
})();

(() => {
  const intro = document.querySelector('.works .intro');
  const go = () => { intro.classList.add('go'); settled.then(() => requestAnimationFrame(() => dispatchEvent(new Event('works:go')))); };
  // wait for the page to settle (fonts, first pictures) so the motion never stutters; never more than ~1s
  const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise((r) => addEventListener('load', r, { once: true }));
  const decoded = Promise.all([...document.querySelectorAll('.world-band img')].map((im) => { im.loading = 'eager'; return im.decode().catch(() => {}); }));
  const settled = Promise.race([Promise.all([loaded, document.fonts.ready, decoded]), new Promise((r) => setTimeout(r, 1200))]);
  if (reduce) return go();
  const io3 = new IntersectionObserver(([en]) => { if (en.isIntersecting) { io3.disconnect(); Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 600))]).then(() => requestAnimationFrame(go)); } }, { threshold: 0.3 });
  io3.observe(intro);
})();

// Filters
const ALL = [...document.querySelectorAll('[data-tags]')];
const FILTERS = [['all', 'All'], ['ai', 'AI'], ['fullstack', 'Full stack & backend'], ['frontend', 'Frontend'], ['design', 'Design']];
const count = (k) => k === 'all' ? ALL.length : ALL.filter((el) => el.dataset.tags.split(',').includes(k)).length;
const fbox = document.getElementById('filters');
fbox.innerHTML = FILTERS.map(([k, label], i) => `<button class="chip" type="button" style="--k:${i}" data-f="${k}" aria-pressed="${i === 0}">${label}<span>${count(k)}</span></button>`).join('');
fbox.addEventListener('click', (e) => {
  const b = e.target.closest('.chip'); if (!b) return;
  fbox.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', c === b));
  const k = b.dataset.f;
  ALL.forEach((el) => { el.hidden = k !== 'all' && !el.dataset.tags.split(',').includes(k); });
  document.querySelectorAll('section.group').forEach((g) => g.classList.toggle('empty', !g.querySelector('[data-tags]:not([hidden])')));
  const shown = ALL.filter((el) => !el.hidden);
  shown.forEach((el, i) => { el.style.setProperty('--i', i % 4); el.classList.remove('in'); io.unobserve(el); });   // replay their entrance
  const first = document.querySelector('section.group:not(.empty)');
  if (first) first.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  requestAnimationFrame(() => shown.forEach((el) => io.observe(el)));
  status.textContent = `Showing ${shown.length} ${shown.length === 1 ? 'project' : 'projects'}${k === 'all' ? '' : ': ' + b.firstChild.textContent}`;
});
const status = document.createElement('p'); status.className = 'sr-only'; status.setAttribute('aria-live', 'polite'); fbox.after(status);

// Reveal on scroll, and play demo videos only while they are on screen
const io = new IntersectionObserver((entries) => entries.forEach((en) => {
  const el = en.target;
  if (el.classList.contains('reveal') && en.isIntersecting) el.classList.add('in');
  if (el.tagName === 'VIDEO') {
    if (en.isIntersecting) { if (!el.src) el.src = el.dataset.src; if (!reduce) el.play().catch(() => {}); }
    else el.pause();
  }
}), { threshold: 0.25 });
document.querySelectorAll('.reveal, video[data-src]').forEach((el) => io.observe(el));
if (reduce) document.querySelectorAll('video[data-src]').forEach((v) => { v.controls = true; });
})();
