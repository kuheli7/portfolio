type Draw = (pose: string, x: number, y: number, height: number, direction: number, angle?: number) => void;
type Point = { x: number; y: number };
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (x: number) => x * x * (3 - 2 * x);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const move = (x: number, y: number) => `translate3d(${x}px,${y}px,0)`;

// Keep the current wave and glide across layout changes.
export const createBoatMotion = () => ({ time: 0, glide: 0, speed: 0, impact: -10, landed: false });

// Rebuild on resize only. All positions use the same origin as the tower actor.
// The painted stages are measured without the moving parts' transforms.
export function measureJourney(stage: HTMLElement, lower: HTMLElement, last: Point,
  height: number, mobile: boolean, journey: number, draw: Draw, motion = createBoatMotion()) {
  const find = (s: string) => lower.querySelector<HTMLElement>(s)!;
  const game = find(".yarn-game");
  const ball = find(".wool");
  const thread = game.querySelector("path")!;
  const cloud = find(".play-cloud");
  const fleet = find(".flotilla");
  const boat = find(".moon-boat");
  const star = find(".moon-boat i");
  const origin = stage.getBoundingClientRect();
  const top = lower.getBoundingClientRect().top - origin.top;
  const puff = cloud.getBoundingClientRect();
  const pond = find(".pond-stop").getBoundingClientRect();
  const w = fleet.offsetWidth, h = fleet.offsetHeight;
  const cloudX = puff.left - origin.left + puff.width * .5;
  const cloudY = puff.top - origin.top + puff.height * .51;
  const playSize = Math.min(puff.width * .28, 160);
  const radius = playSize * .215;
  const seatX = pond.width * .54 + w * .06;
  const seatY = pond.top - origin.top + pond.height * (mobile ? .5 : .54) + h * .30;
  fleet.style.setProperty("--charm", w * .13 + "px");
  ball.style.width = radius * 2 + "px";

  // Leave enough scroll for the landing even in a tall window. Time on the
  // cloud belongs to Certifications, so it costs no extra blank screen.
  const max = document.documentElement.scrollHeight - innerHeight - 12;
  const focus = innerHeight * .53 - origin.top - scrollY;
  const factor = clamp((max - journey) / Math.max(1, seatY - focus - journey + w * .46));
  const at = (y: number) => journey + (y - focus - journey) * factor;
  const end = Math.max(journey + 1, at(last.y));
  const catchAt = Math.max(end + 1, at(cloudY) - playSize * .48 * factor);
  const floatAt = Math.max(catchAt + 2, at(seatY));
  const release = mix(catchAt, floatAt, mobile ? .29 : .36);

  // Keep the loose end beside the ball. It trails above it in flight
  // and curls onto the cloud when the kitten bats the yarn.
  function yarnTail(x: number, y: number, roll: number, bounce: number) {
    const flying = Math.sin(Math.PI * roll);
    const r = radius;
    const tip = 1.35 - flying * 3.4 - bounce * .36;
    thread.setAttribute("d", `M${x} ${y - top}
      c${1.2*r} 0 ${r} ${tip*r} ${1.85*r} ${tip*r*.68}
      s${.9*r} ${-.23*r} ${1.15*r} ${.12*r}`);
    thread.style.strokeWidth = Math.max(1.4, r * .11) + "px";
  }

  // Scroll controls the fall. The landing and glide run on the wave clock
  // so a single wheel step can't skip a swing or freeze the hull mid-rock.
  let resting = false, seated = false;
  let fall = 0;
  function float(t: number) {
    const dt = t - motion.time;
    motion.time = t;
    if (seated && !motion.landed && t - motion.impact > 1.65) motion.impact = t;
    motion.landed = seated;
    // Critically damped approach, preserving velocity on scroll reversal.
    const target = seated ? 1 : 0;
    const gap = motion.glide - target;
    const rate = motion.speed + 3.8 * gap;
    const decay = Math.exp(-3.8 * dt);
    motion.glide = target + (gap + rate * dt) * decay;
    motion.speed = (motion.speed - 3.8 * rate * dt) * decay;
    const age = t - motion.impact;
    const rock = Math.sin(age * 6.2) * (1 - clamp(age / 1.65)) ** 3;
    const swell = Math.sin(t * 1.55);
    const pitch = Math.sin(t * 1.55 + .6) * 1.4 + Math.sin(t * 2.7) * .42;
    const angle = rock * 4 + pitch;
    const dx = w * (.28 * (motion.glide - .5) + .024 * Math.sin(t * .81));
    const dy = h * (.025 * rock + .014 * swell + .004 * Math.sin(t * 2.6));
    fleet.style.transform = move(dx, dy);
    boat.style.transform = `rotate(${angle}deg)`;
    star.style.transform = `rotate(${-angle * 2.6 + Math.sin(t * 2.1) * 3}deg)`;
    if (seated || fall > 0) {
      // Follow the actual cushion right up to contact, in either direction.
      // On phones stay in the gutter until the paws clear the certificate.
      const drop = fall * fall;
      const across = smooth(clamp(mobile ? (drop - .6) / .4 : fall));
      draw(fall < .8 ? "down" : "look", mix(cloudX - playSize * .33, seatX + dx, across),
        mix(cloudY, seatY + dy, drop), mix(playSize, h * .49, across), fall < .8 ? -1 : 1,
        14 * Math.sin(fall * Math.PI) + angle * across);
    }
    return { x: seatX - w * .06 + dx, y: seatY + h * .17 + dy,
      waterline: seatY + h * .177, w, h, age };
  }
  function still() {
    fleet.style.transform = move(0, 0);
    boat.style.transform = star.style.transform = "none";
    if (seated) draw("look", seatX, seatY, h * .49, 1);
  }

  function render(scroll: number, reduced: boolean) {
    // While the tower is in view the thread and boat stay at rest.
    if (!reduced && scroll < end - height && resting) return;
    resting = !reduced && scroll < end - height;
    const chase = clamp((scroll - end) / (catchAt - end));
    const play = clamp((scroll - catchAt) / (release - catchAt));
    fall = clamp((scroll - release) / (floatAt - release));
    const roll = reduced ? 1 : clamp((scroll - end + height * .8) / (catchAt - end));
    const bounce = reduced ? 0 : Math.sin(play * Math.PI * 3) ** 2;
    const bat = playSize * bounce;
    const paw = cloudX - playSize * .33 + bat * .1;
    const bx = mix(last.x, cloudX + playSize * .34 + bat * .24, smooth(roll));
    const by = mix(last.y - radius, cloudY - radius - bat * .21, roll * roll);
    const part = reduced ? 0 : smooth(clamp(fall * 3));
    game.style.opacity = String(1 - part);
    cloud.style.setProperty("--part", part * 43 + "%");
    cloud.style.opacity = String(1 - part * .95);
    ball.style.transform = move(bx - radius, by - top - radius) + ` rotate(${roll * 450 + bounce * 100}deg)`;
    yarnTail(bx, by, roll, bounce);

    seated = reduced ? scroll >= release : fall === 1;
    if (reduced) still();
    else float(motion.time);
    if (scroll < end || seated || fall > 0) return;
    if (reduced) {
      draw("lead", paw, cloudY, playSize, -1);
    } else if (chase < 1) {
      const jump = Math.sin(Math.PI * chase);
      draw("down", mix(last.x, paw, smooth(chase)),
        mix(last.y, cloudY, chase * chase) - height * .54 * jump,
        mix(height, playSize, chase), mobile ? -1 : 1, -12 * jump);
    } else {
      draw(bounce > .55 ? "follow" : "lead", paw, cloudY - bat * .075, playSize, -1, bounce * 4);
    }
  }
  return { end, render, float };
}
