"use client";
import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { ArrowUpRight, ArrowDown, MapPin, Pause, Play } from "lucide-react";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  coords,
  destinations,
  pad,
  type Destination,
} from "@/data/destinations";
import { useWander } from "@/store/useWander";
import { useSwipe } from "@/hooks/useSwipe";
import { Arrows, Modal } from "@/components/ui/Controls";
const slides = destinations.slice(0, 6);
const wrap = (n: number) =>
  ((n % slides.length) + slides.length) % slides.length;
const scenes: Record<string, string[]> = {
  iceland: [
    "Seljalandsfoss",
    "Black sand at Vík",
    "Drifting ice",
    "A curtain of spray",
    "Beneath the aurora",
    "Kirkjufell",
    "Behind the falls",
  ],
  bali: [
    "Lake Beratan",
    "A headland in turquoise",
    "Morning on the terraces",
    "The limestone coast",
    "Tegallalang",
  ],
  switzerland: [
    "A lake above the tree line",
    "Lauterbrunnen",
    "A hillside village",
    "The mountain railway",
    "Through the pass",
    "A valley of light",
  ],
  japan: [
    "Evening in Kyoto",
    "The old streets",
    "Cherry blossom season",
    "Lantern light",
    "By bicycle",
  ],
  greece: [
    "Aegean twilight",
    "Across the caldera",
    "Blue domes",
    "A passage to the sea",
  ],
  norway: [
    "The Lofoten islands",
    "A fishing village",
    "Between the peaks",
    "Northern lights",
    "At the water’s edge",
  ],
};
const landscape = (d: Destination) =>
  d.slug === "bali" ? d.gallery[2] : d.heroImage;
function Preloader() {
  const [progress, set] = useState<number | null>(null);
  // Strict Mode may replay effects while the first photograph is still loading.
  const firstVisit = useRef(false);
  useLayoutEffect(() => {
    try {
      if (!firstVisit.current && sessionStorage.getItem("wander-visited"))
        return;
      sessionStorage.setItem("wander-visited", "yes");
    } catch {}
    // Hydration can follow the first paint. Never cover a loaded hero.
    const imgs = Array.from(
      document.querySelectorAll<HTMLImageElement>(".hero img"),
    );
    if (!firstVisit.current && imgs[0]?.complete) return;
    firstVisit.current = true;
    const update = () => {
      const n = imgs.filter((i) => i.complete).length;
      set(imgs[0]?.complete ? 100 : Math.round((100 * n) / imgs.length));
    };
    imgs.forEach((i) => {
      i.addEventListener("load", update);
      i.addEventListener("error", update);
    });
    update();
    const id = setTimeout(() => set(100), 2200);
    return () => {
      clearTimeout(id);
      imgs.forEach((i) => {
        i.removeEventListener("load", update);
        i.removeEventListener("error", update);
      });
    };
  }, []);
  if (progress === null) return null;
  return (
    <div
      aria-hidden
      className={"preloader center " + (progress === 100 ? "done" : "")}
    >
      <div>
        <div className="brand">
          WANDER<span>.</span>
        </div>
        <div className="loadline">
          <div style={{ width: progress + "%" }} />
        </div>
        <div className="label">
          {coords(slides[0])} · {progress}%
        </div>
      </div>
    </div>
  );
}
function Film({ d, close }: { d: Destination; close: () => void }) {
  const [i, set] = useState(0),
    [last, previous] = useState<number | null>(null),
    [paused, pause] = useState(false),
    [loaded, load] = useState(false);
  const reduced = useReducedMotion();
  const playing = !paused && !reduced;
  const move = (n: number) => {
    previous(i);
    load(false);
    set((v) => (v + n + d.gallery.length) % d.gallery.length);
  };
  const swipe = useSwipe(move);
  const advance = useEffectEvent(move);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        advance(e.key === "ArrowLeft" ? -1 : 1);
      }
    };
    window.addEventListener("keydown", key);
    const timer = playing && loaded ? setTimeout(() => advance(1), 5600) : null;
    return () => {
      window.removeEventListener("keydown", key);
      if (timer !== null) clearTimeout(timer);
    };
  }, [i, playing, loaded]);

  return (
    <Modal variant="full film" label={d.name + " photo film"} onClose={close}>
      <div
        className="filmstage"
        {...swipe}
        onTouchEnd={(e) => {
          e.stopPropagation();
          swipe.onTouchEnd(e);
        }}
      >
        {[...(last === null ? [] : [last]), i].map((n) => (
          <Image
            key={n}
            fill
            sizes="100vw"
            alt={scenes[d.slug][n]}
            src={d.gallery[n]}
            loading="eager"
            onLoad={() => {
              if (n === i) load(true);
            }}
            ref={(img) => {
              if (n === i && img?.complete && !loaded) load(true);
            }}
            style={{
              objectPosition: n === 0 ? d.imageFocalPoint : "center",
              opacity: n === i && !loaded ? 0 : 1,
              animationPlayState: playing ? "running" : "paused",
            }}
          />
        ))}
        <div className="filmcopy" key={"c" + i}>
          <div className="label">
            {d.name} / {pad(i + 1)} — {pad(d.gallery.length)}
          </div>
          <h2>{scenes[d.slug][i]}</h2>
          <div className="row">
            <Arrows move={move} label="scene" />
            {!reduced && (
              <button
                className="round"
                aria-label={paused ? "Play film" : "Pause film"}
                onClick={() => pause(!paused)}
              >
                {paused ? <Play /> : <Pause />}
              </button>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}
export default function HeroSlider() {
  const [i, set] = useState(0),
    [front, setFront] = useState(0),
    [next, queue] = useState<number | null>(null),
    [film, watch] = useState(false),
    [hover, point] = useState(false),
    [focus, focusOn] = useState(false),
    [visible, see] = useState(true);
  const paused = useWander((s) => s.paused),
    preference = useReducedMotion(),
    ready = useWander((s) => s.ready),
    reduced = ready && preference;
  const root = useRef<HTMLElement>(null),
    timeline = useRef<gsap.core.Timeline | null>(null),
    busy = useRef(false),
    direction = useRef(1),
    target = useRef(0),
    frame = useRef(0),
    pending = useRef<number | null>(null);
  const d = slides[i];
  const playing =
    visible &&
    !paused &&
    !hover &&
    !focus &&
    !film &&
    !reduced &&
    next === null;
  function go(n: number) {
    const dest = wrap(n);
    if (busy.current) {
      pending.current = dest;
      return;
    }
    if (dest === i) return;
    direction.current = wrap(dest - i) > 3 ? -1 : 1;
    busy.current = true;
    target.current = dest;
    queue(dest);
  }
  const move = (dir: number) => go((pending.current ?? target.current) + dir);
  const swipe = useSwipe(move);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (
        matchMedia("(prefers-reduced-motion: reduce), (max-width:760px)")
          .matches
      )
        return;
      const t = gsap.timeline({ defaults: { ease: "power3.out" } });
      t.from(".hero-bg", { scale: 1.12, duration: 1.6 })
        .from(".hero-meta", { autoAlpha: 0, y: 10, duration: 0.65 }, 0.12)
        .from(
          ".hero-cta > *",
          { opacity: 0, y: 18, stagger: 0.08, duration: 0.65 },
          0.5,
        )
        .from(
          ".thumbs, .hero-base .arrows, .scroll",
          { opacity: 0, y: 15, stagger: 0.06, duration: 0.55 },
          0.65,
        );
    }, root);
    return () => {
      ctx.revert();
      timeline.current?.kill();
      cancelAnimationFrame(frame.current);
    };
  }, []);
  // Keep both images mounted until the wipe finishes. The caption changes
  // near the midpoint, while the incoming frame is still moving.
  function reveal() {
    const el = root.current;
    if (!el || next === null) return;
    const incoming = el.querySelector(".incoming");
    function finish(index: number) {
      setFront(index);
      const requested = pending.current;
      pending.current = null;
      if (requested !== null && requested !== index) {
        direction.current = wrap(requested - index) > 3 ? -1 : 1;
        target.current = requested;
        queue(null);
        frame.current = requestAnimationFrame(() => queue(requested));
      } else {
        queue(null);
        busy.current = false;
      }
    }
    if (reduced) {
      set(next);
      finish(next);
      return;
    }
    const sign = direction.current;
    const headline = el.querySelector("strong.line span");
    const copy = el.querySelectorAll(
      ".hero-meta,.hero-copy p,.hero-cta,.coordinates",
    );
    const t = gsap.timeline({
      onComplete: () => finish(next),
      defaults: { ease: "power3.out" },
    });
    timeline.current = t;
    t.fromTo(
      incoming,
      {
        clipPath: sign > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)",
        scale: 1.075,
      },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        scale: 1,
        ease: "power3.inOut",
        duration: 1.04,
      },
      0,
    )
      .to(
        headline,
        { yPercent: -38 * sign, opacity: 0, duration: 0.28, ease: "power2.in" },
        0,
      )
      .to(copy, { opacity: 0, duration: 0.22 }, 0.04)
      .call(() => set(next), [], 0.29)
      .fromTo(
        headline,
        { yPercent: 56 * sign, opacity: 0 },
        { opacity: 1, yPercent: 0, duration: 0.62, immediateRender: false },
        0.37,
      )
      .to(copy, { opacity: 1, duration: 0.48, stagger: 0.046 }, 0.4);
  }
  const navigate = useEffectEvent((dir: number) => {
    if (visible) move(dir);
  });
  useEffect(() => {
    let inView = true;
    const overlay = "dialog[open],.navbar.opened";
    const update = () =>
      see(!document.hidden && inView && !document.querySelector(overlay));
    const observer = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      update();
    });
    observer.observe(root.current!);
    const dialogs = new MutationObserver((changes) => {
      if (
        changes.some(
          (c) =>
            c.attributeName === "aria-expanded" ||
            c.target instanceof HTMLDialogElement ||
            [...c.removedNodes].some((n) => n instanceof HTMLDialogElement),
        )
      )
        update();
    });
    dialogs.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["open", "aria-expanded"],
    });
    const key = (e: KeyboardEvent) => {
      if (
        window.scrollY < innerHeight * 0.65 &&
        ["ArrowRight", "ArrowLeft"].includes(e.key) &&
        !document.querySelector(overlay) &&
        !(e.target as Element).closest(
          "input,select,textarea,[contenteditable]",
        )
      ) {
        e.preventDefault();
        navigate(e.key === "ArrowRight" ? 1 : -1);
      }
    };
    document.addEventListener("visibilitychange", update);
    window.addEventListener("keydown", key);
    return () => {
      dialogs.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("keydown", key);
    };
  }, []);
  return (
    <section
      aria-roledescription="carousel"
      data-place={d.slug}
      aria-busy={next !== null}
      aria-label="Featured destinations"
      className="hero"
      ref={root}
      {...swipe}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") point(true);
      }}
      onPointerLeave={() => point(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) focusOn(false);
      }}
      onFocus={(e) => focusOn(e.target.matches(":focus-visible"))}
      style={{ "--accent": d.accent } as CSSProperties}
    >
      <Preloader />
      {[front, ...(next === null ? [] : [next])].map((n, index) => (
        <Image
          className={index ? "incoming" : "hero-bg"}
          key={n}
          fill
          preload={!index && front === 0}
          quality={85}
          loading={index ? "eager" : undefined}
          sizes="(max-resolution: 1.25dppx) and (max-aspect-ratio: 1/1) 100vh, 100vw"
          alt={slides[n].name + " · " + slides[n].region}
          style={{ objectPosition: slides[n].imageFocalPoint }}
          src={landscape(slides[n])}
          onLoad={index ? reveal : undefined}
          onError={() => {
            busy.current = false;
            target.current = front;
            pending.current = null;
            queue(null);
            useWander
              .getState()
              .notify("Photo unavailable. Try another slide.");
          }}
        />
      ))}
      <div className="hero-shade" />
      <div className="hero-copy">
        <div className="hero-meta label">
          <span className="serial">
            {pad(i + 1)} <span>/</span> 06
          </span>
          <i />
          Featured destination
          <span className="sr-only">
            {" "}
            · {d.name === d.country ? d.region : d.country}
          </span>
        </div>
        <h1 aria-live={playing ? "off" : "polite"}>
          <em className="line">
            <span>Discover</span>
          </em>
          <strong className={"line size-" + i}>
            <span>
              {d.name}
              <b>.</b>
            </span>
          </strong>
        </h1>
        <p>{d.description}</p>
        <div className="hero-cta row">
          <Link
            className="btn accent magnetic"
            href={"/destinations/" + d.slug}
          >
            Explore {d.name} <ArrowUpRight />
          </Link>
          <button className="watch" onClick={() => watch(true)}>
            <span className="round">
              <Play size={15} fill="currentColor" />
            </span>
            Watch Film
          </button>
        </div>
      </div>
      <Link
        className="coordinates label"
        href={"/explore?place=" + d.slug}
        aria-label={
          coords(d) +
          " · " +
          d.name +
          ", " +
          (d.country === d.name ? d.region : d.country) +
          " on map"
        }
      >
        <MapPin size={16} />
        <span>{coords(d)}</span>
      </Link>
      <div className="hero-base">
        <a href="#search" className="label scroll">
          <ArrowDown size={18} /> Scroll to explore
        </a>
        <div className="progress label">
          <button
            aria-label={
              paused || reduced ? "Resume slideshow" : "Pause slideshow"
            }
            className="toggle-play"
            onClick={() => {
              useWander.setState({ paused: !paused });
              if (paused) {
                point(false);
                focusOn(false);
              }
            }}
            hidden={!!reduced}
          >
            {paused ? (
              <Play size={15} fill="currentColor" />
            ) : (
              <Pause size={15} fill="currentColor" />
            )}
          </button>
          <div className="tracks">
            {slides.map((slide, k) => (
              <button
                key={slide.slug}
                className="track"
                aria-label={"Go to " + slide.name}
                aria-current={i === k ? "true" : undefined}
                onClick={() => go(k)}
              >
                {i === k && (
                  <span
                    style={{
                      animationPlayState: playing ? "running" : "paused",
                    }}
                    onAnimationEnd={() => move(1)}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
        <div className="upcoming">
          <div className="thumbs">
            {[1, 2, 3].map((n) => {
              const s = slides[wrap(i + n)];
              return (
                <button
                  key={n}
                  aria-label={"Show " + s.name}
                  className="thumb"
                  onClick={() => go(i + n)}
                >
                  <div className="thumb-image">
                    <Image
                      key={s.slug}
                      src={landscape(s)}
                      alt=""
                      fill
                      sizes="128px"
                    />
                  </div>
                  <span>{s.name}</span>
                </button>
              );
            })}
          </div>
          <Arrows move={move} />
        </div>
      </div>
      {film && <Film d={d} close={() => watch(false)} />}
    </section>
  );
}
