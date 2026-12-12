"use client";

import type { Map as MapLibreMap } from "maplibre-gl";
import { useEffect, useRef } from "react";
import "maplibre-gl/dist/maplibre-gl.css";

// Sample position in Hout Bay, Cape Town. The fuel pin is illustrative.
const here: [number, number] = [18.3565, -34.0425];
const fuel: [number, number] = [18.3512, -34.0372];

export function PhoneMap() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let map: MapLibreMap | undefined;
    let disposed = false;

    async function start(node: HTMLDivElement) {
      const gl = await import("maplibre-gl");
      if (disposed) return;
      try {
        map = new gl.Map({
          container: node,
          style: "https://tiles.openfreemap.org/styles/liberty",
          center: here,
          zoom: 13.6,
          interactive: false,
          attributionControl: false,
        });
      } catch {
        return; // no WebGL: the sand background stays
      }
      const dot = document.createElement("div");
      dot.className = "size-4 rounded-full border-[3px] border-card bg-[oklch(0.62_0.17_258)] shadow-md";
      const pin = document.createElement("div");
      pin.className = "size-6 rounded-lg border-2 border-ink bg-marigold shadow-md";
      new gl.Marker({ element: dot }).setLngLat(here).addTo(map);
      new gl.Marker({ element: pin }).setLngLat(fuel).addTo(map);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        void start(el);
      },
      { rootMargin: "400px" },
    );
    observer.observe(el);

    return () => {
      disposed = true;
      observer.disconnect();
      map?.remove();
    };
  }, []);

  return (
    <div className="absolute inset-0 bg-sand">
      <div ref={box} className="h-full w-full" />
    </div>
  );
}
