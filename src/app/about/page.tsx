import { About } from "@/components/About";
import { PageTitle } from "@/components/ui";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="page reading">
      <PageTitle title="About" art="books" />
      <About />
    </div>
  );
}
