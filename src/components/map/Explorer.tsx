"use client";
import dynamic from "next/dynamic";
import { useState, useRef, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Maximize, Minimize, RotateCcw, X, ArrowUpRight } from "lucide-react";
import {
  categories,
  continents,
  destinations,
  money,
  type Destination,
} from "@/data/destinations";
import { match } from "@/lib/trip";
import { HeartButton } from "@/components/ui/Controls";
import { Grid } from "@/components/destinations/Cards";
const MapCanvas = dynamic(() => import("./MapCanvas"), {
  ssr: false,
  loading: () => <div className="atlas skeleton" />,
});
function Preview({ d }: { d: Destination }) {
  return (
    <>
      <Image width={80} height={76} src={d.thumbnail} alt="" />
      <span>
        <strong>{d.name}</strong>
        <br />
        {d.country} · {d.suggestedDuration} days
        <br />
        Est. from {money(d.estimatedPrice)}
      </span>
    </>
  );
}
export default function Explorer({
  place = "",
  single = false,
}: {
  place?: string;
  single?: boolean;
}) {
  const [q, search] = useState(""),
    [category, choose] = useState(""),
    [continent, region] = useState(""),
    [budget, price] = useState(""),
    [selected, select] = useState(place),
    [reset, reload] = useState(0),
    [full, expand] = useState(false),
    [listOnly, toggle] = useState(false),
    [sheet, lift] = useState(false);
  const drag = useRef(0);
  const list = useMemo(
    () =>
      destinations.filter((d) =>
        single
          ? d.slug === place
          : match(d, q) &&
            (!category || d.categories.some((c) => c === category)) &&
            (!continent || continent === d.continent) &&
            (!budget || d.estimatedPrice <= Number(budget)),
      ),
    [q, category, continent, budget, single, place],
  );
  const active = list.find((d) => d.slug === selected);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") expand(false);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  const map = (
    <MapCanvas list={list} active={active} select={select} reset={reset} />
  );
  if (single)
    return (
      <div className="mapbox inset-map">
        {map}
        <Link className="btn" href={"/explore?place=" + place}>
          Explore map <ArrowUpRight />
        </Link>
      </div>
    );
  return (
    <section
      className={
        "explorer " + (full ? "expanded " : "") + (listOnly ? "listing" : "")
      }
    >
      <div className="filterbar">
        <input
          aria-label="Find a destination"
          placeholder="Find a destination"
          value={q}
          onChange={(e) => search(e.target.value)}
        />
        <select
          aria-label="Continent"
          value={continent}
          onChange={(e) => region(e.target.value)}
        >
          <option value="">All continents</option>
          {continents.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select
          aria-label="Experience"
          value={category}
          onChange={(e) => choose(e.target.value)}
        >
          <option value="">All experiences</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <input
          aria-label="Maximum budget"
          type="number"
          placeholder="Max USD"
          min="1"
          value={budget}
          onChange={(e) => price(e.target.value)}
        />
        <div className="row">
          <button onClick={() => toggle(!listOnly)} className="btn">
            {listOnly ? "Map" : "List"} view
          </button>
          <button
            aria-label="Reset map"
            className="round"
            onClick={() => {
              select("");
              search("");
              choose("");
              region("");
              price("");
              reload(reset + 1);
            }}
          >
            <RotateCcw />
          </button>
          <button
            aria-label={full ? "Exit fullscreen" : "Fullscreen map"}
            className="round"
            onClick={() => expand(!full)}
          >
            {full ? <Minimize /> : <Maximize />}
          </button>
        </div>
      </div>
      {listOnly ? (
        <div className="wrap section">
          <Grid list={list} />
          {!list.length && "No matches. Try resetting the filters."}
        </div>
      ) : (
        <div className="map-layout">
          <div className={"map-list native-scroll " + (sheet ? "raised" : "")}>
            <button
              className="handle"
              aria-expanded={sheet}
              onClick={() => lift(!sheet)}
              onPointerDown={(e) => {
                drag.current = e.clientY;
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerUp={(e) => {
                if (Math.abs(e.clientY - drag.current) > 16) {
                  lift(e.clientY < drag.current);
                  drag.current = -1;
                }
              }}
              onClickCapture={(e) => {
                if (drag.current === -1) {
                  drag.current = 0;
                  e.stopPropagation();
                }
              }}
            >
              {list.length} destinations
            </button>
            {!list.length && (
              <p className="p-6">No matches. Try resetting the filters.</p>
            )}
            {list.map((d) => (
              <div
                key={d.slug}
                className={"map-item " + (active === d ? "selected" : "")}
              >
                <button
                  onClick={() => {
                    select(d.slug);
                    lift(false);
                  }}
                >
                  <Preview d={d} />
                </button>
                <Link
                  aria-label={"Explore " + d.name}
                  href={"/destinations/" + d.slug}
                >
                  <ArrowUpRight />
                </Link>
              </div>
            ))}
          </div>
          <div className="mapbox">
            {map}
            {active && (
              <div className="infocard">
                <Link href={"/destinations/" + active.slug}>
                  <Preview d={active} />
                  <ArrowUpRight />
                </Link>
                <HeartButton d={active} />
                <button aria-label="Dismiss place" onClick={() => select("")}>
                  <X size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
