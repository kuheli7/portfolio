import Image from "next/image";
import { profile } from "@/data/profile";
import { CopyEmail } from "./CopyEmail";
import { ExternalIcon, FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { LinkedInQR } from "./LinkedInQR";

export function Contact() {
  return (
    <>
      <div className="greeting">
        <p>
          I’m open to full-stack and SDE roles, and happy to talk about cloud, data or AI work.
          Email is the quickest way to reach me, and I’m glad to talk through timing.
        </p>
        <Image src="/art/wave.webp" alt="A kitten waving hello" width={480} height={448} unoptimized loading="eager" />
      </div>
      <div className="contact-list">
        <div className="card">
          <a href={`mailto:${profile.email}`}><MailIcon /> {profile.email}</a>
          <CopyEmail email={profile.email} />
        </div>
        <div className="card">
          <a href={profile.linkedin}><LinkedInIcon /> LinkedIn <ExternalIcon /></a>
          <LinkedInQR />
        </div>
        <div className="card">
          <a href={profile.github}><GitHubIcon /> GitHub <ExternalIcon /></a>
        </div>
        <div className="card">
          <a href={profile.resume} target="_blank" rel="noopener"><FileIcon /> Résumé <ExternalIcon /></a>
        </div>
      </div>
    </>
  );
}
