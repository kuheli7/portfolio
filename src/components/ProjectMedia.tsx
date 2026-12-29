import Image from "next/image";
import type { Media } from "@/data/projects";
import { DemoVideo } from "./DemoVideo";
import { VoiceNavArt } from "./VoiceNavArt";

export function ProjectMedia({ media, preview = false }: { media: Media; preview?: boolean }) {
  if (media.kind === "voicenav") return <VoiceNavArt />;
  if (media.kind === "video") return <DemoVideo {...media} preview={preview} />;
  return (
    <Image
      src={media.src}
      width={media.width}
      height={media.height}
      alt={media.alt}
      unoptimized
      className={preview ? "absolute inset-0 h-full w-full object-contain p-[9%]" : "w-full"}
    />
  );
}
