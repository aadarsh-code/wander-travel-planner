import Image from "next/image";
import Link from "next/link";
export const metadata = { title: "Our story" };
export default function Page() {
  return (
    <>
      <div className="cover photo">
        <Image
          src="/images/iceland-5.webp"
          fill
          preload
          sizes="100vw"
          alt="Kirkjufell and its waterfalls"
        />
        <div className="wrap stack">
          <p className="label">About Wander</p>
          <h1>
            Beyond the <em>Ordinary.</em>
          </h1>
        </div>
      </div>
      <section className="wrap section split">
        <h2>
          Start with a place.
          <br />
          <em>Leave room to wander.</em>
        </h2>
        <div className="stack">
          <p>
            WANDER is an independent travel discovery project built around a
            simple question. What would you notice if you made one fewer stop?
          </p>
          <p>
            Each field guide pairs a landscape with a handful of days on the
            ground. Follow the suggested route, save a photograph that catches
            your eye or build a journey across several places.
          </p>
          <p>
            Our budgets are illustrative and our itineraries are starting
            points. Check local sources for opening times and current conditions
            before traveling.
          </p>
          <Link className="inline" href="/contact">
            Get in touch ↗
          </Link>
        </div>
      </section>
    </>
  );
}
