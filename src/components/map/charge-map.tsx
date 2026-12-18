"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowLeft, Clock, Zap } from "lucide-react";
import type { MapStation } from "@/components/map/leaflet-map";
import { LiveDot } from "@/components/ui/live-dot";
import { totalChargers, type Station, type StationStatus } from "@/lib/charging/stations";
import { cities } from "@/lib/site";
import { cn } from "@/lib/utils";

const LeafletMap = dynamic(() => import("@/components/map/leaflet-map"), {
  ssr: false,
  loading: () => <div className="size-full animate-pulse bg-primary-50" />,
});

const REFRESH_MS = 30_000;

type ChargeMapProps = {
  stations: Station[];
  className?: string;
};

export function ChargeMap({ stations, className }: ChargeMapProps) {
  const [live, setLive] = useState<{ updatedAt: string; byId: Record<string, number> }>();
  const [city, setCity] = useState("Lagos");
  const [selectedId, setSelectedId] = useState<string>();

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch("/api/stations", { cache: "no-store" });
        const data: { updatedAt: string; stations: StationStatus[] } = await res.json();
        if (!cancelled) {
          setLive({
            updatedAt: data.updatedAt,
            byId: Object.fromEntries(data.stations.map((s) => [s.id, s.available])),
          });
        }
      } catch {
        // Keep showing the last known availability.
      }
    }
    load();
    const timer = setInterval(load, REFRESH_MS);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, []);

  const visible: MapStation[] = stations
    .filter((s) => s.city === city)
    .map((s) => ({ ...s, total: totalChargers(s), available: live?.byId[s.id] }));
  const selected = visible.find((s) => s.id === selectedId);

  return (
    <div className={cn("relative isolate flex flex-col bg-white lg:flow-root", className)}>
      <div className="h-[360px] lg:absolute lg:inset-0 lg:h-auto">
        <LeafletMap stations={visible} selectedId={selectedId} onSelect={setSelectedId} />
      </div>

      {/* Floats over the map on desktop, sized to its content; sits below it on small screens. */}
      <div className="flex min-h-0 flex-col border-t border-line lg:relative lg:z-[1000] lg:m-6 lg:w-[380px] lg:overflow-hidden lg:rounded-3xl lg:border-0 lg:bg-white/95 lg:shadow-2xl lg:ring-1 lg:shadow-black/15 lg:ring-black/5 lg:backdrop-blur">
        <div className="border-b border-line p-4">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-2 text-xs font-semibold text-primary-800">
              <LiveDot /> Live availability
            </p>
            {live && (
              <p className="text-xs text-muted">
                Updated{" "}
                {new Date(live.updatedAt).toLocaleTimeString("en-NG", {
                  hour: "numeric",
                  minute: "2-digit",
                  timeZone: "Africa/Lagos",
                })}
              </p>
            )}
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {cities.map((c) => {
              const soon = c.status !== "live";
              return (
                <button
                  key={c.name}
                  type="button"
                  disabled={soon}
                  aria-pressed={city === c.name}
                  onClick={() => {
                    setCity(c.name);
                    setSelectedId(undefined);
                  }}
                  className={cn(
                    "shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                    city === c.name
                      ? "border-primary-800 bg-primary-800 text-white"
                      : "border-line text-ink hover:border-primary-400",
                    "disabled:cursor-not-allowed disabled:border-dashed disabled:text-muted/70",
                  )}
                >
                  {c.name}
                  {soon && <span className="ml-1.5 text-[10px] uppercase">Soon</span>}
                </button>
              );
            })}
          </div>
        </div>

        {selected ? (
          <StationDetail station={selected} onBack={() => setSelectedId(undefined)} />
        ) : (
          <ul className="max-h-[420px] min-h-0 flex-1 divide-y divide-line overflow-y-auto lg:max-h-none lg:overflow-visible">
            {visible.map((station) => (
              <li key={station.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(station.id)}
                  className="flex w-full items-start gap-3 p-4 text-left transition-colors hover:bg-sand"
                >
                  <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-800">
                    <Zap className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold text-ink">{station.name}</span>
                    <span className="block truncate text-sm text-muted">{station.address}</span>
                    <span className="mt-2 flex flex-wrap gap-1.5">
                      {[...new Set(station.chargers.map((c) => c.connector))].map((c) => (
                        <span
                          key={c}
                          className="rounded-md bg-sand px-1.5 py-0.5 text-[11px] font-medium text-ink"
                        >
                          {c}
                        </span>
                      ))}
                    </span>
                  </span>
                  <Availability station={station} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function Availability({ station }: { station: MapStation }) {
  if (station.available === undefined) {
    return <span className="h-6 w-12 shrink-0 animate-pulse rounded-full bg-sand" />;
  }
  const free = station.available > 0;
  return (
    <span
      className={cn(
        "shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold",
        free ? "bg-primary-100 text-primary-800" : "bg-red-50 text-red-700",
      )}
    >
      {free ? `${station.available}/${station.total} free` : "Full"}
    </span>
  );
}

function StationDetail({ station, onBack }: { station: MapStation; onBack: () => void }) {
  return (
    <div className="flex-1 overflow-y-auto p-5">
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink"
      >
        <ArrowLeft className="size-4" /> All stations
      </button>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl font-bold text-ink">{station.name}</h3>
          <p className="mt-1 text-sm text-muted">{station.address}</p>
        </div>
        <Availability station={station} />
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-sm text-ink">
        <Clock className="size-4 text-primary-700" /> {station.hours}
      </p>

      <ul className="mt-5 space-y-2">
        {station.chargers.map((c) => (
          <li
            key={`${c.connector}-${c.powerKw}`}
            className="flex items-center justify-between rounded-xl bg-sand px-4 py-3 text-sm"
          >
            <span className="font-semibold text-ink">{c.connector}</span>
            <span className="text-muted">
              {c.powerKw} kW {c.powerKw >= 50 ? "DC" : "AC"} · ×{c.count}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {station.amenities.map((a) => (
          <span key={a} className="rounded-full border border-line px-2.5 py-1 text-xs text-muted">
            {a}
          </span>
        ))}
      </div>
    </div>
  );
}
