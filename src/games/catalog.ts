export const games = {
  minute: {
    title: "The Borrowed Minute",
    genre: "Time-loop platformer",
    target: "All stars, no falls, under 45s",
    caption: "Leave an echo of yourself to open the clockwork bridges.",
    instructions:
      "Stand on a blue pad and rewind. Your echo will repeat the route and hold the bridge while you carry the letter across.",
    tip: "Move with ← →, jump with Space and rewind with R.",
    controls: [
      ["left", "←"],
      ["right", "→"],
      ["jump", "Jump"],
      ["echo", "Rewind"],
    ],
    levels: ["First echo", "Up on the roof", "Twice around", "The high road", "Three wishes", "Midnight express"],
  },
  teacup: {
    title: "A Garden in a Teacup",
    genre: "Balance & physics",
    target: "No stumbles, under 20s",
    caption: "Tilt the garden and roll a single drop through the flowers.",
    instructions:
      "Roll through the glowing buds. Slow down near each leaf tip to land on the next leaf, then drop into the cup.",
    tip: "Hold either side to tilt. Use ← → and hold Space to brake.",
    controls: [
      ["left", "← Tilt"],
      ["brake", "Brake"],
      ["right", "Tilt →"],
    ],
    levels: ["Morning dew", "Wild roses", "Honeybee lane", "Sweet peas", "Bellflower bend", "Full bloom"],
  },
  ripple: {
    title: "Ripple",
    genre: "Water & momentum",
    target: "Finish within par",
    caption: "Make waves to steer a tiny moon boat between the lilies.",
    instructions:
      "Tap behind the boat to push it away from the splash. Collect all three stars and slip through the lantern arch.",
    tip: "Tap the water or use the arrow keys. Space calms the boat.",
    controls: [["brake", "Calm water"]],
    levels: ["Still waters", "Lotus lane", "The narrows", "Eddy pools", "Crosscurrents", "Starfall"],
  },
  post: {
    title: "The Moonlit Post Office",
    genre: "Quick thinking",
    target: "Match every seal",
    caption: "Flip the brass switches and send every letter to its matching seal.",
    instructions:
      "Switch A sends mail to the sun or onward to B. Switch B splits moons from hearts. Flip each switch before the letter reaches it.",
    tip: "Tap A or B, or press those keys. Space slows the belts.",
    controls: [
      ["a", "Switch A"],
      ["b", "Switch B"],
      ["slow", "Slow time"],
    ],
    levels: ["Night shift", "Love letters", "Express mail", "Starlight rush", "Double postage", "Last collection"],
  },
} as const;

export type GameId = keyof typeof games;
export const ids = Object.keys(games) as GameId[];
export type Action = (typeof games)[GameId]["controls"][number][0] | "up" | "down";
export type RecordBook = { stars: number; score: number }[];

export function book(id: GameId): RecordBook {
  try {
    const data = JSON.parse(localStorage.getItem("kuheli.games.1." + id) || "[]");
    if (Array.isArray(data))
      return games[id].levels.map((_, i) => ({
        stars: Math.max(0, Math.min(3, Number(data[i]?.stars) || 0)),
        score: Math.max(0, Number(data[i]?.score) || 0),
      }));
  } catch {
    /* The games also run without storage. */
  }
  return [];
}

export function remember(id: GameId, scores: RecordBook) {
  try {
    localStorage.setItem("kuheli.games.1." + id, JSON.stringify(scores));
  } catch {}
}
