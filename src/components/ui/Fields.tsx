"use client";
import { Minus, Plus } from "lucide-react";
import { useWander } from "@/store/useWander";
import { today } from "@/lib/trip";
type Dates = { start: string; end: string };
type Party = { adults: number; children: number };
export function DateRange({
  value,
  change,
  required = false,
}: {
  value: Dates;
  change: (v: Dates) => void;
  required?: boolean;
}) {
  const min = useWander((s) => s.ready) ? today() : undefined;
  return (
    <div className="dates">
      <label>
        Departure
        <input
          className="mt-2"
          type="date"
          name="start"
          aria-label="Departure"
          min={min}
          required={required || !!value.end}
          value={value.start}
          onChange={(e) =>
            change({
              start: e.target.value,
              end: value.end < e.target.value ? "" : value.end,
            })
          }
        />
      </label>
      <label>
        Return
        <input
          className="mt-2"
          type="date"
          name="end"
          aria-label="Return"
          min={value.start || min}
          required={required || !!value.start}
          value={value.end}
          onChange={(e) => change({ start: value.start, end: e.target.value })}
        />
      </label>
    </div>
  );
}
export function Travelers({
  value,
  change,
}: {
  value: Party;
  change: (v: Party) => void;
}) {
  return (
    <div>
      {(["adults", "children"] as const).map((k) => (
        <div key={k} className="counter">
          {k}
          <input type="hidden" name={k} value={value[k]} className="mt-2" />
          <button
            type="button"
            aria-label={"Fewer " + k}
            className="round"
            disabled={value[k] <= (k === "adults" ? 1 : 0)}
            onClick={() => change({ ...value, [k]: value[k] - 1 })}
          >
            <Minus />
          </button>
          {value[k]}
          <button
            type="button"
            aria-label={"More " + k}
            className="round"
            disabled={value[k] >= 20}
            onClick={() => change({ ...value, [k]: value[k] + 1 })}
          >
            <Plus />
          </button>
        </div>
      ))}
    </div>
  );
}
