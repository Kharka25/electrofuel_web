import { connection } from "next/server";
import { stations, totalChargers, type StationStatus } from "@/lib/charging/stations";

// Simulated live availability until the charger telemetry backend is connected.
export async function GET() {
  await connection();

  const data: StationStatus[] = stations.map((station) => {
    const total = totalChargers(station);
    // Bias towards some free capacity, with the occasional full hub.
    const inUse = Math.round(Math.random() ** 1.5 * total);
    return { ...station, total, available: total - inUse };
  });

  return Response.json(
    { updatedAt: new Date().toISOString(), stations: data },
    { headers: { "Cache-Control": "no-store" } },
  );
}
