"use client";
import Image from "next/image";
import { useState, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check, ArrowRight, Printer, Copy, Bookmark } from "lucide-react";
import { destinations, money, pad } from "@/data/destinations";
import { useWander } from "@/store/useWander";
import {
  plan,
  match,
  levels,
  factors,
  initialTrip,
  interests,
  today,
  type Trip,
} from "@/lib/trip";
import { DateRange, Travelers } from "@/components/ui/Fields";
const steps = [
  "Where do you want to go?",
  "When are you traveling?",
  "Who’s traveling?",
  "What’s your budget?",
  "What do you enjoy?",
  "Your personalized journey.",
];
const toggle = (list: string[], v: string) =>
  list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
const costs = ["Accommodation", "Food", "Activities", "Local transportation"];
const groups: Record<string, [number, number]> = {
  Solo: [1, 0],
  Couple: [2, 0],
  Family: [2, 1],
  Friends: [3, 0],
};
function Result({ trip: t }: { trip: Trip }) {
  const { places, schedule, count, total, costs: values } = plan(t);
  const notify = useWander((s) => s.notify);
  const print = useRef<HTMLDivElement>(null);
  return (
    <>
      <div ref={print} className="stack result">
        <h3>{places.map((d) => d.name).join(" → ")}</h3>
        <p>
          {t.flexible ? "Flexible dates" : t.start + " to " + t.end} · {count}{" "}
          days · {t.adults} adults · {t.children} children · {t.group}
        </p>
        <p>
          {levels[t.level]} · {t.interests.join(", ")}
        </p>
        <div>
          {costs.map((c, i) => (
            <p key={c}>
              {c}
              <strong>{money(values[i])}</strong>
            </p>
          ))}
          <p>
            Estimated total (USD)<strong>{money(total)}</strong>
          </p>
        </div>
        <p className="muted text-sm">
          Illustrative local costs, excluding flights and transfers between
          destinations. We apply {factors[t.level]}× the daily rate (
          {places.map((d) => d.name + " " + money(d.dailyBudget)).join(", ")}),
          with children at 60%. We allocate 45% to stays, 22% to food, 20% to
          activities and the balance to transport. No bookings or live quotes.
        </p>
        <h3>Daily itinerary</h3>
        <ol>
          {schedule.map((s, i) => (
            <li key={i}>
              <b>
                Day {pad(i + 1)} · {s.place} / {s.location}
              </b>
              <p>
                {s.activity}
                {s.extra ? " " + s.extra + "." : ""}
              </p>
            </li>
          ))}
        </ol>
      </div>
      <div className="row no-print">
        <button
          className="inline"
          onClick={() => {
            try {
              localStorage.setItem("wander-saved", JSON.stringify(t));
              notify("Trip saved on this device");
            } catch {
              notify("Storage unavailable. Try printing instead.");
            }
          }}
        >
          <Bookmark />
          Save trip
        </button>
        <button
          className="inline"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(print.current!.innerText);
              notify("Itinerary copied");
            } catch {
              const range = document.createRange();
              range.selectNodeContents(print.current!);
              window.getSelection()?.removeAllRanges();
              window.getSelection()?.addRange(range);
              notify("Text selected. Use your device’s Copy command.");
            }
          }}
        >
          <Copy />
          Copy itinerary
        </button>
        <button className="inline" onClick={() => window.print()}>
          <Printer />
          Print / PDF
        </button>
      </div>
    </>
  );
}
export default function TripPlanner() {
  const { trip: t, change, ready, notify } = useWander(),
    [q, search] = useState(""),
    [error, show] = useState(""),
    reduce = useReducedMotion();
  const title = useRef<HTMLHeadingElement>(null);
  if (!ready) return <div className="skeleton h-screen" />;
  const { step } = t,
    { places, count, total } = plan(t);
  const list = destinations.filter((d) => match(d, q));
  const go = (step: number) => {
    show("");
    change({ step });
    title.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  };
  function next() {
    if (!step && !places.length)
      return show("Choose at least one destination.");
    if (step === 1 && !t.flexible) {
      if (!t.start || !t.end || t.start < today() || t.end < t.start)
        return show("Choose valid upcoming dates or use flexible dates.");
      if (count < places.length)
        return show("Allow at least one day per destination.");
      if (count > 365) return show("Choose up to 365 days for this itinerary.");
    }
    if (step === 4 && !t.interests.length)
      return show("Choose at least one interest.");
    go(step + 1);
  }
  return (
    <div className="wrap planner section">
      <div className="planphoto photo">
        <Image
          src={places[0]?.heroImage ?? destinations[0].gallery[6]}
          style={{
            objectPosition: places[0]?.imageFocalPoint ?? "center",
          }}
          fill
          sizes="40vw"
          alt={places[0]?.name || "Iceland"}
          preload
        />
        <div className="stack">
          <span className="label">Wander / Trip planner</span>
          <h3>
            {places.length
              ? places.map((d) => d.name).join(" · ")
              : "Beyond the Ordinary."}
          </h3>
          {!!places.length && (
            <p>
              {count} days
              {count <= 365 ? " · Est. " + money(total) + " USD" : ""}
            </p>
          )}
        </div>
      </div>
      <div className="planbody stack">
        <div className="row justify-between no-print">
          <span className="label">Step {pad(step + 1)} / 06</span>
          <button
            className="underline text-sm"
            onClick={() => {
              if (
                confirm(
                  "Reset this draft? Your explicitly saved trip will stay available.",
                )
              ) {
                change(initialTrip);
                search("");
                go(0);
              }
            }}
          >
            Reset trip
          </button>
        </div>
        <div className="meter">
          <div style={{ width: ((step + 1) / 6) * 100 + "%" }} />
        </div>
        <h1 ref={title} tabIndex={-1}>
          {steps[step]}
        </h1>
        <motion.div
          key={step}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="stack"
          onChange={() => show("")}
        >
          {step === 0 && (
            <>
              <input
                aria-label="Search destinations"
                placeholder="Search destinations"
                value={q}
                onChange={(e) => search(e.target.value)}
              />
              <div className="choices native-scroll">
                {list.map((d) => (
                  <button
                    key={d.slug}
                    aria-pressed={t.places.includes(d.slug)}
                    onClick={() => {
                      change({ places: toggle(t.places, d.slug) });
                      show("");
                    }}
                  >
                    <Image width={48} height={48} src={d.thumbnail} alt="" />
                    {d.name}
                    {t.places.includes(d.slug) && <Check size={16} />}
                  </button>
                ))}
                {!list.length && "No places match."}
              </div>
              <button
                className="inline"
                onClick={() => {
                  try {
                    const data = localStorage.getItem("wander-saved");
                    if (data) change(JSON.parse(data));
                    else
                      notify(
                        "No saved trip yet. Your current draft saves automatically.",
                      );
                  } catch {
                    notify("Unable to restore this trip.");
                  }
                }}
              >
                Restore saved trip
              </button>
            </>
          )}
          {step === 1 && (
            <>
              <label className="row">
                <input
                  type="checkbox"
                  checked={t.flexible}
                  onChange={(e) => change({ flexible: e.target.checked })}
                />
                My dates are flexible
              </label>
              {!t.flexible && <DateRange required value={t} change={change} />}
              <p>
                {count} days ·{" "}
                {t.flexible
                  ? "Suggested time in each place"
                  : "Includes departure and return days"}
              </p>
            </>
          )}
          {step === 2 && (
            <>
              <div className="chips">
                {Object.entries(groups).map(([group, [adults, children]]) => (
                  <button
                    key={group}
                    aria-pressed={t.group === group}
                    onClick={() => change({ group, adults, children })}
                  >
                    {group}
                  </button>
                ))}
              </div>
              <Travelers
                value={{ adults: t.adults, children: t.children }}
                change={(party) =>
                  change({
                    ...party,
                    group: party.children
                      ? "Family"
                      : party.adults === 1
                        ? "Solo"
                        : party.adults === 2
                          ? "Couple"
                          : "Friends",
                  })
                }
              />
            </>
          )}
          {step === 3 && (
            <>
              <h3>
                {money(total)} <em>USD</em>
              </h3>
              <label>
                Estimated group budget
                <input
                  aria-label="Budget level"
                  type="range"
                  min={0}
                  max={3}
                  value={t.level}
                  aria-valuetext={levels[t.level]}
                  onChange={(e) => change({ level: +e.target.value })}
                />
              </label>
              <div className="chips">
                {levels.map((name, i) => (
                  <button
                    key={name}
                    aria-pressed={t.level === i}
                    onClick={() => change({ level: i })}
                  >
                    {name}
                  </button>
                ))}
              </div>
              <p>
                Sample daily costs for your group, excluding flights and
                connections between destinations.
              </p>
            </>
          )}
          {step === 4 && (
            <div className="chips">
              {interests.map((x) => (
                <button
                  key={x}
                  aria-pressed={t.interests.includes(x)}
                  onClick={() => {
                    change({ interests: toggle(t.interests, x) });
                    show("");
                  }}
                >
                  {x}
                </button>
              ))}
            </div>
          )}
          {step === 5 && <Result trip={t} />}
        </motion.div>
        {error && <p role="alert">{error}</p>}
        <div className="row no-print">
          {step > 0 && (
            <button className="inline" onClick={() => go(step - 1)}>
              Previous
            </button>
          )}
          {step < 5 ? (
            <button className="btn ml-auto" onClick={next}>
              Next <ArrowRight />
            </button>
          ) : (
            <button className="btn ml-auto" onClick={() => go(0)}>
              Edit trip
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
