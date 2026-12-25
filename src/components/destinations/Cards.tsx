import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeartButton } from "@/components/ui/Controls";
import { money, type Destination } from "@/data/destinations";
const collectionPhotos: Record<string, number> = {
  "new-zealand": 0,
  switzerland: 4,
};
export function Card({
  d,
  query = "",
  layout = "standard",
}: {
  d: Destination;
  query?: string;
  layout?: "standard" | "lead" | "side";
}) {
  return (
    <article className={"destination " + layout}>
      <Link className="card-link" href={"/destinations/" + d.slug + query}>
        <div className="photo">
          <Image
            sizes={
              layout === "lead"
                ? "(max-width:760px) 90vw, 52vw"
                : layout === "side"
                  ? "(max-width:760px) 32vw, 20vw"
                  : "(max-width:760px) 88vw, (max-width:1100px) 45vw, 32vw"
            }
            src={
              layout === "lead"
                ? d.heroImage
                : layout === "side"
                  ? d.gallery[collectionPhotos[d.slug] ?? 1]
                  : d.thumbnail
            }
            style={{
              objectPosition: layout === "lead" ? d.imageFocalPoint : "center",
            }}
            fill
            alt={d.name + ", " + d.region}
          />
          <span>{d.description}</span>
        </div>
        <div className="caption">
          <div className="row justify-between">
            <div className="label">
              {d.name === d.country ? d.region : d.country} · {d.categories[0]}
            </div>
          </div>
          <div className="name-line">
            <h3>{d.name}</h3>
            <ArrowRight />
          </div>
          <p className="muted">
            {d.suggestedDuration} days · Est. from {money(d.estimatedPrice)}
            <span className="price-unit"> per person</span>
          </p>
        </div>
      </Link>
      <HeartButton d={d} />
    </article>
  );
}
export function Grid({
  list,
  query = "",
}: {
  list: Destination[];
  query?: string;
}) {
  return (
    <div className="destgrid">
      {list.map((d) => (
        <Card d={d} key={d.slug} query={query} />
      ))}
    </div>
  );
}
