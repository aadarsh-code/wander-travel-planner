import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { articles, cover, minutes } from "@/data/articles";
export default function JournalCards({ except }: { except?: string }) {
  return (
    <div className={except ? "articles" : "articles issue"}>
      {articles
        .filter((a) => a.slug !== except)
        .slice(0, except ? 2 : 6)
        .map((a, i) => (
          <Link
            key={a.slug}
            className="article-card stack"
            href={"/journal/" + a.slug}
          >
            <div className="photo">
              <Image
                src={cover(a)}
                fill
                alt={a.title}
                sizes="(max-width:760px) 90vw, 52vw"
              />
            </div>
            <div className="article-info">
              <div className="label">
                {a.category} / {minutes(a)} min read ·{" "}
                <time dateTime={a.date}>
                  {new Date(a.date).toLocaleDateString("en-GB", {
                    month: "short",
                    year: "numeric",
                    timeZone: "UTC",
                  })}
                </time>
              </div>
              <h3>{a.title}</h3>
              <p>{a.excerpt}</p>
              {!except && i === 0 && (
                <span className="inline">
                  Read the story <ArrowUpRight />
                </span>
              )}
            </div>
          </Link>
        ))}
    </div>
  );
}
