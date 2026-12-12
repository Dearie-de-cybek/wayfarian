"use client";

import type { Map as MapLibreMap, Marker } from "maplibre-gl";
import { useEffect, useRef, useState } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
import { route } from "./route";

// Running distance along the route, in km, so riders move at an even pace.
const km = route.reduce<number[]>((acc, [lng, lat], i) => {
  if (!i) return [0];
  const [pLng, pLat] = route[i - 1];
  const x = (lng - pLng) * Math.cos((lat * Math.PI) / 180);
  acc.push(acc[i - 1] + Math.hypot(x, lat - pLat) * 111.32);
  return acc;
}, []);
const total = km[km.length - 1];

function pointAt(d: number): [number, number] {
  const i = Math.max(1, km.findIndex((v) => v >= d));
  const t = (d - km[i - 1]) / (km[i] - km[i - 1] || 1);
  const [a, b] = [route[i - 1], route[i]];
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

const riders = [
  { id: "NF", name: "Nadia (you)", lead: 0, tone: "bg-marigold" },
  { id: "TO", name: "Tobi", lead: -0.9, tone: "bg-card" },
  { id: "AB", name: "Ama", lead: -2.1, tone: "bg-card" },
];

const line = (coordinates: [number, number][]) => ({ type: "Feature" as const, properties: {}, geometry: { type: "LineString" as const, coordinates } });

export function LiveMap() {
  const box = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [lead, setLead] = useState(3);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let map: MapLibreMap | undefined;
    let frame = 0;
    let visible = false;
    let disposed = false;
    let started = false;
    const markers: Marker[] = [];

    async function start(node: HTMLDivElement) {
      const gl = await import("maplibre-gl");
      if (disposed) return;
      const bounds = route.reduce((b, p) => b.extend(p), new gl.LngLatBounds(route[0], route[0]));
      try {
        map = new gl.Map({
          container: node,
          style: "https://tiles.openfreemap.org/styles/liberty",
          bounds,
          fitBoundsOptions: { padding: 44 },
          cooperativeGestures: true,
          attributionControl: { compact: true },
        });
      } catch {
        setFailed(true);
        return;
      }
      const m = map;
      m.addControl(new gl.NavigationControl({ showCompass: false }), "top-right");
      m.on("load", () => {
        m.addSource("route", { type: "geojson", data: line(route) });
        m.addSource("done", { type: "geojson", data: line(route.slice(0, 2)) });
        const layout = { "line-cap": "round" as const, "line-join": "round" as const };
        m.addLayer({ id: "route", type: "line", source: "route", layout, paint: { "line-color": "#1c1a17", "line-width": 9 } });
        m.addLayer({ id: "done", type: "line", source: "done", layout, paint: { "line-color": "#f4a524", "line-width": 6 } });

        for (const rider of riders) {
          const pin = document.createElement("div");
          pin.className = `grid size-9 place-items-center rounded-full border-[3px] border-ink text-xs font-extrabold text-ink shadow-lg ${rider.tone}`;
          pin.textContent = rider.id;
          markers.push(new gl.Marker({ element: pin }).setLngLat(route[0]).addTo(m));
        }
        setReady(true);

        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const source = m.getSource("done") as import("maplibre-gl").GeoJSONSource;
        let travelled = 3;
        let last = performance.now();
        let painted = 0;
        const tick = (now: number) => {
          // The leader loops the route in about 40 seconds.
          if (visible && !reduce) travelled = 2.2 + ((travelled - 2.2 + ((now - last) / 40000) * total) % (total - 2.2));
          last = now;
          if (visible && now - painted > 33) {
            painted = now;
            riders.forEach((r, i) => markers[i].setLngLat(pointAt(Math.max(0, travelled + r.lead))));
            const i = km.findIndex((v) => v >= travelled);
            source.setData(line([...route.slice(0, Math.max(1, i)), pointAt(travelled)]));
            setLead(Math.round(travelled * 10) / 10);
          }
          frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      });
    }

    // Load the map library and tiles only when the section is close.
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !started) {
          started = true;
          void start(el);
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(el);

    return () => {
      disposed = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
      map?.remove();
    };
  }, []);

  return (
    <figure className="notch relative overflow-hidden rounded-[32px] bg-card/5">
      <div ref={box} role="region" aria-label="Live map of three riders on Chapman's Peak Drive, Cape Town" className="h-[420px] w-full text-ink md:h-[560px]" />
      {!ready && (
        <p className="absolute inset-0 grid place-items-center font-bold text-card/60">{failed ? "The map could not load on this device." : "Loading map"}</p>
      )}
      <figcaption className="border-t border-card/10 p-4">
        <p className="text-sm font-bold text-card/60">Chapman&apos;s Peak Drive, Cape Town. Sample ride.</p>
        <ul className="mt-3 grid grid-cols-3 gap-2">
          {riders.map((r) => (
            <li key={r.id} className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
              <span aria-hidden className={`grid size-8 shrink-0 place-items-center rounded-full text-[11px] font-extrabold text-ink ${r.tone}`}>{r.id}</span>
              <span className="leading-tight">
                <span className="block text-sm font-extrabold">{r.name}</span>
                <span className="block font-mono text-xs text-card/70">{Math.max(0, lead + r.lead).toFixed(1)} km</span>
              </span>
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
