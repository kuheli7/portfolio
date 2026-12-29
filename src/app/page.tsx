import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { Hero } from "@/components/Hero";
import { ProjectPainting } from "@/components/ProjectPainting";
import { caseStudies, designSites } from "@/data/projects";
import { intro } from "@/data/story";

function SeeAll({ page }: { page: string }) {
  return (
    <span className="see-all">
      See all<span className="sr-only"> {page}</span> <ArrowRightIcon />
    </span>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <div className="previews page wide">
        <section id="work">
          <header>
            <h2>Featured work</h2>
            <Link href="/work"><SeeAll page="work" /></Link>
          </header>
          <ul className="shelf">
            {caseStudies.map(({ slug, name }) => (
              <li key={slug}>
                <Link className="card card-hover" href={`/projects/${slug}`}>
                  <ProjectPainting slug={slug} />
                  <span>{name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section id="designs">
          <header>
            <h2>Designs</h2>
            <Link href="/designs"><SeeAll page="designs" /></Link>
          </header>
          <ul className="grid gap-3 sm:grid-cols-3">
            {designSites.slice(0, 3).map(site => (
              <li key={site.name}>
                <Link className="card card-hover flex items-center gap-4 p-3 text-ink" href={`/designs#${site.id}`}>
                  <Image {...site.desktop} alt="" className="aspect-[1.6] w-1/3 rounded-lg object-cover object-top" unoptimized />
                  {site.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <div className="grid gap-4 md:grid-cols-[1.8fr_1fr]">
          <Link id="about" href="/about" className="card card-hover p-5">
            <div className="flex items-center justify-between"><h2>About</h2><SeeAll page="about" /></div>
            <p className="mt-1 text-[15px]">{intro}</p>
          </Link>
          <Link id="contact" href="/contact" className="card card-hover flex items-center justify-between gap-4 p-5">
            <div>
              <h2>Say hello</h2>
              <SeeAll page="contact options" />
            </div>
            <Image src="/art/envelope.webp" alt="" width={300} height={218} className="w-20" unoptimized />
          </Link>
        </div>
      </div>
    </>
  );
}
