import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { coords, destinations, money } from "@/data/destinations";
export function Intro() {
  return (
    <section className="section split philosophy">
      <div className="stack">
        <div className="label rule">01 / Our philosophy</div>
        <h2 className="words">
          {"The world is too beautiful to stay in one place."
            .split(" ")
            .map((w, i) => (
              <span key={i} className={i === 4 || i >= 8 ? "italic" : ""}>
                {w}{" "}
              </span>
            ))}
        </h2>
        <p className="muted">
          Take the early boat across the sound. Stay for the rain and watch new
          waterfalls appear along the cliffs. We build our itineraries around
          moments worth waiting for.
        </p>
        <Link href="/about" className="inline">
          Our Story <ArrowUpRight />
        </Link>
      </div>
      <figure className="collage">
        <div className="photo reveal">
          <Image
            src="/images/new-zealand-1.webp"
            alt="Reflections on Milford Sound"
            sizes="45vw"
            fill
            className="parallax"
          />
        </div>
        <div className="photo reveal">
          <Image
            src="/images/new-zealand-2.webp"
            alt="Water falling through the forest in Fiordland"
            fill
            sizes="25vw"
            className="parallax"
          />
        </div>
        <figcaption className="label">
          Milford Sound
          <br />
          New Zealand
        </figcaption>
      </figure>
    </section>
  );
}
export function SwissStory() {
  const d = destinations[2];
  return (
    <>
      <section className="story photo">
        <Image
          src={d.gallery[5]}
          alt="Alpine valley in Switzerland"
          sizes="100vw"
          className="parallax"
          fill
        />
        <div className="wrap stack">
          <div className="label reveal">{coords(d)} · Switzerland</div>
          <h2 className="words">
            <span>Somewhere</span>
            <br />
            <span>above the </span>
            <em>clouds.</em>
          </h2>
        </div>
      </section>
      <section className="section wrap split">
        <div className="photo reveal alpine">
          <Image
            src={d.gallery[3]}
            alt="A mountain railway in the Swiss Alps"
            sizes="50vw"
            fill
          />
        </div>
        <div className="stack">
          <div className="label rule">Five days by rail</div>
          <h2>Into the Alps.</h2>
          <ol className="rail-stops">
            {d.itinerary.map((day, i) => (
              <li key={day.location}>
                <span className="label">0{i + 1}</span>
                <span>{day.location}</span>
                <em>{day.title}</em>
              </li>
            ))}
          </ol>
          <p className="muted">
            {d.season} · {d.suggestedDuration} days · Est. from{" "}
            {money(d.estimatedPrice)}
          </p>
          <Link className="btn" href="/destinations/switzerland">
            Explore Switzerland <ArrowUpRight />
          </Link>
        </div>
      </section>
    </>
  );
}
