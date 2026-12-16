import Link from "next/link";
import { areaPages } from "@/lib/areas";
import { services } from "@/lib/site";

export default function AreaLinks({ service }: { service: string }) {
  const name = services.find((s) => s.slug === service)!.name;
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24">
      <h2 className="text-4xl">Areas we serve</h2>
      <div className="mt-8 flex flex-wrap gap-4">
        {areaPages
          .filter((a) => a.service === service)
          .map((a) => (
            <Link key={a.slug} className="border-2 border-border p-5 font-display text-xl uppercase hover:border-accent hover:text-accent" href={`/services/${service}/${a.slug}`}>
              {name} {a.town}
            </Link>
          ))}
      </div>
    </section>
  );
}
