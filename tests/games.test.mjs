// Run with node tests/games.test.mjs. Only the existing TypeScript dev dependency is needed.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import ts from "typescript";
const require = createRequire(import.meta.url);
require.extensions[".ts"] = (m, p) =>
  m._compile(
    ts.transpile(fs.readFileSync(p, "utf8"), { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS }),
    p,
  );
const games = {
  minute: require("../src/games/minute").Minute,
  teacup: require("../src/games/teacup").Teacup,
  ripple: require("../src/games/ripple").Ripple,
  post: require("../src/games/post").Post,
};
const make = (id, i = 0) => new games[id](i, () => {});
const tick = (r, n = 1) => {
  for (let i = 0; i < n; i++) r.tick(1 / 120);
};
const press = (r, k) => {
  r.press(k);
  r.release(k);
};

// Play through using the same action handlers as the player and a fixed 120 Hz clock.
function solve(id, i) {
  const r = make(id, i);
  if (id === "post") {
    for (let j = 0; j < 13000 && !r.result; j++) {
      for (const l of r.letters) {
        if (l.x < 315 && l.x > 221 && (l.seal === 0) !== r.sun) press(r, "a");
        if (l.x < 570 && l.x > 487 && l.lane === 3 && (l.seal === 1) !== r.moon) press(r, "b");
      }
      tick(r);
    }
  }
  if (id === "teacup") {
    for (let j = 0; j < 7000 && !r.result; j++) {
      const s = r.row % 2 ? "left" : "right";
      r.held.clear();
      const near = r.row === r.beeRow && Math.hypot(r.x - r.beeX, r.y - r.beeY) < 30;
      r.press(r.airborne || near ? "brake" : s);
      tick(r);
    }
  }
  if (id === "minute") {
    r.press("right");
    for (let j = 0; j < 7300 && !r.result; j++) {
      if (r.onPad) {
        press(r, "echo");
        tick(r, 33);
      }
      const p = r.pose;
      if (
        i !== 3 &&
        !p.air &&
        r.shards.some((s, index) => index < r.echoes.length && !s.found && s.x - p.x > 65 && s.x - p.x < 100)
      )
        press(r, "jump");
      if (!p.air && r.course.ledges.some(([l, , y]) => l > p.x && l - p.x < 85 && y < p.y && p.y - y < 119))
        press(r, "jump");
      tick(r);
    }
  }
  if (id === "ripple") {
    const goals = [...r.stars, { x: 850, y: 80 }];
    for (const g of goals) {
      for (let j = 0; j < 12 && !g.found && !r.result; j++) {
        const dx = r.boat.x - g.x,
          dy = r.boat.y - g.y,
          d = Math.hypot(dx, dy);
        r.tap(r.boat.x + (dx * 33) / d, r.boat.y + (dy * 33) / d);
        for (let step = 0; step < 180 && !r.result; step++) {
          tick(r);
          if (g.found) break;
        }
        press(r, "brake");
        tick(r, 20);
      }
    }
  }
  assert.equal(r.result?.stars, 3, id + " level " + (i + 1) + " " + JSON.stringify(r.result));
}

for (const id in games)
  test(id + " has a three-star route through every level", () => {
    for (let i = 0; i < 6; i++) solve(id, i);
  });
test("clock expiry, missed mail, and completed rounds", () => {
  for (const id of ["minute", "teacup"]) {
    const r = make(id);
    tick(r, 7500);
    assert.equal(r.result.stars, 0);
    const t = r.time;
    tick(r);
    assert.equal(r.time, t);
  }
  const post = make("post");
  post.queue.fill(2);
  tick(post, 6000);
  assert.equal(post.result.stars, 0);
});
test("the controls can slow a shift, drop an echo and stop a boat", () => {
  const post = make("post");
  press(post, "slow");
  tick(post, 120);
  assert.ok(post.letters[0].x < 150);
  assert.equal(post.charges, 1);
  const m = make("minute");
  press(m, "echo");
  assert.equal(m.echoes.length, 0);
  m.press("right");
  tick(m, 82);
  press(m, "echo");
  assert.equal(m.echoes.length, 1);
  assert.equal(m.pose.x, 52);
  const water = make("ripple");
  water.tap(62, 438);
  tick(water, 12);
  assert.ok(water.vx > 180);
  press(water, "brake");
  assert.ok(water.vx < 35);
});
test("records persist and storage denial is harmless", () => {
  const { book, remember } = require("../src/games/catalog");
  const memory = new Map();
  try {
    globalThis.localStorage = { getItem: (key) => memory.get(key), setItem: (key, v) => memory.set(key, v) };
    const records = [{ stars: 2, score: 700 }];
    remember("post", records);
    assert.deepEqual(book("post")[0], records[0]);
    assert.equal(book("minute")[0].stars, 0);
    globalThis.localStorage = {
      getItem: () => {
        throw Error();
      },
      setItem: () => {
        throw Error();
      },
    };
    remember("post", records);
    assert.equal(book("post").length, 0);
  } finally {
    delete globalThis.localStorage;
  }
});
