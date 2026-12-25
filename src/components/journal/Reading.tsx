"use client";
import { motion, useScroll } from "motion/react";
import { useRef, type ReactNode } from "react";
import { Share2 } from "lucide-react";
import { useWander } from "@/store/useWander";
export default function Reading({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null),
    { scrollYProgress } = useScroll({
      target: ref,
      offset: ["start start", "end end"],
    });
  const notify = useWander((s) => s.notify);
  return (
    <article ref={ref}>
      <motion.div className="reading" style={{ scaleX: scrollYProgress }} />
      {children}
      <div className="wrap row justify-between">
        <button
          className="inline"
          onClick={async () => {
            try {
              if (navigator.share)
                await navigator.share({
                  url: location.href,
                  title: document.title,
                });
              else {
                await navigator.clipboard.writeText(location.href);
                notify("Link copied");
              }
            } catch (e) {
              if ((e as Error).name !== "AbortError")
                prompt("Copy this article link", location.href);
            }
          }}
        >
          <Share2 />
          Share article
        </button>
        <a href="#main" className="inline">
          Back to top ↑
        </a>
      </div>
    </article>
  );
}
