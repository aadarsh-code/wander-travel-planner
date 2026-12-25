import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, cover, minutes } from "@/data/articles";
import { destinations, pad } from "@/data/destinations";
import Reading from "@/components/journal/Reading";
import JournalCards from "@/components/journal/Cards";
import { url } from "@/config/site";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}
async function get({ params }: Props) {
  const { slug } = await params;
  return articles.find((a) => a.slug === slug) || notFound();
}
export async function generateMetadata(props: Props) {
  const a = await get(props);
  return {
    title: a.title,
    description: a.excerpt,
    openGraph: { images: [cover(a)], type: "article" as const },
  };
}
export default async function Page(props: Props) {
  const a = await get(props),
    d = destinations[a.place];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: a.title,
            datePublished: a.date,
            image: url + cover(a),
          }),
        }}
      />
      <Reading>
        <div className="cover photo article-cover">
          <Image src={cover(a)} sizes="100vw" preload fill alt={d.name} />
          <div className="wrap stack">
            <p className="label">
              {a.category} / {a.date} · {minutes(a)} min read
            </p>
            <h1>{a.title}</h1>
          </div>
        </div>
        <div className="article wrap section">
          <nav className="stack">
            <span className="label">In this story</span>
            {a.sections.map(([title], i) => (
              <a key={title} href={"#part" + i}>
                {pad(i + 1)} · {title}
              </a>
            ))}
          </nav>
          <div className="stack">
            {a.sections.map(([title, body], i) => (
              <section key={title} className="stack" id={"part" + i}>
                <h2>{title}</h2>
                <p>{body}</p>
                {i === 0 && (
                  <div className="photo">
                    <Image
                      fill
                      sizes="(max-width:760px) 90vw, 700px"
                      src={d.gallery[3]}
                      alt={d.region}
                    />
                  </div>
                )}
                {i === 1 && <blockquote>“{a.quote}”</blockquote>}
              </section>
            ))}
            <Link className="inline" href={"/destinations/" + d.slug}>
              Explore {d.name} ↗
            </Link>
          </div>
        </div>
      </Reading>
      <div className="wrap section stack">
        <h2>Keep reading.</h2>
        <JournalCards except={a.slug} />
      </div>
    </>
  );
}
