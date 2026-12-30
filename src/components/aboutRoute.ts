// The two tower plates share a 1254 × 2338 coordinate system. Each pair
// marks a painted dot or a bend in a missing section. Only the latter
// sections need ink. Both use the same Catmull-Rom curve for travel.
type Point = [number, number];

function route(dots: Point[], gaps: [number, number][]) {
  let ink = "";
  let length = 0;
  const samples = [{ x: dots[0][0], y: dots[0][1], length }];
  for (let i = 0; i < dots.length - 1; i++) {
    const [ax, ay] = dots[i - 1] ?? dots[i];
    const [x, y] = dots[i], [u, v] = dots[i + 1];
    const [bx, by] = dots[i + 2] ?? dots[i + 1];
    const cx = x + (u - ax) / 6, cy = y + (v - ay) / 6;
    const dx = u - (bx - x) / 6, dy = v - (by - y) / 6;
    for (const [start, end] of gaps) {
      if (i === start) ink += `M${x} ${y}`;
      if (i >= start && i < end) ink += `C${cx} ${cy} ${dx} ${dy} ${u} ${v}`;
    }
    // Arc length keeps the cloud moving evenly around the tight bends.
    const steps = Math.ceil(Math.hypot(u - x, v - y) / 3);
    for (let j = 1; j <= steps; j++) {
      const t = j / steps, s = 1 - t;
      const px = s**3*x + 3*s*s*t*cx + 3*s*t*t*dx + t**3*u;
      const py = s**3*y + 3*s*s*t*cy + 3*s*t*t*dy + t**3*v;
      const last = samples[samples.length - 1];
      length += Math.hypot(px - last.x, py - last.y);
      samples.push({ x: px, y: py, length });
    }
  }
  function at(distance: number) {
    let lo = 0, hi = samples.length - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (samples[mid].length < distance) lo = mid;
      else hi = mid;
    }
    const a = samples[lo], b = samples[hi];
    const t = Math.max(0, Math.min(1, (distance - a.length) / (b.length - a.length)));
    return { x: a.x + t * (b.x - a.x), y: a.y + t * (b.y - a.y) };
  }
  return { gaps: ink, length, at };
}

export const routes = [
  route([
    [761,551], [734,560], [697,581], [665,609], [648,638], [646,658],
    [656,677], [683,692], [708,701], [720,719], [710,743], [681,762],
    [635,784], [603,801], [577,823], [567,846], [575,866], [592,878],
    [611,883], [662,881], [720,882], [768,897], [808,910],
  ], [[18,22]]),
  route([
    [1008,1000], [1054,1029], [1083,1082], [1060,1150], [981,1202],
    [890,1235], [801,1261], [748,1277], [694,1295], [656,1318],
    [628,1343], [617,1365], [622,1391], [641,1415], [676,1437],
    [726,1457], [786,1472], [865,1484], [940,1508], [1010,1537],
    [1068,1561], [1105,1583], [1136,1611], [1151,1646], [1145,1675],
    [1128,1698], [1097,1721], [1070,1734],
  ], [[0,6], [15,20]]),
  route([
    [859,1800], [807,1801], [751,1812], [709,1828], [670,1848],
    [644,1876], [638,1890], [642,1914], [660,1935], [694,1958],
    [736,1976], [788,1998], [849,2023], [907,2051], [942,2075],
    [963,2097], [972,2127], [969,2148], [956,2168], [927,2188],
  ], [[0,2]]),
];
