"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Plus, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { type Destination, money, pad } from "@/data/destinations";
import { Modal, Arrows } from "@/components/ui/Controls";
import { DateRange, Travelers } from "@/components/ui/Fields";
import { useSwipe } from "@/hooks/useSwipe";
import { duration, initialTrip } from "@/lib/trip";
import { useWander } from "@/store/useWander";
export function Gallery({ d }: { d: Destination }) {
  const [index, set] = useState<number | null>(null);
  const move = (n: number) =>
    set((i) => ((i || 0) + n + d.gallery.length) % d.gallery.length);
  const swipe = useSwipe(move);
  useEffect(() => {
    if (index === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  return (
    <div className="gallery">
      {d.gallery.slice(1, 4).map((src, i) => (
        <button key={src} className="photo reveal" onClick={() => set(i + 1)}>
          <Image
            src={src}
            sizes="50vw"
            fill
            alt={d.name + " view " + (i + 1)}
          />
          {i === 2 && (
            <span className="btn">All {d.gallery.length} photos</span>
          )}
        </button>
      ))}
      {index !== null && (
        <Modal
          variant="full lightbox"
          label="Photo gallery"
          onClose={() => set(null)}
        >
          <div className="photo" {...swipe}>
            <Image
              src={d.gallery[index]}
              alt={d.name + " view " + (index + 1)}
              sizes="100vw"
              fill
            />
          </div>
          <div className="row justify-center">
            {pad(index + 1)} / {pad(d.gallery.length)}{" "}
            <Arrows move={move} label="photo" />
          </div>
        </Modal>
      )}
    </div>
  );
}
export function Itinerary({ d }: { d: Destination }) {
  const [open, set] = useState(0),
    reduce = useReducedMotion();
  return (
    <div className="timeline">
      {d.itinerary.map((day, i) => (
        <div key={day.title}>
          <button
            onClick={() => set(i === open ? -1 : i)}
            aria-expanded={open === i}
          >
            <span className="label">Day {pad(i + 1)}</span>
            <span className="day-title">{day.title}</span>
            <Plus />
          </button>
          <AnimatePresence initial={false}>
            {i === open && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: "auto" }}
                exit={{ height: 0 }}
                transition={{ duration: reduce ? 0 : 0.38 }}
                className="overflow-hidden"
              >
                <div className="day">
                  <Image
                    src={day.image}
                    alt={d.name}
                    width={170}
                    height={120}
                  />
                  <div>
                    <div className="label">
                      {day.location} · {day.hours} hours
                    </div>
                    <p>{day.activity}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
export function Summary({ d }: { d: Destination }) {
  const params = useSearchParams(),
    router = useRouter();
  const [dates, date] = useState({
    start: params.get("start") || "",
    end: params.get("end") || "",
  });
  const [party, count] = useState({
    adults: Math.min(20, Math.max(1, Number(params.get("adults")) || 1)),
    children: Math.min(20, Math.max(0, Number(params.get("children")) || 0)),
  });
  const [open, set] = useState(false);
  const days = duration(dates.start, dates.end) || d.suggestedDuration,
    total = Math.round(
      days * d.dailyBudget * (party.adults + party.children * 0.6),
    );
  const form = (
    <form
      className="stack"
      onSubmit={(e) => {
        e.preventDefault();
        useWander.getState().change({
          ...initialTrip,
          level: 0,
          ...dates,
          ...party,
          group: party.children
            ? "Family"
            : party.adults === 1
              ? "Solo"
              : party.adults === 2
                ? "Couple"
                : "Friends",
          places: [d.slug],
          step: 1,
        });
        set(false);
        router.push("/plan-trip");
      }}
    >
      <p className="label">From {money(d.estimatedPrice)} per person</p>
      <h3>Plan this trip</h3>
      <DateRange value={dates} change={date} />
      <Travelers value={party} change={count} />
      <p>
        {days} days · Estimated total <b>{money(total)}</b>
      </p>
      <small>
        USD estimate at {money(d.dailyBudget)} per adult per day. Children at
        60%. Flights excluded.
      </small>
      <button className="btn w-full">
        Customize trip <ArrowUpRight />
      </button>
    </form>
  );
  return (
    <>
      <aside id="summary">{form}</aside>
      <button className="mobileplan btn" onClick={() => set(true)}>
        Plan this trip · {money(total)}
      </button>
      {open && (
        <Modal label="Trip summary" onClose={() => set(false)}>
          {form}
        </Modal>
      )}
    </>
  );
}
