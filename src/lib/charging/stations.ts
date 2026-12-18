// Sample network data — replace with the charging backend once it exists.

export type Connector = "Type 2" | "CCS2" | "GB/T";

export type Charger = {
  connector: Connector;
  powerKw: number;
  count: number;
};

export type Station = {
  id: string;
  name: string;
  address: string;
  city: string;
  lat: number;
  lng: number;
  hours: string;
  amenities: string[];
  chargers: Charger[];
};

export type StationStatus = Station & {
  total: number;
  available: number;
};

export const stations: Station[] = [
  {
    id: "lekki-admiralty",
    name: "Admiralty Way Hub",
    address: "Admiralty Way, Lekki Phase 1",
    city: "Lagos",
    lat: 6.4474,
    lng: 3.472,
    hours: "24/7",
    amenities: ["Café", "Wi-Fi", "Security"],
    chargers: [
      { connector: "CCS2", powerKw: 60, count: 2 },
      { connector: "GB/T", powerKw: 60, count: 2 },
      { connector: "Type 2", powerKw: 22, count: 2 },
    ],
  },
  {
    id: "vi-adeola-odeku",
    name: "Adeola Odeku Hub",
    address: "Adeola Odeku Street, Victoria Island",
    city: "Lagos",
    lat: 6.4296,
    lng: 3.4215,
    hours: "24/7",
    amenities: ["Restrooms", "Security"],
    chargers: [
      { connector: "CCS2", powerKw: 120, count: 2 },
      { connector: "Type 2", powerKw: 22, count: 4 },
    ],
  },
  {
    id: "ikoyi-bourdillon",
    name: "Bourdillon Point",
    address: "Bourdillon Road, Ikoyi",
    city: "Lagos",
    lat: 6.452,
    lng: 3.435,
    hours: "6am – 11pm",
    amenities: ["Shopping", "Security"],
    chargers: [{ connector: "Type 2", powerKw: 22, count: 4 }],
  },
  {
    id: "yaba-herbert-macaulay",
    name: "Yaba Tech Corridor",
    address: "Herbert Macaulay Way, Yaba",
    city: "Lagos",
    lat: 6.5095,
    lng: 3.3711,
    hours: "24/7",
    amenities: ["Wi-Fi", "Food court"],
    chargers: [
      { connector: "CCS2", powerKw: 60, count: 2 },
      { connector: "GB/T", powerKw: 60, count: 1 },
    ],
  },
  {
    id: "ikeja-obafemi-awolowo",
    name: "Ikeja Central Hub",
    address: "Obafemi Awolowo Way, Ikeja",
    city: "Lagos",
    lat: 6.6143,
    lng: 3.3577,
    hours: "24/7",
    amenities: ["Shopping", "Restrooms", "Security"],
    chargers: [
      { connector: "CCS2", powerKw: 120, count: 2 },
      { connector: "GB/T", powerKw: 60, count: 2 },
      { connector: "Type 2", powerKw: 22, count: 4 },
    ],
  },
  {
    id: "ajah-lekki-epe",
    name: "Ajah Expressway Stop",
    address: "Lekki–Epe Expressway, Ajah",
    city: "Lagos",
    lat: 6.4669,
    lng: 3.5727,
    hours: "24/7",
    amenities: ["Restrooms", "Shade"],
    chargers: [
      { connector: "CCS2", powerKw: 60, count: 2 },
      { connector: "GB/T", powerKw: 60, count: 2 },
    ],
  },
  {
    id: "abuja-wuse-2",
    name: "Wuse II Hub",
    address: "Aminu Kano Crescent, Wuse II",
    city: "Abuja",
    lat: 9.079,
    lng: 7.47,
    hours: "24/7",
    amenities: ["Café", "Wi-Fi", "Security"],
    chargers: [
      { connector: "CCS2", powerKw: 60, count: 2 },
      { connector: "GB/T", powerKw: 60, count: 2 },
      { connector: "Type 2", powerKw: 22, count: 2 },
    ],
  },
  {
    id: "abuja-maitama",
    name: "Maitama Plaza",
    address: "Gana Street, Maitama",
    city: "Abuja",
    lat: 9.088,
    lng: 7.493,
    hours: "6am – 11pm",
    amenities: ["Shopping", "Security"],
    chargers: [{ connector: "Type 2", powerKw: 22, count: 4 }],
  },
  {
    id: "abuja-central",
    name: "Central Area Hub",
    address: "Herbert Macaulay Way, Central Business District",
    city: "Abuja",
    lat: 9.057,
    lng: 7.489,
    hours: "24/7",
    amenities: ["Restrooms", "Security"],
    chargers: [
      { connector: "CCS2", powerKw: 120, count: 2 },
      { connector: "Type 2", powerKw: 22, count: 2 },
    ],
  },
  {
    id: "abuja-gwarinpa",
    name: "Gwarinpa Estate Hub",
    address: "1st Avenue, Gwarinpa",
    city: "Abuja",
    lat: 9.11,
    lng: 7.403,
    hours: "24/7",
    amenities: ["Shade", "Security"],
    chargers: [
      { connector: "GB/T", powerKw: 60, count: 2 },
      { connector: "Type 2", powerKw: 22, count: 2 },
    ],
  },
];

export function getStation(id: string) {
  return stations.find((s) => s.id === id);
}

export function totalChargers(station: Station) {
  return station.chargers.reduce((sum, c) => sum + c.count, 0);
}
