const moods = ["starry-fly", "happy", "shy", "excited", "hurt", "flop"] as const;
type Mood = typeof moods[number];
const boops = [
  ["happy", "Hehe! That tickles."],
  ["excited", "Boop received!!"],
  ["shy", "Eep! Hehe…"],
  ["hurt", "Please, I’m only marshmallow-sized."],
  ["hurt", "Gentle boops, please."],
  ["flop", "*flops dramatically*"],
] as const;
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

// The book keeps the home button. Only the flying moth uses viewport coordinates.
export function startLumiFlight(perch: HTMLElement, land: () => void, book?: HTMLButtonElement) {
  const section = perch.closest<HTMLElement>("#fun")!;
  const homeButton = book ?? perch.querySelector<HTMLButtonElement>(".lumi-call")!;
  const origin = book?.querySelector<HTMLElement>(".lumi-portrait") ?? perch;
  const fly = perch.querySelector<HTMLElement>(".lumi-anchor")!;
  const moth = fly.querySelector<HTMLButtonElement>("button")!;
  const face = moth.querySelector<HTMLElement>(".lumi-face")!;
  const bubble = fly.querySelector<HTMLElement>(".lumi-say")!;
  const light = perch.querySelector<HTMLElement>(".lumi-light")!;
  const start = origin.getBoundingClientRect();
  let x = start.left + start.width / 2, y = start.top + start.height / 2;
  let vx = 0, vy = 0, facing = 1, reached = false, returning = false;
  let pointerX = x - 120, pointerY = y - 75;
  let target: { x: number; y: number; until: number } | null = null;
  let pokes = 0, moodUntil = 0, messageUntil = 0, frame = 0;
  let last = performance.now(), mood: Mood = "starry-fly";
  let radius = 0, left = 0, right = 0, bottom = 0;

  function measure() {
    const body = getComputedStyle(document.body);
    radius = fly.offsetWidth / 2;
    left = parseFloat(body.paddingLeft) + radius;
    right = innerWidth - radius;
    bottom = innerHeight - parseFloat(body.paddingBottom) - radius;
  }

  // Decode offscreen once per flight. A failed or late pose never replaces
  // the last good picture, even if Lumi changes moods several times quickly.
  const poses = new Map<Mood, HTMLImageElement>();
  let disposed = false;
  for (const key of moods) {
    const image = new Image();
    image.alt = "";
    image.draggable = false;
    image.src = "/art/lumi/lumi-" + key + ".svg";
    image.decode().then(() => {
      if (disposed) return;
      poses.set(key, image);
      if (key === mood) face.replaceChildren(image);
    }, () => { /* Keep the previous expression. */ });
  }

  function express(next: Mood) {
    if (mood === next) return;
    mood = next;
    const ready = poses.get(next);
    if (ready) face.replaceChildren(ready);
  }

  function say(text: string) {
    bubble.textContent = text;
    messageUntil = performance.now() + 2600;
  }

  function clearLight() {
    target = null;
    light.hidden = true;
  }

  function home() {
    if (returning) return;
    returning = true;
    moodUntil = 0;
    reached = false;
    clearLight();
    bubble.textContent = "";
    express("starry-fly");
  }

  function poke() {
    if (returning || mood === "flop") return;
    clearLight();
    const [face, line] = boops[pokes++];
    express(face);
    say(line);
    moth.animate([{ transform: "scale(1.09,.9)" }, { transform: "scale(.97,1.04)" }, { transform: "none" }],
      { duration: 320 });
    moodUntil = performance.now() + (face === "flop" ? 6000 : face === "hurt" ? 3500 : 1800);
  }

  function chase(event: MouseEvent) {
    if (returning || event.target instanceof Element && event.target.closest("a,button,.lumi-perch")) return;
    if (mood === "flop" || mood === "hurt") return;
    target = { x: clamp(event.clientX, left, right), y: clamp(event.clientY, radius, bottom),
      until: performance.now() + 5000 };
    light.style.left = target.x + "px";
    light.style.top = target.y + "px";
    light.hidden = false;
    reached = false;
    moodUntil = 0;
    bubble.textContent = "";
  }

  function move(event: PointerEvent) {
    if (returning || event.pointerType === "touch") return;
    pointerX = event.clientX;
    pointerY = event.clientY;
  }

  function step(now: number) {
    const dt = clamp((now - last) / 1000, 0, .05);
    last = now;
    if (now > messageUntil && bubble.textContent) bubble.textContent = "";
    if (moodUntil && now >= moodUntil) {
      if (mood === "hurt" || mood === "flop") say("I’m okay now. Gentle boops only.");
      moodUntil = 0;
      pokes = 0;
    }

    // Settle just beside the cursor. Hold still when the pointer reaches Lumi.
    const side = pointerX > right - 1.6 * radius ? -1 : 1;
    let tx = clamp(pointerX + side * 1.4 * radius, left, right);
    let ty = clamp(pointerY - radius * .8, radius, bottom);
    if (returning) {
      const seat = origin.getBoundingClientRect();
      tx = seat.left + seat.width / 2;
      // A fast scroll can put the book several screens away. Follow the real
      // perch while visible and hand off once the entire moth is offscreen.
      ty = clamp(seat.top + seat.height / 2, -radius - 8, innerHeight + radius + 8);
    } else if (target) {
      tx = target.x;
      ty = target.y;
    } else if (moodUntil || Math.hypot(x - pointerX, y - pointerY) < radius * .8) {
      tx = x;
      ty = y;
      vx = vy = 0;
    }

    const dx = tx - x, dy = ty - y, distance = Math.hypot(dx, dy);
    const limit = returning ? 1050 : target ? 660 : clamp(innerWidth * .36, 310, 650);
    const speed = Math.min(returning ? 8 : 4, limit / Math.max(distance, 1));
    const ease = 1 - Math.exp(-dt * 11);
    vx += (dx * speed - vx) * ease;
    vy += (dy * speed - vy) * ease;
    x += vx * dt;
    y += vy * dt;

    if (returning && distance < 4) {
      if (document.activeElement === moth) homeButton.focus({ preventScroll: true });
      land();
      return;
    }
    if (target && (distance < 19 || now >= target.until)) {
      clearLight();
      if (distance < 19) {
        express("happy");
        say("Ooh, shiny. Mine now!");
        moodUntil = now + 1350;
      }
    }
    if (!returning && !moodUntil) {
      reached = distance < (reached ? 60 : 20) && !target;
      express(reached ? "happy" : "starry-fly");
    }

    const look = Math.abs(vx) > 22 ? vx : pointerX - x;
    if (Math.abs(look) > 20) facing = Math.sign(look);
    const flop = mood === "flop";
    const bob = flop ? 0 : Math.sin(now / 490) * (reached ? 2 : 4);
    fly.style.transform = `translate3d(${x - radius}px,${y - radius + bob}px,0)`;
    moth.style.scale = facing + " 1";
    moth.style.rotate = (flop ? 0 : clamp(vx * .04, -14, 14)) + "deg";
    if (bubble.textContent) {
      const shift = clamp(x, left - radius + 112, right + radius - 112) - x;
      bubble.style.marginLeft = shift + "px";
      bubble.toggleAttribute("data-below", y < radius + 72);
    }
    frame = requestAnimationFrame(step);
  }

  function key(event: KeyboardEvent) { if (event.key === "Escape") home(); }
  function visibility() {
    cancelAnimationFrame(frame);
    last = performance.now();
    if (!document.hidden) step(last);
  }
  const observer = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) home();
  });
  observer.observe(section);
  measure();
  say("Tap the sky and I’ll chase the light!");
  visibility();
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("resize", measure);
  window.addEventListener("keydown", key);
  document.addEventListener("visibilitychange", visibility);
  section.addEventListener("click", chase);

  return { home, poke, dispose() {
    disposed = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener("pointermove", move);
    window.removeEventListener("resize", measure);
    window.removeEventListener("keydown", key);
    document.removeEventListener("visibilitychange", visibility);
    section.removeEventListener("click", chase);
  } };
}
