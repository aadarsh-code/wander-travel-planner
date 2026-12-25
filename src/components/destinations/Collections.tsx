"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { bySlug } from "@/data/destinations";
import { Card } from "./Cards";
import { useSwipe } from "@/hooks/useSwipe";

const collections = [
  { title: "Highlands", places: ["patagonia", "new-zealand", "switzerland"] },
  { title: "Island life", places: ["greece", "bali", "maldives"] },
  { title: "Culture", places: ["italy", "japan", "morocco"] },
  { title: "Coastlines", places: ["norway", "iceland", "thailand"] },
];
export default function Collections() {
  const [active, choose] = useState(0);
  const swipe = useSwipe((step) =>
    choose((v) => (v + step + collections.length) % collections.length),
  );
  return (
    <section className="collections section" aria-label="Popular destinations">
      <div className="sectionhead">
        <div className="stack">
          <div className="label rule">02 / Popular destinations</div>
          <h2>
            Places that stay
            <br />
            <em>with you.</em>
          </h2>
        </div>
        <div
          className="editions"
          role="group"
          aria-label="Destination collections"
        >
          {collections.map(({ title }, i) => (
            <button
              key={title}
              aria-pressed={i === active}
              onClick={() => choose(i)}
            >
              {title}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite">
        <div className="feature" key={active} {...swipe}>
          {collections[active].places.map((id, i) => (
            <Card key={id} d={bySlug(id)!} layout={i === 0 ? "lead" : "side"} />
          ))}
        </div>
      </div>
      <div className="collection-foot">
        <span className="label">Collection 0{active + 1} / 04</span>
        <Link className="inline" href="/destinations">
          View All Destinations <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}
