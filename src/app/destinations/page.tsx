import Link from "next/link";
import { Map } from "lucide-react";
import { Search, type Filters } from "@/components/destinations/Search";
import { Grid } from "@/components/destinations/Cards";
import { destinations } from "@/data/destinations";
import { duration, match } from "@/lib/trip";
export const metadata = { title: "Destinations" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Filters>;
}) {
  const f = Object.fromEntries(
    Object.entries(await searchParams).map(([k, v]) => [k, String(v)]),
  ) as Filters;
  const days = duration(f.start || "", f.end || "");
  const list = destinations.filter(
    (d) =>
      match(d, f.q || "") &&
      (!f.category || d.categories.some((c) => c === f.category)) &&
      (!f.continent || f.continent === d.continent) &&
      (!f.budget || Number(f.budget) >= d.estimatedPrice),
  );
  const party = (Number(f.adults) || 1) + (Number(f.children) || 0);
  const query = new URLSearchParams();
  for (const k of ["start", "end", "adults", "children"] as const)
    if (f[k]) query.set(k, f[k]);
  return (
    <div className="wrap section">
      <div className="sectionhead">
        <h1>
          Destinations<span>.</span>
        </h1>
        <Link href="/explore" className="inline">
          <Map />
          Explore the map
        </Link>
      </div>
      <Search key={JSON.stringify(f)} filters={f} />
      <p className="my-8">
        {list.length} {list.length === 1 ? "destination" : "destinations"} ·{" "}
        {days ? days + " days · " : ""}
        {party} {party === 1 ? "traveler" : "travelers"} · Sample trip prices in
        USD
      </p>
      {list.length ? (
        <Grid list={list} query={query.size ? "?" + query : ""} />
      ) : (
        <div className="stack section">
          <h2>No matching journeys.</h2>
          <Link className="btn" href="/destinations">
            Clear all filters
          </Link>
        </div>
      )}
    </div>
  );
}
