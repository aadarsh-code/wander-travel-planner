"use client";
import { useEffect, useRef, useState } from "react";
import maplibregl, { type Map as LibreMap } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { type Destination } from "@/data/destinations";
type Props = {
  list: Destination[];
  active?: Destination;
  select: (s: string) => void;
  reset: number;
};
const center = (d: Destination): [number, number] => [
  d.coordinates[1],
  d.coordinates[0],
];
export default function MapCanvas({ list, active, select, reset }: Props) {
  const host = useRef<HTMLDivElement>(null),
    map = useRef<LibreMap | null>(null),
    [error, fail] = useState(false);
  useEffect(() => {
    let instance: LibreMap | undefined;
    try {
      instance = new maplibregl.Map({
        container: host.current!,
        center: [36, 21],
        zoom: 1,
        attributionControl: false,
        renderWorldCopies: false,
        dragRotate: false,
        maxZoom: 7,
        style: {
          version: 8,
          sources: {
            earth: {
              type: "geojson",
              data: "/world.geojson",
              attribution:
                '<a href="https://www.naturalearthdata.com/">Natural Earth</a>',
            },
          },
          layers: [
            {
              id: "sea",
              type: "background",
              paint: { "background-color": "#cbdeda" },
            },
            {
              id: "land",
              type: "fill",
              source: "earth",
              paint: {
                "fill-color": "#f2eada",
                "fill-outline-color": "#b8b9a4",
              },
            },
          ],
        },
      });
      instance.addControl(
        new maplibregl.NavigationControl({ showCompass: false }),
        "top-left",
      );
      instance.addControl(
        new maplibregl.AttributionControl({ compact: false }),
        "bottom-right",
      );
      instance.on("error", () => fail(true));
      map.current = instance;
    } catch {
      requestAnimationFrame(() => fail(true));
    }
    return () => {
      instance?.remove();
      map.current = null;
    };
  }, []);
  useEffect(() => {
    const m = map.current;
    if (!m) return;
    if (active) m.flyTo({ center: center(active), zoom: 4.6, duration: 850 });
    else
      m.fitBounds(
        [
          [-120, -57],
          [178, 73],
        ],
        { padding: 34, duration: 500 },
      );
  }, [active, reset]);
  useEffect(() => {
    const m = map.current;
    if (!m) return;
    let markers: maplibregl.Marker[] = [];
    function render() {
      if (!m) return;
      markers.forEach((marker) => marker.remove());
      const groups: Destination[][] = [];
      for (const d of list) {
        const group = groups.find(
          (g) => m.project(center(g[0])).dist(m.project(center(d))) < 38,
        );
        if (group) group.push(d);
        else groups.push([d]);
      }
      markers = groups.map((group) => {
        const d = group.find((x) => x === active) || group[0];
        const el = document.createElement("button"),
          cluster = group.length > 1;
        el.className =
          "pin" + (active === d ? " picked" : "") + (cluster ? " cluster" : "");
        el.title = group.map((g) => g.name).join(", ");
        el.setAttribute(
          "aria-label",
          cluster ? "Zoom to " + el.title : "Show " + d.name,
        );
        el.textContent = cluster ? String(group.length) : "";
        el.onclick = () => {
          if (cluster) m.easeTo({ center: center(d), zoom: m.getZoom() + 2 });
          else select(d.slug);
        };
        const host = document.createElement("div");
        host.append(el);
        const marker = new maplibregl.Marker({
          element: host,
          anchor: "top-left",
          offset: [-18, -18],
        })
          .setLngLat(center(d))
          .addTo(m);
        host.removeAttribute("role");
        host.removeAttribute("aria-label");
        return marker;
      });
    }
    render();
    m.on("moveend", render);
    return () => {
      m.off("moveend", render);
      markers.forEach((marker) => marker.remove());
    };
  }, [list, active, select]);
  return (
    <>
      <div className="atlas" ref={host} />
      {error && (
        <div className="map-error center">
          Map unavailable. Use the destination list or guide instead.
        </div>
      )}
    </>
  );
}
