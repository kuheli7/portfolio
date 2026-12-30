import { FeaturedWork } from "@/components/FeaturedWork";
import { MoreProjects } from "@/components/MoreProjects";
import { ArtImage } from "@/components/Theme";
import "./work.css";

export const metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <div className="work-page">
      <div className="work-sky">
        <h1>
          <span className="sr-only">Work</span>
          <ArtImage src="/art/work-title.webp" alt="" width={1800} height={450} loading="eager" />
        </h1>
        <FeaturedWork />
      </div>
      <MoreProjects />
    </div>
  );
}
