"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useWander } from "@/store/useWander";
export default function Effects() {
  const cursor = useRef<HTMLDivElement>(null),
    toast = useWander((s) => s.toast),
    reduce = useReducedMotion();
  useEffect(() => {
    Promise.resolve(useWander.persist.rehydrate()).finally(() =>
      useWander.setState({ ready: true }),
    );
  }, []);
  useEffect(() => {
    if (reduce || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    gsap.registerPlugin(ScrollTrigger);
    let dispose = () => {},
      alive = true;
    if (matchMedia("(pointer:fine)").matches)
      import("lenis").then(({ default: Lenis }) => {
        if (!alive) return;
        const lenis = new Lenis({
          anchors: true,
          lerp: 0.16,
          prevent: (el) => !!el.closest("dialog,.mapbox,.native-scroll"),
        });
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (t: number) => lenis.raf(t * 1000);
        gsap.ticker.add(tick);
        dispose = () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      });
    const pointer = (e: PointerEvent) => {
      const el = cursor.current;
      if (!el || e.pointerType !== "mouse") return;
      if (!(e.target as Element).closest(".card-link .photo")) {
        hide();
        return;
      }
      el.classList.add("view");
      el.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
    };
    const hide = () => cursor.current?.classList.remove("view");
    document.addEventListener("pointerleave", hide);
    window.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("pointermove", pointer);
    return () => {
      alive = false;
      dispose();
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("scroll", hide);
      window.removeEventListener("pointermove", pointer);
    };
  }, [reduce]);
  return (
    <>
      <div className="cursor" ref={cursor} aria-hidden>
        View
      </div>
      <div role="status">{toast && <div className="toast">{toast}</div>}</div>
    </>
  );
}
export function ScrollScenes() {
  const path = usePathname();
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const frame = requestAnimationFrame(() => {
      media.add(
        "(min-width: 761px) and (prefers-reduced-motion: no-preference)",
        () => {
          const dom = new AbortController();
          document.querySelectorAll<HTMLElement>(".magnetic").forEach((el) => {
            el.addEventListener(
              "pointermove",
              (e) => {
                if (e.pointerType === "mouse") {
                  const box = el.getBoundingClientRect();
                  gsap.to(el, {
                    x: (e.clientX - box.left - box.width / 2) * 0.11,
                    y: (e.clientY - box.top - box.height / 2) * 0.2,
                    duration: 0.3,
                    overwrite: true,
                  });
                }
              },
              { signal: dom.signal },
            );
            el.addEventListener(
              "pointerleave",
              () => {
                gsap.to(el, { x: 0, y: 0, duration: 0.35, overwrite: true });
              },
              { signal: dom.signal },
            );
          });
          document.querySelectorAll(".reveal").forEach((el) =>
            gsap.from(el, {
              clipPath: "inset(0 0 100% 0)",
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 91%", once: true },
            }),
          );
          document.querySelectorAll(".words").forEach((el) =>
            gsap.from(el.children, {
              opacity: 0.62,
              y: 14,
              stagger: 0.04,
              duration: 0.6,
              scrollTrigger: { trigger: el, start: "top 82%" },
            }),
          );
          if (innerWidth > 760)
            document.querySelectorAll(".parallax").forEach((el) =>
              gsap.fromTo(
                el,
                { scale: 1.12, yPercent: -5 },
                {
                  yPercent: 5,
                  ease: "none",
                  scrollTrigger: { trigger: el.parentElement, scrub: true },
                },
              ),
            );
          const story = document.querySelector(".story");
          if (story)
            gsap.from(story, {
              clipPath: "inset(8% 8%)",
              scrollTrigger: {
                trigger: story,
                start: "top bottom",
                end: "top 15%",
                scrub: true,
              },
            });
          ScrollTrigger.refresh();
          return () => dom.abort();
        },
      );
    });
    return () => {
      cancelAnimationFrame(frame);
      media.revert();
    };
  }, [path]);
  return null;
}
