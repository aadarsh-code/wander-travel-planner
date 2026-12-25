"use client";
import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import {
  categories,
  themes,
  destinations,
  pad,
  photo,
} from "@/data/destinations";
import { Arrows } from "@/components/ui/Controls";
export function Panels() {
  return categories.map((c, i) => (
    <Link
      key={c}
      href={"/destinations?category=" + encodeURIComponent(c)}
      className="panel photo"
    >
      <Image
        src={photo(themes[i][1])}
        fill
        sizes="(max-width:760px) 90vw, 70vw"
        alt={c}
      />
      <div className="panelcopy">
        <span className="number">{pad(i + 1)}</span>
        <span className="label">
          {destinations.filter((d) => d.categories.includes(c)).length}{" "}
          destinations
        </span>
        <h2>{c}</h2>
        <p>{themes[i][0]}</p>
        <span className="inline">
          Explore <ArrowUpRight />
        </span>
      </div>
    </Link>
  ));
}
export default function Adventure() {
  const root = useRef<HTMLElement>(null),
    rail = useRef<HTMLDivElement>(null),
    trigger = useRef<ScrollTrigger | null>(null);
  const [i, set] = useState(0);
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      "(min-width: 1024px) and (min-height: 650px) and (prefers-reduced-motion:no-preference)",
      () => {
        const el = rail.current!,
          distance = () => el.scrollWidth - el.clientWidth;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            pin: true,
            scrub: 0.38,
            end: () => "+=" + distance() * 0.78,
            invalidateOnRefresh: true,
            onUpdate: (t) => set(Math.round(t.progress * 5)),
          },
        });
        trigger.current = tween.scrollTrigger!;
        gsap.utils.toArray<HTMLElement>(".panel", el).forEach((panel) => {
          const scrollTrigger = {
            trigger: panel,
            containerAnimation: tween,
            start: "left right",
            end: "right left",
            scrub: true,
          };
          gsap.fromTo(
            panel.querySelector("img"),
            { xPercent: -5, scale: 1.14 },
            { xPercent: 5, scale: 1.18, ease: "none", scrollTrigger },
          );
          gsap.from(panel.querySelector("h2"), {
            opacity: 0.36,
            y: 16,
            scrollTrigger: { ...scrollTrigger, end: "left 60%" },
          });
        });
        return () => {
          trigger.current = null;
        };
      },
    );
    return () => media.revert();
  }, []);
  function jump(n: number) {
    const t = trigger.current,
      el = rail.current!;
    if (t) window.scrollTo(0, t.start + ((t.end - t.start) * n) / 5);
    else
      el.scrollTo({
        left: ((el.scrollWidth - el.clientWidth) * n) / 5,
        behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
          ? "instant"
          : "smooth",
      });
  }
  return (
    <section className="adventure" ref={root}>
      <div className="sectionhead wrap">
        <div>
          <div className="rule label">03 / Experiences</div>
          <h2>
            Choose your kind
            <br /> of <em>adventure.</em>
          </h2>
        </div>
        <Arrows label="experience" move={(dir) => jump((i + dir + 6) % 6)} />
      </div>
      <div
        className="rail"
        ref={rail}
        onFocus={(e) => {
          if (trigger.current && e.target.matches(":focus-visible")) {
            const n = Array.from(e.currentTarget.children).indexOf(e.target);
            if (n >= 0) jump(n);
          }
        }}
        onScroll={(e) => {
          const el = e.currentTarget;
          if (!trigger.current)
            set(
              Math.round(
                (el.scrollLeft * 5) / (el.scrollWidth - el.clientWidth),
              ),
            );
        }}
      >
        <Panels />
      </div>
      <div className="wrap row label">
        {pad(i + 1)}
        <div className="meter">
          <div style={{ width: ((i + 1) / 6) * 100 + "%" }} />
        </div>
        06
      </div>
    </section>
  );
}
