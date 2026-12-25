"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { bySlug, continents } from "@/data/destinations";
import { useWander } from "@/store/useWander";
import { Card } from "./Cards";
export default function Wishlist() {
  const router = useRouter(),
    reduce = useReducedMotion();
  const { ready, saved, trip, change } = useWander();
  const [sort, set] = useState("recent"),
    [region, choose] = useState("");
  const list = saved
    .flatMap((s) => bySlug(s) || [])
    .filter((d) => !region || region === d.continent);
  if (sort === "price")
    list.sort((a, b) => a.estimatedPrice - b.estimatedPrice);
  if (!ready) return <div className="skeleton h-screen" />;
  if (!saved.length)
    return (
      <div className="wrap section stack">
        <p className="label">Your wishlist</p>
        <h1>
          Your next adventure
          <br />
          <em>starts here.</em>
        </h1>
        <p>Save a place with the heart icon to keep it here.</p>
        <Link className="btn" href="/destinations">
          Discover Destinations
        </Link>
      </div>
    );
  return (
    <div className="wrap section stack">
      <h1>
        Wishlist <em>({saved.length})</em>
      </h1>
      <div className="row toolbar">
        <select
          aria-label="Sort saved destinations"
          value={sort}
          onChange={(e) => set(e.target.value)}
        >
          <option value="recent">Recently added</option>
          <option value="price">Lowest price</option>
        </select>
        <select
          value={region}
          aria-label="Continent"
          onChange={(e) => choose(e.target.value)}
        >
          <option value="">All continents</option>
          {continents.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <button
          className="btn"
          disabled={!list.length}
          onClick={() => {
            change({
              step: 0,
              places: [
                ...new Set([...trip.places, ...list.map((d) => d.slug)]),
              ],
            });
            router.push("/plan-trip");
          }}
        >
          Add {list.length} to trip
        </button>
        <button
          className="underline"
          onClick={() => {
            if (confirm("Clear all saved destinations?"))
              useWander.setState({ saved: [] });
          }}
        >
          Clear wishlist
        </button>
      </div>
      {!list.length && <p>No saved places in this region.</p>}
      <div className="destgrid">
        <AnimatePresence>
          {list.map((d) => (
            <motion.div
              layout={!reduce}
              key={d.slug}
              exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.25 } }}
            >
              <Card d={d} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
