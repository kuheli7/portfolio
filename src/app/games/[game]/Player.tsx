"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowLeftIcon, PauseIcon, PlayIcon } from "@/components/icons";
import { type Action, games, type GameId } from "@/games/catalog";
import { Session, type Display } from "@/games/session";

function SoundIcon({ quiet }: { quiet: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M11 4 5 9H2v6h3l6 5Z" />
      <path d={quiet ? "M16 9l6 6m0-6-6 6" : "M15 8q4 4 0 8M18 5q7 7 0 14"} />
    </svg>
  );
}

export function Player({ id }: { id: GameId }) {
  const game = games[id];
  const canvas = useRef<HTMLCanvasElement>(null);
  const session = useRef<Session | null>(null);
  const [display, update] = useState<Display>();
  const [wide, expand] = useState(false);
  useEffect(() => {
    const player = new Session(id, canvas.current!, update);
    session.current = player;
    return () => {
      player.dispose();
      session.current = null;
    };
  }, [id]);

  const phase = display?.phase ?? "loading";
  const result = display?.result,
    level = display?.level ?? 0,
    record = display?.records[level];
  const playing = phase === "playing",
    ready = phase === "ready",
    paused = phase === "paused";
  const last = level === game.levels.length - 1;
  function startTouch(e: PointerEvent<HTMLElement>, action?: Action) {
    if (e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = e.currentTarget.getBoundingClientRect();
    session.current?.touch(
      e.pointerId,
      action,
      ((e.clientX - rect.left) * 960) / rect.width,
      ((e.clientY - rect.top) * 540) / rect.height,
    );
  }
  function stopTouch(e: PointerEvent<HTMLElement>) {
    session.current?.release(e.pointerId);
  }

  return (
    <section className="game-room" data-wide={wide} data-game={id}>
      <div className="game-console">
        <header>
          <Link href="/games" aria-label="Back to Games">
            <ArrowLeftIcon />
            <span>Games</span>
          </Link>
          <h1>{game.title}</h1>
          <div>
            <button
              type="button"
              aria-label={display?.muted ? "Enable sounds" : "Mute sounds"}
              onClick={() => session.current?.mute()}
            >
              <SoundIcon quiet={!!display?.muted} />
            </button>
            <button
              type="button"
              aria-label={wide ? "Exit large view" : "Large view"}
              aria-pressed={wide}
              onClick={() => expand(!wide)}
            >
              <svg
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d={wide ? "M8 2v6H2m20 0h-6V2M8 22v-6H2m20 0h-6v6" : "M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"} />
              </svg>
            </button>
          </div>
        </header>
        <div className="game-hud">
          <select
            aria-label="Level"
            value={level}
            disabled={!display || phase === "failed"}
            onChange={(e) => session.current?.level(Number(e.target.value))}
          >
            {game.levels.map((name, i) => (
              <option key={name} value={i}>
                {i + 1}. {name} {"★".repeat(display?.records[i]?.stars || 0)}
              </option>
            ))}
          </select>
          <span>{display?.metric}</span>
          <span>{display?.status}</span>
          <b>{display?.score ?? 0} pts</b>
          <button
            type="button"
            aria-label="Restart level"
            title="Restart level"
            disabled={!display}
            onClick={() => session.current?.level(level, true)}
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 10a8 8 0 1 1 1.6 7M3 4v6h6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label={playing ? "Pause" : "Play"}
            title="Pause or resume (P)"
            disabled={!playing && !paused && !ready}
            onClick={() => (playing ? session.current?.pause() : session.current?.play())}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>
        </div>
        <div className="game-screen">
          <canvas
            ref={canvas}
            width={1440}
            height={810}
            tabIndex={0}
            aria-label={game.title + " play area"}
            aria-describedby="game-guide"
            onPointerDown={(e) => startTouch(e)}
            onLostPointerCapture={stopTouch}
            onPointerCancel={stopTouch}
            onPointerUp={stopTouch}
            onContextMenu={(e) => e.preventDefault()}
          />
          {phase === "loading" && (
            <div className="game-overlay" role="status">
              Opening {game.title}…
            </div>
          )}
          {phase === "failed" && (
            <div className="game-overlay">
              The artwork couldn’t load. <button onClick={() => location.reload()}>Reload</button>
            </div>
          )}
          {(paused || result) && (
            <div className="game-overlay" role="status">
              {result && result.stars > 0 && (
                <div className="medals" aria-label={result.stars + " stars"}>
                  {"★".repeat(result.stars)}
                  <span>{"★".repeat(3 - result.stars)}</span>
                </div>
              )}
              <h2>{paused ? "Paused" : result?.stars ? game.levels[level] + " complete" : "Try again?"}</h2>
              <p>{paused ? game.instructions : result?.message}</p>
              <div className="game-actions">
                {paused ? (
                  <button onClick={() => session.current?.play()}>Resume</button>
                ) : (
                  <>
                    {!!result?.stars && !last && (
                      <button onClick={() => session.current?.level(level + 1, true)}>Next level</button>
                    )}
                    {!!result?.stars && last && <Link href="/games">Choose a game</Link>}
                    <button onClick={() => session.current?.level(level, true)}>Play again</button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
        <div className="game-deck">
          <div id="game-guide">
            <p aria-live="polite">{ready || paused ? game.instructions : display?.hint}</p>
            <small>{game.tip}</small>
          </div>
          {ready ? (
            <button className="game-start" onClick={() => session.current?.play()}>
              <PlayIcon />
              Play
            </button>
          ) : playing ? (
            <div className="game-inputs">
              {game.controls.map(([action, text]) => (
                <button
                  key={action}
                  type="button"
                  aria-label={action === "left" || action === "right" ? action : text}
                  onPointerDown={(e) => startTouch(e, action)}
                  onLostPointerCapture={stopTouch}
                  onPointerUp={stopTouch}
                  onPointerCancel={stopTouch}
                  onContextMenu={(e) => e.preventDefault()}
                  onClick={(e) => {
                    if (e.detail === 0) {
                      session.current?.touch(-1, action);
                      session.current?.release(-1);
                    }
                  }}
                >
                  {text}
                </button>
              ))}
            </div>
          ) : null}
        </div>
        <div className="game-record">
          <span>★★★ &nbsp; {game.target}</span>
          <span>
            {record?.stars ? "Best  " + record.score + " pts  " + "★".repeat(record.stars) : "No score yet"}
          </span>
        </div>
      </div>
    </section>
  );
}
