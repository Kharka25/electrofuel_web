"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Station } from "@/lib/charging/stations";

export type MapStation = Station & { available?: number; total: number };

type LeafletMapProps = {
  stations: MapStation[];
  selectedId?: string;
  onSelect: (id: string) => void;
};

/** Width covered by the floating station panel on desktop (panel + gap). */
const PANEL_OFFSET = 420;

function panelOffset() {
  return window.matchMedia("(min-width: 1024px)").matches ? PANEL_OFFSET : 0;
}

function pinIcon(station: MapStation, selected: boolean) {
  const state =
    station.available === undefined ? "loading" : station.available > 0 ? "free" : "busy";
  const label = station.available ?? "·";
  return L.divIcon({
    className: "",
    html: `<div class="ef-pin ef-pin--${state}${selected ? " ef-pin--selected" : ""}"><span>${label}</span></div>`,
    iconSize: [40, 48],
    iconAnchor: [20, 46],
  });
}

/**
 * Leaflet driven directly (no react-leaflet): the map is created and destroyed
 * in one effect, so Strict Mode and Fast Refresh remounts get a fresh instance.
 */
export default function LeafletMap({ stations, selectedId, onSelect }: LeafletMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.LayerGroup | null>(null);
  const latest = useRef({ stations, onSelect });

  // Declared first so the effects below always see the current props.
  useEffect(() => {
    latest.current = { stations, onSelect };
  });

  useEffect(() => {
    const map = L.map(containerRef.current!, {
      center: [6.5, 3.42],
      zoom: 11,
      scrollWheelZoom: false,
      zoomControl: false,
    });
    L.control.zoom({ position: "topright" }).addTo(map);
    // OSM's public tiles are for light use only — switch to a keyed provider before launch.
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);
    markersRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current = null;
    };
  }, []);

  useEffect(() => {
    const layer = markersRef.current;
    if (!layer) return;
    layer.clearLayers();
    for (const station of stations) {
      L.marker([station.lat, station.lng], {
        icon: pinIcon(station, station.id === selectedId),
        title: station.name,
      })
        .on("click", () => latest.current.onSelect(station.id))
        .addTo(layer);
    }
  }, [stations, selectedId]);

  // Re-fit only when the set of stations changes (e.g. switching city), not on live updates.
  const ids = stations.map((s) => s.id).join(",");
  useEffect(() => {
    const map = mapRef.current;
    const current = latest.current.stations;
    if (!map || !current.length) return;
    map.fitBounds(L.latLngBounds(current.map((s) => [s.lat, s.lng])), {
      paddingTopLeft: [panelOffset() + 48, 48],
      paddingBottomRight: [48, 48],
      maxZoom: 13,
    });
  }, [ids]);

  useEffect(() => {
    const map = mapRef.current;
    const station = latest.current.stations.find((s) => s.id === selectedId);
    if (map && station) {
      // Centre the pin in the part of the map not covered by the panel.
      const zoom = Math.max(map.getZoom(), 14);
      const point = map.project([station.lat, station.lng], zoom).subtract([panelOffset() / 2, 0]);
      map.flyTo(map.unproject(point, zoom), zoom, { duration: 0.6 });
    }
  }, [selectedId]);

  return <div ref={containerRef} className="size-full" />;
}
