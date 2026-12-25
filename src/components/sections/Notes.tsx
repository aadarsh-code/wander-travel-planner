"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { destinations, pad } from "@/data/destinations";
import { Arrows } from "@/components/ui/Controls";
import { useSwipe } from "@/hooks/useSwipe";
export default function Notes() {
  const [i, set] = useState(0),
    move = (n: number) => set((v) => (v + n + 3) % 3);
  const d = destinations[[3, 6, 5][i]],
    swipe = useSwipe(move);
  return (
    <section
      className="notes split wrap section"
      aria-label="Editorial recommendations"
      tabIndex={0}
      {...swipe}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
    >
      <Link className="photo" href={"/destinations/" + d.slug}>
        <Image
          key={i}
          src={d.gallery[i === 1 ? 2 : i === 2 ? 3 : 2]}
          alt={d.name}
          sizes="(max-width:760px) 90vw, 35vw"
          fill
        />
      </Link>
      <div className="stack">
        <div className="label">Field notes / {d.name}</div>
        <blockquote aria-live="polite" key={i}>
          “
          {
            [
              "Take the slow path back from the bamboo grove. Leave a little time to watch the boats on the river.",
              "Pick one hill town and give it a full afternoon. Start with lunch and finish in the same square at dusk.",
              "Spend a night in a fishing cabin. Wake early and watch the harbour come to life.",
            ][i]
          }
          ”
        </blockquote>
        <div className="row">
          <Arrows move={move} label="note" />
          <span className="label">{pad(i + 1)} / 03</span>
          <div className="meter">
            <div style={{ width: ((i + 1) * 100) / 3 + "%" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
