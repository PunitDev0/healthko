"use client";
import { useEffect, useRef, useState } from "react";
import { LocateFixed, Search } from "lucide-react";
import { addressAt, DELHI, loadLeaflet, searchPlaces } from "@/lib/places";
import { inputClass, plainButtonClass } from "./ui";

const round = (p) => ({ lat: Number(p.lat.toFixed(6)), lng: Number(p.lng.toFixed(6)) });

/** Visit location: current location, area search, or a tap on the map. onPick(pin, place|null). */
export default function LocationPicker({ pin, onPick }) {
  const box = useRef(null);
  const map = useRef(null);
  const marker = useRef(null);
  const latest = useRef(0);
  const pick = useRef(null);
  const [mapReady, setMapReady] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  const [busy, setBusy] = useState("");
  const [message, setMessage] = useState("");

  // A new point: pin first, its address a moment later (only for the last tap).
  const choose = async (point) => {
    const n = ++latest.current;
    const p = round(point);
    onPick(p, null);
    setMessage("");
    const found = await addressAt(p);
    if (n === latest.current && found?.label) onPick(p, found);
  };
  useEffect(() => { pick.current = choose; });

  useEffect(() => {
    let gone = false;
    loadLeaflet()
      .then((L) => {
        if (gone || !box.current || map.current) return;
        map.current = L.map(box.current).setView([DELHI.lat, DELHI.lng], 10);
        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "&copy; OpenStreetMap contributors" }).addTo(map.current);
        map.current.on("click", (e) => pick.current(e.latlng));
        setMapReady(true);
      })
      .catch(() => !gone && setMessage("The map could not load. Use your current location or search your area."));
    return () => {
      gone = true;
      map.current?.remove();
      map.current = null;
      marker.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapReady || !map.current || !pin) return;
    if (!marker.current) {
      marker.current = window.L.marker([pin.lat, pin.lng], { draggable: true }).addTo(map.current);
      marker.current.on("dragend", () => pick.current(marker.current.getLatLng()));
    } else marker.current.setLatLng([pin.lat, pin.lng]);
    map.current.setView([pin.lat, pin.lng], Math.max(map.current.getZoom(), 16));
  }, [pin, mapReady]);

  const locate = () => {
    if (!navigator.geolocation) return setMessage("This browser cannot share your location. Search your area instead.");
    setBusy("locate");
    setMessage("");
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setBusy("");
        choose({ lat: p.coords.latitude, lng: p.coords.longitude });
      },
      (e) => {
        setBusy("");
        setMessage(e.code === 1 ? "Location permission is off. Allow it in the browser, or search your area." : "Could not find your location. Search your area instead.");
      },
      { enableHighAccuracy: true, timeout: 15_000, maximumAge: 60_000 },
    );
  };

  const search = async () => {
    if (query.trim().length < 3 || busy) return;
    setBusy("search");
    setMessage("");
    setResults(null);
    try {
      const rows = await searchPlaces(query.trim());
      setResults(rows);
      if (!rows.length) setMessage("Nothing found. Try the area or a landmark, then move the pin.");
    } catch {
      setMessage("Search is not working right now. Use your current location or tap the map.");
    } finally {
      setBusy("");
    }
  };

  return (
    <div className="space-y-3">
      <button type="button" onClick={locate} disabled={busy === "locate"} className={`${plainButtonClass} w-full`}>
        <LocateFixed size={18} /> {busy === "locate" ? "Finding you..." : "Use my current location"}
      </button>
      <div className="flex gap-2">
        <input type="search" aria-label="Search area or landmark" placeholder="Or search area or landmark" value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); search(); } }} className={inputClass} />
        <button type="button" onClick={search} disabled={busy === "search"} aria-label="Search" className={`${plainButtonClass} shrink-0`}><Search size={18} /></button>
      </div>
      {results?.length > 0 && (
        <ul className="overflow-hidden rounded-xl border border-gray-200">
          {results.map((r) => (
            <li key={`${r.lat},${r.lng}`} className="border-b border-gray-100 last:border-0">
              <button type="button" className="min-h-12 w-full px-4 py-3 text-left text-base hover:bg-[#EEF3FF]"
                onClick={() => { latest.current++; setResults(null); setQuery(""); onPick(round(r), r); }}>{r.label}</button>
            </li>
          ))}
        </ul>
      )}
      {message && <p role="status" className="text-sm font-medium text-amber-800">{message}</p>}
      <div ref={box} aria-label="Map: tap to set the visit location" className="relative z-0 h-64 w-full overflow-hidden rounded-xl border border-gray-200 bg-gray-100" />
      <p className="text-sm text-gray-500">{pin ? "Drag the pin if it is not exactly on your home." : "Tap the map to place the pin on your home."}</p>
    </div>
  );
}
