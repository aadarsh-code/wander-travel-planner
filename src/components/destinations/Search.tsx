"use client";
import { useState } from "react";
import {
  Search as Icon,
  MapPin,
  ChevronDown,
  SlidersHorizontal,
} from "lucide-react";
import { categories, continents, destinations } from "@/data/destinations";
import { DateRange, Travelers } from "@/components/ui/Fields";
import { useRouter } from "next/navigation";
export type Filters = {
  q?: string;
  category?: string;
  continent?: string;
  budget?: string;
  start?: string;
  end?: string;
  adults?: string;
  children?: string;
  place?: string;
};
export function Search({
  filters = {},
  compact = false,
}: {
  filters?: Filters;
  compact?: boolean;
}) {
  const router = useRouter();
  const [expanded, expand] = useState(false);
  const applied = [
    filters.start,
    filters.continent,
    filters.budget,
    filters.category,
    Number(filters.adults) > 1 || Number(filters.children) > 0,
  ].filter(Boolean).length;
  const [dates, date] = useState({
    start: filters.start || "",
    end: filters.end || "",
  });
  const [party, count] = useState({
    adults: Number(filters.adults) || 1,
    children: Number(filters.children) || 0,
  });
  const [extra, toggle] = useState(
    !compact || !!filters.budget || !!filters.continent,
  );
  return (
    <form
      id="search"
      className={"search" + (expanded ? " show-filters" : "")}
      onInvalidCapture={() => expand(true)}
      action="/destinations"
      onSubmit={(e) => {
        e.preventDefault();
        const p = new URLSearchParams();
        new FormData(e.currentTarget).forEach((v, k) => {
          if (v) p.set(k, String(v));
        });
        router.push("/destinations?" + p);
      }}
    >
      <div className="searchrow">
        <label>
          <span className="flex gap-2 items-center">
            <MapPin size={15} /> Destination
          </span>
          <input
            className="mt-2"
            name="q"
            defaultValue={filters.q}
            placeholder="Where to?"
            list="places"
          />
          <datalist id="places">
            {destinations.map((d) => (
              <option key={d.slug} value={d.name}>
                {d.country}
              </option>
            ))}
          </datalist>
        </label>
        <button
          type="button"
          className="filter-toggle"
          aria-expanded={expanded}
          onClick={(e) => {
            if (expanded && !e.currentTarget.form?.reportValidity()) return;
            if (!expanded) toggle(true);
            expand(!expanded);
          }}
        >
          <SlidersHorizontal size={16} /> Filters
          {applied > 0 && " (" + applied + ")"}
        </button>
        <DateRange value={dates} change={date} />
        <details
          className="party"
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget))
              e.currentTarget.open = false;
          }}
        >
          <summary>
            Travelers
            <span>
              {party.adults + party.children}{" "}
              {party.adults + party.children === 1 ? "guest" : "guests"}{" "}
              <ChevronDown size={15} />
            </span>
          </summary>
          <Travelers value={party} change={count} />
        </details>
        <label>
          Experience
          <select
            name="category"
            defaultValue={filters.category}
            className="mt-2"
          >
            <option value="">All experiences</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <button className="btn">
          <Icon />
          Search
        </button>
      </div>
      <div className="row extras">
        {compact && (
          <button
            type="button"
            aria-expanded={extra}
            onClick={() => toggle(!extra)}
          >
            {extra ? "Fewer" : "More"} filters
          </button>
        )}
        {extra && (
          <>
            <label>
              Continent
              <select name="continent" defaultValue={filters.continent}>
                <option value="">Anywhere</option>
                {continents.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label>
              Max per person (USD)
              <input
                type="number"
                min="1"
                name="budget"
                placeholder="Any budget"
                defaultValue={filters.budget}
              />
            </label>
          </>
        )}
        <button
          type="button"
          className="underline"
          onClick={(e) => {
            e.currentTarget.form?.reset();
            date({ start: "", end: "" });
            count({ adults: 1, children: 0 });
            if (!compact) router.push("/destinations");
          }}
        >
          Clear filters
        </button>
      </div>
    </form>
  );
}
