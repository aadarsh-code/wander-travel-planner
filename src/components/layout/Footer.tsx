import Link from "next/link";
import Image from "next/image";
import { links, socials } from "@/config/site";
import { categories, destinations } from "@/data/destinations";
import { articles } from "@/data/articles";
import Wordmark from "@/components/ui/Wordmark";
import Forms from "./Forms";
import { ArrowUp } from "lucide-react";
export default function Footer() {
  return (
    <>
      <section className="newsletter photo center">
        <Image
          fill
          src="/images/sunset-0.webp"
          alt="Sunset in Tuscany"
          sizes="100vw"
        />
        <div className="stack">
          <h2>
            Adventure is <em>calling.</em>
          </h2>
          <p>Discover remarkable places and unforgettable journeys.</p>
          <Forms />
        </div>
      </section>
      <footer>
        <div className="wrap">
          <div className="footergrid">
            <div>
              <Wordmark />
              <p>Beyond the Ordinary.</p>
              <p>
                Field notes and independent itineraries for curious travelers.
              </p>
              {Object.entries(socials).map(
                ([label, href]) =>
                  href && (
                    <a key={label} href={href}>
                      {label}
                    </a>
                  ),
              )}
            </div>
            <div>
              <span className="label">Places</span>
              {destinations.slice(0, 5).map((d) => (
                <Link key={d.slug} href={"/destinations/" + d.slug}>
                  {d.name}
                </Link>
              ))}
            </div>
            <div>
              <span className="label">Experiences</span>
              {categories.map((c) => (
                <Link key={c} href={"/destinations?category=" + c}>
                  {c}
                </Link>
              ))}
            </div>
            <div>
              <span className="label">Journal</span>
              {articles.slice(0, 3).map((a) => (
                <Link key={a.slug} href={"/journal/" + a.slug}>
                  {a.title}
                </Link>
              ))}
            </div>
            <div>
              <span className="label">Wander</span>
              {[...links, "Contact"].map((n) => (
                <Link key={n} href={"/" + n.toLowerCase()}>
                  {n}
                </Link>
              ))}
            </div>
          </div>
          <div className="row justify-between">
            <small>© {new Date().getFullYear()} WANDER.</small>
            <a className="row text-sm" href="#main">
              Back to top <ArrowUp size={17} />
            </a>
          </div>
          <div aria-hidden className="brand giant reveal">
            WANDER<span>.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
