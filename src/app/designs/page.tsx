import { Designs } from "@/components/Designs";
import { PageTitle } from "@/components/ui";

export const metadata = { title: "Designs" };

export default function DesignsPage() {
  return (
    <div className="page wide">
      <PageTitle title="Designs" art="quill" />
      <Designs />
    </div>
  );
}
