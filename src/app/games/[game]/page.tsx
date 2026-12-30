import { notFound } from "next/navigation";
import { games, ids, type GameId } from "@/games/catalog";
import { Player } from "./Player";

export function generateStaticParams() {
  return ids.map((game) => ({ game }));
}

async function gameId(params: Promise<{ game: string }>) {
  const { game } = await params;
  const id = game as GameId;
  if (!ids.includes(id)) notFound();
  return id;
}

type Props = { params: Promise<{ game: string }> };

export async function generateMetadata({ params }: Props) {
  const game = games[await gameId(params)];
  return { title: game.title, description: game.caption };
}

export default async function PlayPage({ params }: Props) {
  const id = await gameId(params);
  return <Player key={id} id={id} />;
}
