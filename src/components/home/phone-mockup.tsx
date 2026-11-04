import { BatteryCharging, MapPin, Navigation, Sun, Zap } from "lucide-react";

// Illustrative app UI — sample data only.
const pins = [
  { top: "22%", left: "28%", available: true },
  { top: "38%", left: "64%", available: true },
  { top: "55%", left: "38%", available: false },
  { top: "30%", left: "48%", available: true, active: true },
];

export function PhoneMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[300px]">
      <div className="rounded-[2.75rem] bg-ink p-2.5 shadow-2xl ring-1 shadow-black/40 ring-white/10">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-sand">
          <div className="absolute top-2 left-1/2 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-ink" />

          <div className="relative h-[340px] bg-primary-50">
            <svg className="absolute inset-0 size-full" aria-hidden="true">
              <path
                d="M-10 120 C 80 100, 140 180, 320 150"
                className="stroke-white"
                strokeWidth="14"
                fill="none"
              />
              <path
                d="M90 -10 C 110 120, 60 220, 120 360"
                className="stroke-white"
                strokeWidth="10"
                fill="none"
              />
              <path
                d="M-10 260 C 120 240, 200 300, 320 270"
                className="stroke-white"
                strokeWidth="8"
                fill="none"
              />
              <path
                d="M220 -10 L 200 360"
                className="stroke-primary-100"
                strokeWidth="18"
                fill="none"
              />
            </svg>
            {pins.map((pin, i) => (
              <span
                key={i}
                style={{ top: pin.top, left: pin.left }}
                className={
                  pin.active
                    ? "absolute grid size-10 place-items-center rounded-full bg-primary-800 text-volt-400 shadow-lg ring-4 ring-primary-800/20"
                    : `absolute grid size-7 place-items-center rounded-full text-white shadow ${pin.available ? "bg-primary-600" : "bg-muted"}`
                }
              >
                <Zap className={pin.active ? "size-5" : "size-3.5"} fill="currentColor" />
              </span>
            ))}
            <span className="absolute top-[62%] left-[58%] grid size-5 place-items-center rounded-full bg-white shadow">
              <span className="size-2.5 rounded-full bg-blue-500" />
            </span>
          </div>

          <div className="relative -mt-8 rounded-t-3xl bg-white px-5 pt-3 pb-6">
            <div className="mx-auto h-1 w-10 rounded-full bg-line" />
            <div className="mt-4 flex items-start justify-between">
              <div>
                <p className="font-display font-bold text-ink">Admiralty Way Hub</p>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                  <MapPin className="size-3" /> Lekki, Lagos · 0.8 km
                </p>
              </div>
              <span className="rounded-full bg-primary-50 px-2 py-1 text-[10px] font-semibold text-primary-800">
                4/6 free
              </span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[
                ["60 kW", "DC fast"],
                ["CCS2", "GB/T"],
                ["₦/kWh", "pay in naira"],
              ].map(([value, label]) => (
                <div key={value} className="rounded-xl bg-sand px-1 py-2">
                  <p className="text-xs font-bold text-ink">{value}</p>
                  <p className="text-[10px] text-muted">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-center gap-2 rounded-full bg-primary-800 py-3 text-sm font-semibold text-white">
              <Navigation className="size-4" /> Reserve & navigate
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-16 -left-6 flex items-center gap-2 rounded-2xl bg-white px-3 py-2.5 shadow-xl sm:-left-16">
        <span className="grid size-8 place-items-center rounded-full bg-volt-300 text-ink">
          <Sun className="size-4" />
        </span>
        <div>
          <p className="text-xs font-bold text-ink">Solar + battery</p>
          <p className="text-[10px] text-muted">Grid down? Still charging</p>
        </div>
      </div>

      <div className="absolute top-44 -right-3 flex items-center gap-2 rounded-2xl bg-white px-3 py-2.5 shadow-xl sm:top-auto sm:-right-14 sm:bottom-24">
        <span className="grid size-8 place-items-center rounded-full bg-primary-100 text-primary-800">
          <BatteryCharging className="size-4" />
        </span>
        <div>
          <p className="text-xs font-bold text-ink">Charging · 68%</p>
          <div className="mt-1 h-1.5 w-20 overflow-hidden rounded-full bg-primary-100">
            <div className="h-full w-[68%] rounded-full bg-primary-600" />
          </div>
        </div>
      </div>
    </div>
  );
}
