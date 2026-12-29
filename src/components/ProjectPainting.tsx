import Image from "next/image";

export function ProjectPainting({ slug, eager }: { slug: string; eager?: boolean }) {
  const name = slug.replace("policy-tree-editor", "policy-tree").replace("app-review-battlecard", "battlecard");
  return (
    <div className="painting">
      <Image src={`/art/proj-${name}.webp`} alt="" width={512} height={512}
        loading={eager ? "eager" : "lazy"} unoptimized />
    </div>
  );
}
