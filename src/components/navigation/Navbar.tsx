"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Heart, Search, ChevronDown, ArrowUpRight, Menu } from "lucide-react";
import { destinations, continents } from "@/data/destinations";
import { links } from "@/config/site";
import { useWander } from "@/store/useWander";
import { Modal } from "@/components/ui/Controls";
import Wordmark from "@/components/ui/Wordmark";
import { match } from "@/lib/trip";
export default function Navbar() {
  const path = usePathname(),
    saved = useWander((s) => s.saved.length);
  const hero =
    path === "/" ||
    /^\/(destinations|journal)\//.test(path) ||
    path === "/about";
  const [open, set] = useState(""),
    [preview, show] = useState(0),
    [query, search] = useState("");
  const nav = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const dismiss = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const cancel = () => clearTimeout(dismiss.current);
  const leave = () => {
    cancel();
    dismiss.current = setTimeout(
      () => set((o) => (o === "places" ? "" : o)),
      170,
    );
  };
  useEffect(() => () => clearTimeout(dismiss.current), []);
  useEffect(() => {
    let last = 0;
    const scroll = () => {
      const y = window.scrollY;
      nav.current?.classList.toggle("solid", y > 40);
      if (Math.abs(y - last) > 6) {
        nav.current?.classList.toggle("hideNav", y > last && y > 110);
        last = y;
      }
    };
    scroll();
    window.addEventListener("scroll", scroll);
    return () => window.removeEventListener("scroll", scroll);
  }, [path]);
  const close = () => {
    cancel();
    set("");
  };
  const trip = (
    <Link href="/plan-trip" className="navTrip magnetic">
      Plan a Trip <ArrowUpRight size={17} />
    </Link>
  );
  const wishlist = (
    <Link
      href="/wishlist"
      className="wish"
      aria-label={"Wishlist, " + saved + " saved"}
    >
      <Heart />
      {!!saved && <b>{saved}</b>}
    </Link>
  );
  const item = (name: string) => (
    <Link
      key={name}
      href={"/" + name.toLowerCase()}
      aria-current={
        path.startsWith("/" + name.toLowerCase()) ? "page" : undefined
      }
    >
      {name}
    </Link>
  );
  return (
    <header
      ref={nav}
      className={"navbar " + (hero ? "over " : "") + (open ? "opened" : "")}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (open === "places") trigger.current?.focus();
          close();
        }
      }}
    >
      <div className="navwrap">
        <Wordmark />
        <nav className="desktop" aria-label="Primary">
          <div
            className="drop"
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") {
                cancel();
                dismiss.current = setTimeout(() => set("places"), 135);
              }
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") leave();
            }}
            onFocus={cancel}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) close();
            }}
          >
            {item(links[0])}
            <button
              ref={trigger}
              aria-label="Destination menu"
              aria-controls={open === "places" ? "places" : undefined}
              aria-expanded={open === "places"}
              onClick={() => {
                cancel();
                set(open === "places" ? "" : "places");
              }}
            >
              <ChevronDown size={14} />
            </button>
            {open === "places" && (
              <div className="dropdown" id="places">
                <div>
                  <span className="label">Popular</span>
                  {destinations.slice(0, 6).map((d, i) => (
                    <Link
                      key={d.slug}
                      onFocus={() => show(i)}
                      onMouseEnter={() => show(i)}
                      href={"/destinations/" + d.slug}
                    >
                      {d.name}
                    </Link>
                  ))}
                </div>
                <div>
                  <span className="label">Continents</span>
                  {continents.map((c) => (
                    <Link href={"/destinations?continent=" + c} key={c}>
                      {c}
                    </Link>
                  ))}
                  <Link className="inline" href="/destinations">
                    View all destinations <ArrowUpRight />
                  </Link>
                </div>
                <Link
                  className="photo"
                  href={"/destinations/" + destinations[preview].slug}
                >
                  <Image
                    key={preview}
                    loading="eager"
                    fill
                    sizes="300px"
                    src={destinations[preview].heroImage}
                    alt=""
                  />
                  <span key={preview + "caption"}>
                    {destinations[preview].name}
                    <ArrowUpRight />
                  </span>
                </Link>
              </div>
            )}
          </div>
          {links.slice(1).map(item)}
        </nav>
        <div className="actions">
          <button
            aria-label="Search destinations"
            onClick={() => set("search")}
          >
            <Search />
          </button>
          {wishlist}
          {trip}
          <button
            className="hamburger"
            aria-label="Open menu"
            aria-expanded={open === "menu"}
            onClick={() => set("menu")}
          >
            <Menu />
          </button>
        </div>
      </div>
      {open === "menu" && (
        <Modal variant="full mobilemenu" label="Navigation" onClose={close}>
          <Image src={destinations[5].gallery[2]} alt="" fill sizes="100vw" />
          <Wordmark />
          <nav>
            {links.map(item)}
            <div className="menu-end">
              {item("Wishlist")}
              {item("Contact")}
            </div>
            {trip}
          </nav>
        </Modal>
      )}
      {open === "search" && (
        <Modal label="Search destinations" onClose={close}>
          <h2>Where to?</h2>
          <form action="/destinations" className="row">
            <input
              type="search"
              aria-label="Destination"
              autoFocus
              name="q"
              value={query}
              onChange={(e) => search(e.target.value)}
              placeholder="City, country or region"
            />
            <button className="btn">Search</button>
          </form>
          <div className="suggestions">
            {destinations
              .filter((d) => match(d, query))
              .map((d) => (
                <Link key={d.slug} href={"/destinations/" + d.slug}>
                  <Image width={56} height={42} src={d.thumbnail} alt="" />
                  {d.name}
                  <ArrowUpRight />
                </Link>
              ))}
            {!destinations.some((d) => match(d, query)) && (
              <p>No matches. Try another place.</p>
            )}
          </div>
        </Modal>
      )}
    </header>
  );
}
