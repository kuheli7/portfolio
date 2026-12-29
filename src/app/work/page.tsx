import { FeaturedWork } from "@/components/FeaturedWork";
import { MoreProjects } from "@/components/MoreProjects";
import { PageTitle } from "@/components/ui";

export const metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <div className="page">
      <PageTitle title="Work" art="satchel" />
      <FeaturedWork />
      <MoreProjects />
    </div>
  );
}
