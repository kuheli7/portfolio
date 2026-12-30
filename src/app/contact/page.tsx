import { Contact } from "@/components/Contact";
import { PageTitle } from "@/components/ui";
import "./contact.css";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="page reading">
      <PageTitle title="Say hello" art="envelope" />
      <Contact />
    </div>
  );
}
