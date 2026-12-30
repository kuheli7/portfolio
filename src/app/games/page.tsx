import Image from "next/image";
import Link from "next/link";
import { games, ids } from "@/games/catalog";
import { Progress } from "./Progress";

export const metadata = {
  title: "Games",
  description:
    "Four tiny illustrated games by Kuheli Begum. Jump through time, grow a garden, steer a moon boat and sort the midnight mail.",
};

export default function GamesPage() {
  return (
    <section className="arcade-shelf">
      <h1>
        <i aria-hidden="true" />
        Games
        <i aria-hidden="true" />
      </h1>
      <div className="game-grid">
        {ids.map((id) => {
          const game = games[id];
          return (
            <Link className="game-ticket" key={id} href={"/games/" + id} aria-label={"Play " + game.title}>
              <div className="game-window">
                <Image
                  src={"/games/" + id + "-cover.webp"}
                  alt=""
                  width={1100}
                  height={619}
                  unoptimized
                  loading="eager"
                />
                <span className="game-genre">{game.genre}</span>
                <Progress id={id} />
              </div>
              <div className="game-caption">
                <div>
                  <h2>{game.title}</h2>
                  <p>{game.caption}</p>
                </div>
                <span className="game-play" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6 5.2c0-1.6 1.7-2.5 3-1.7l11 6.8c1.3.8 1.3 2.6 0 3.4L9 20.5c-1.3.8-3-.1-3-1.7Z" />
                  </svg>
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
