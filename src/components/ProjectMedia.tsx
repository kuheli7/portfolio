import Image from "next/image";
import { ArtImage } from "./Theme";
import type { Media } from "@/data/projects";
import { DemoVideo } from "./DemoVideo";
import { VoiceNavArt } from "./VoiceNavArt";

export function ProjectMedia({ media, preview = false }: { media: Media; preview?: boolean }) {
  if (media.kind === "voicenav") {
    return preview ? (
      <DemoVideo src="/media/voicenav.mp4" poster="/media/voicenav-poster.webp"
        width={960} height={540} label="VoiceNav opens the cheapest item by voice" preview />
    ) : <VoiceNavArt />;
  }
  if (media.kind === "video") return <DemoVideo {...media} preview={preview} />;
  const Picture = media.src.startsWith("/art/") ? ArtImage : Image;
  return (
    <Picture
      src={media.src}
      width={media.width}
      height={media.height}
      alt={media.alt}
      unoptimized
      className="w-full"
    />
  );
}

export function MountedPreview({ media }: { media: Media }) {
  return (
    <div className="preview-mat">
      <div className="preview-screen">
        <ProjectMedia media={media} preview />
      </div>
    </div>
  );
}
