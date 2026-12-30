"use client";
// Map and address search for the visit location (OpenStreetMap, free), the
// same as "Book for patient" in the admin panel. Its rules: no
// search-as-you-type, at most one request per second.
const NOMINATIM = "https://nominatim.openstreetmap.org";
const LEAFLET = "https://unpkg.com/leaflet@1.9.4/dist/leaflet";
export const DELHI = { lat: 28.55, lng: 77.15 };

const clean = (parts) => {
  const seen = new Set();
  return parts.map((p) => String(p ?? "").trim()).filter((p) => p && !seen.has(p.toLowerCase()) && seen.add(p.toLowerCase()));
};
const line = (a = {}) =>
  clean([
    clean([a.house_number, a.road]).join(" "), a.neighbourhood || a.residential, a.suburb || a.quarter,
    a.city_district, a.city || a.town || a.village || a.county, clean([a.state, a.postcode]).join(" "),
  ]).join(", ");
/** What a saved address needs besides the text. */
const place = (a = {}) => ({ city: a.city || a.town || a.village || a.county || a.state_district || "", state: a.state || "", zipCode: a.postcode || "" });

async function ask(path, params) {
  const url = new URL(NOMINATIM + path);
  for (const [k, v] of Object.entries({ format: "jsonv2", addressdetails: 1, "accept-language": "en", ...params })) url.searchParams.set(k, v);
  const res = await fetch(url, { signal: AbortSignal.timeout(12_000) });
  if (!res.ok) throw new Error("search failed");
  return res.json();
}

/** Places in India for a typed area, best near Delhi NCR: [{ label, lat, lng, ... }]. */
export async function searchPlaces(query) {
  const rows = await ask("/search", { q: query, countrycodes: "in", limit: 6, viewbox: "76.70,29.00,77.65,28.10", bounded: 0 });
  return rows
    .map((r) => ({ label: clean([r.name, ...line(r.address).split(", ")]).join(", "), lat: Number(r.lat), lng: Number(r.lon), ...place(r.address) }))
    .filter((r) => r.label && Number.isFinite(r.lat) && Number.isFinite(r.lng));
}

/** Address of a map point, or null (never throws). */
export async function addressAt({ lat, lng }) {
  try {
    const r = await ask("/reverse", { lat, lon: lng, zoom: 18 });
    return { label: line(r.address) || r.display_name || "", ...place(r.address) };
  } catch {
    return null;
  }
}

let leaflet;
export function loadLeaflet() {
  leaflet ||= new Promise((resolve, reject) => {
    if (window.L) return resolve(window.L);
    const css = Object.assign(document.createElement("link"), { rel: "stylesheet", href: `${LEAFLET}.css`, integrity: "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=", crossOrigin: "" });
    const js = Object.assign(document.createElement("script"), { src: `${LEAFLET}.js`, integrity: "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=", crossOrigin: "" });
    js.onload = () => resolve(window.L);
    js.onerror = () => { leaflet = null; reject(new Error("map")); };
    document.head.append(css, js);
  });
  return leaflet;
}
