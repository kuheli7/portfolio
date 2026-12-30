import { ArtImage } from "@/components/Theme";
import Link from "next/link";
import { ArrowLeftIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-md px-4 py-16 text-center">
      <div className="card p-6">
        <ArtImage className="mx-auto w-32" src="/art/reach.webp" alt="" width={480} height={502} />
        <p className="mt-4 text-sm">404</p>
        <h1 className="mt-2 text-[26px]">This page wandered off</h1>
        <p className="mt-3">Cats do that. The page you were looking for isn’t here, but everything else is.</p>
        <Link href="/" className="button primary mt-6"><ArrowLeftIcon /> Back home</Link>
      </div>
    </section>
  );
}
