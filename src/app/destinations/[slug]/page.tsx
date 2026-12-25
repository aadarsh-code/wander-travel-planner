import { ScrollScenes } from "@/components/animations/Effects";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { bySlug, destinations, coords, money } from "@/data/destinations";
import { Grid } from "@/components/destinations/Cards";
import { Gallery, Itinerary, Summary } from "@/components/destinations/Detail";
import { HeartButton } from "@/components/ui/Controls";
import Explorer from "@/components/map/Explorer";
import { url } from "@/config/site";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return destinations.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const d = bySlug((await params).slug);
  if (d)
    return {
      title: d.name + " travel guide",
      description: d.description,
      openGraph: { images: [d.heroImage] },
    };
}
export default async function Page({ params }: Props) {
  const d = bySlug((await params).slug);
  if (!d) notFound();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TouristDestination",
            name: d.name,
            description: d.description,
            image: url + d.heroImage,
          }),
        }}
      />
      <section className="cover photo">
        <Image
          src={d.slug === "iceland" ? d.gallery[5] : d.heroImage}
          preload
          fill
          sizes="(max-resolution: 1.25dppx) and (max-aspect-ratio: 1/1) 100vh, 100vw"
          alt={d.region}
          style={{
            objectPosition:
              d.slug === "iceland" ? "63% center" : d.imageFocalPoint,
          }}
        />
        <div className="wrap stack">
          <div className="label">
            {d.country} / {coords(d)}
          </div>
          <h1>{d.name}</h1>
          <p>{d.description}</p>
          <div className="row">
            <a className="btn accent" href="#guide">
              Explore the guide
            </a>
            <HeartButton d={d} />
          </div>
        </div>
      </section>
      <div className="wrap section" id="guide">
        <Gallery d={d} />
        <div className="guide">
          <div className="stack">
            <h2>At a glance.</h2>
            <dl className="facts">
              {Object.entries({
                "Our favorite months": d.season,
                "Suggested stay": d.suggestedDuration + " days",
                "Daily estimate": money(d.dailyBudget) + " USD",
                Currency: d.currency,
                Languages: d.language,
                "Where to go": [...new Set(d.attractions)].join(", "),
              }).map(([k, v]) => (
                <div key={k}>
                  <dt className="label">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="row">
              {d.categories.map((c) => (
                <Link
                  key={c}
                  className="inline"
                  href={"/destinations?category=" + encodeURIComponent(c)}
                >
                  {c}
                </Link>
              ))}
            </div>
            <h2 className="pt-12">Day by day.</h2>
            <Itinerary d={d} />
            <h3 className="pt-8">Travel notes</h3>
            <p>{d.tip}</p>
            <a
              className="inline"
              href={d.source}
              target="_blank"
              rel="noreferrer"
            >
              Official tourism guide ↗
            </a>
            <Explorer single place={d.slug} />
          </div>
          <Suspense>
            <Summary d={d} />
          </Suspense>
        </div>
        <div className="stack section">
          <h2>You might also like.</h2>
          <Grid
            list={destinations.filter((x) =>
              d.relatedDestinations.includes(x.slug),
            )}
          />
        </div>
      </div>
      <ScrollScenes />
    </>
  );
}
