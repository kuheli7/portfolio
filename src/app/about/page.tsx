import { About } from "@/components/About";
import "./about.css";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="about-page">
      <About />
    </div>
  );
}
