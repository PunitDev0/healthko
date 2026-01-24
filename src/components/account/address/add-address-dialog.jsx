"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
    GoogleMap,
    useJsApiLoader,
    Autocomplete,
} from "@react-google-maps/api";
import { Loader2, Search, X, Home, Briefcase, MapPin as MapPinIcon } from "lucide-react";

const containerStyle = {
    width: "100%",
    height: "100%",
};

const libraries = ["places"];

export default function AddAddressDialog({ open, onClose, onSave,loading }) {
    const [center, setCenter] = useState(null);
    const [mapLoading, setMapLoading] = useState(true);
    const [loadingAddress, setLoadingAddress] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [error, setError] = useState(null);
    const [addressType, setAddressType] = useState("home");

    const [address, setAddress] = useState({
        flatHouse: "",
        area: "",
        city: "",
        state: "",
        pincode: "",
        fullAddress: "",
        name: "",
        phone: "",
    });

    const mapRef = useRef(null);
    const autocompleteRef = useRef(null);

    const { isLoaded } = useJsApiLoader({
        googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
        libraries,
    });

    const fetchAddress = useCallback(async (lat, lng) => {
        setLoadingAddress(true);
        setError(null);
        try {
            const res = await fetch(
                `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`
            );
            const data = await res.json();
            if (data.status === "OK" && data.results.length) {
                const result = data.results[0];
                const components = result.address_components;

                // helper by type (still useful for city/state/pincode)
                const getByType = (types) =>
                    components.find((c) =>
                        types.some((t) => c.types.includes(t))
                    )?.long_name || "";

                // ✅ Blinkit-style AREA using index 1–5
                const areaParts = components
                    .slice(2, 6) // index 1,2,3,4,5
                    .map((c) => c.long_name)
                    .filter(Boolean);

                const shortAreaAddress = areaParts.join(", ");

                setAddress((prev) => ({
                    ...prev,
                    area: shortAreaAddress, // 👈 MAIN CHANGE
                    city: getByType(["locality", "administrative_area_level_2"]),
                    state: getByType(["administrative_area_level_1"]),
                    pincode: getByType(["postal_code"]),
                    fullAddress: result.formatted_address,
                }));

                console.log(result);
            }

        } catch (err) {
            setError("Failed to fetch address");
        } finally {
            setLoadingAddress(false);
        }
    }, []);

    //   console.log(address);


    const onMapIdle = useCallback(() => {
        if (!mapRef.current || !center) return;
        const c = mapRef.current.getCenter();
        const lat = c.lat();
        const lng = c.lng();
        if (
            Math.abs(lat - center.lat) < 0.00001 &&
            Math.abs(lng - center.lng) < 0.00001
        )
            return;
        setCenter({ lat, lng });
        fetchAddress(lat, lng);
    }, [center, fetchAddress]);

    const moveToLocation = (lat, lng) => {
        const pos = { lat, lng };
        setCenter(pos);
        mapRef.current?.panTo(pos);
        mapRef.current?.setZoom(18);
        fetchAddress(lat, lng);
    };

    const onPlaceChanged = () => {
        const p = autocompleteRef.current?.getPlace();
        if (!p?.geometry) return;
        setSearchQuery(p.formatted_address || "");
        moveToLocation(p.geometry.location.lat(), p.geometry.location.lng());
    };

    const useCurrentLocation = () => {
        if (!navigator.geolocation) {
            setError("Geolocation not supported");
            return;
        }
        setLoadingAddress(true);
        navigator.geolocation.getCurrentPosition(
            (pos) => moveToLocation(pos.coords.latitude, pos.coords.longitude),
            () => {
                setError("Location access denied");
                setLoadingAddress(false);
            },
            { enableHighAccuracy: true }
        );
    };

    useEffect(() => {
        if (!open || !isLoaded) return;
        setAddressType("home");
        setError(null);
        setSearchQuery("");
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
                setCenter(loc);
                fetchAddress(loc.lat, loc.lng);
                setMapLoading(false);
            },
            () => {
                setMapLoading(false);
                setError("Allow location access for better experience");
            }
        );
    }, [open, isLoaded, fetchAddress]);

    const handleSave = () => {
        if (!center) {
            setError("Please select a location");
            return;
        }
        if (!address.flatHouse.trim()) {
            setError("House/Flat no. is required");
            return;
        }
        if (!address.name.trim()) {
            setError("Name is required");
            return;
        }

        onSave?.({
            ...address,
            type: addressType,
            lat: center.lat,
            lng: center.lng,
        });
        onClose();
    };

    if (!open) return null;

    return (
        <Dialog open={open} onOpenChange={onClose} className="fixed z-50">
            <DialogContent className="w-full min-w-[90vw] md:min-w-[960px]  p-0  rounded-2xl shadow-2xl">
                <div className="grid h-full grid-cols-1 md:grid-cols-2">
                    {/* MAP SECTION */}
                    <div className="relative h-full bg-gray-50">
                        {/* Search Bar */}
                        <div className="absolute top-4 left-4 right-4 z-30">
                            <Autocomplete
                                onLoad={(a) => (autocompleteRef.current = a)}
                                onPlaceChanged={onPlaceChanged}
                            >
                                <div className="relative">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                                    <Input
                                        className="pl-12 pr-4 py-6 text-base bg-white shadow-xl rounded-2xl border-0 focus:ring-4 focus:ring-blue-300"
                                        placeholder="Search for area, street name..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </div>
                            </Autocomplete>
                        </div>

                        {/* Current Location Button */}
                        <button
                            onClick={useCurrentLocation}
                            className="absolute top-24 left-4 z-30 bg-white rounded-full p-3 shadow-xl hover:shadow-2xl hover:scale-110 transition-all"
                        >
                            <MapPinIcon className="h-6 w-6 text-blue-600" />
                        </button>

                        {/* Map */}
                        {mapLoading ? (
                            <div className="flex h-full items-center justify-center bg-gray-100">
                                <Loader2 className="h-12 w-12 animate-spin text-blue-600" />
                            </div>
                        ) : (
                            <GoogleMap
                                mapContainerStyle={containerStyle}
                                center={center || { lat: 20, lng: 77 }}
                                zoom={18}
                                onLoad={(m) => (mapRef.current = m)}
                                onIdle={onMapIdle}
                                options={{
                                    disableDefaultUI: true,
                                    zoomControl: false,
                                    gestureHandling: "greedy",
                                }}
                            />
                        )}

                        {/* Fixed Animated blue Pin - Blinkit Signature */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
                            <div className="relative animate-float">

                                {/* Outer ripple */}
                                <span className="absolute inset-0 w-16 h-16 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 rounded-full bg-blue-400/30 animate-ping" />
                                <span className="absolute inset-0 w-20 h-20 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 rounded-full bg-blue-400/20 animate-ping delay-300" />

                                {/* Glow ring */}
                                <div className="absolute inset-0 w-14 h-14 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 rounded-full blur-md bg-blue-500/40" />

                                {/* Main pin */}
                                <div className="relative z-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full p-3 shadow-[0_12px_30px_rgba(37,99,235,0.45)] border-4 border-white">
                                    <MapPinIcon className="h-8 w-8 text-white drop-shadow-md" />
                                </div>

                                {/* Pin tail */}
                                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[3px] h-10 bg-gradient-to-b from-blue-600 to-blue-400 rounded-full shadow-md" />
                            </div>
                        </div>


                        {/* Bottom Address Preview */}
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent pt-12 pb-6 px-6 z-10">
                            <p className="text-white text-base font-semibold leading-snug">
                                {loadingAddress ? "Fetching your exact address..." : address.fullAddress || "Move the map to place the pin at your entrance"}
                            </p>
                        </div>
                    </div>

                    {/* FORM SECTION */}
                    <div className="flex flex-col bg-white">
                        {/* Header */}
                        <div className="flex items-center justify-between px-6 py-5 border-b">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900">Confirm delivery address</h2>
                                <p className="text-sm text-gray-600 mt-1">Ensure the blue pin is exactly at your location</p>
                            </div>

                        </div>

                        {/* Address Type Selector */}
                        {/* <div className="px-6 py-6 bg-gray-50">
              <RadioGroup value={addressType} onValueChange={setAddressType} className="grid grid-cols-3 gap-4">
                <div className="flex flex-col items-center space-y-3">
                  <RadioGroupItem value="home" id="home" className="sr-only" />
                  <label
                    htmlFor="home"
                    className={`flex flex-col items-center justify-center w-full py-4 rounded-2xl border-2 cursor-pointer transition-all ${
                      addressType === "home" ? "border-blue-600 bg-blue-50" : "border-gray-200 bg-white"
                    }`}
                  >
                    <Home className="h-8 w-8 mb-2 text-blue-600" />
                    <span className="font-semibold">Home</span>
                  </label>
                </div>
                <div className="flex flex-col items-center space-y-3">
                  <RadioGroupItem value="work" id="work" className="sr-only" />
                  <label
                    htmlFor="work"
                    className={`flex flex-col items-center justify-center w-full py-4 rounded-2xl border-2 cursor-pointer transition-all ${
                      addressType === "work" ? "border-blue-600 bg-blue-50" : "border-gray-200 bg-white"
                    }`}
                  >
                    <Briefcase className="h-8 w-8 mb-2 text-blue-600" />
                    <span className="font-semibold">Work</span>
                  </label>
                </div>
                <div className="flex flex-col items-center space-y-3">
                  <RadioGroupItem value="other" id="other" className="sr-only" />
                  <label
                    htmlFor="other"
                    className={`flex flex-col items-center justify-center w-full py-4 rounded-2xl border-2 cursor-pointer transition-all ${
                      addressType === "other" ? "border-blue-600 bg-blue-50" : "border-gray-200 bg-white"
                    }`}
                  >
                    <div className="bg-gray-200 rounded-full p-4 mb-2">
                      <MapPinIcon className="h-8 w-8 text-gray-600" />
                    </div>
                    <span className="font-semibold">Other</span>
                  </label>
                </div>
              </RadioGroup>
            </div> */}

                        {/* Form Fields */}
                        <div className="flex-1 overflow-y-auto px-6 space-y-6 py-4">
                            {error && (
                                <div className="bg-red-50 text-red-700 px-5 py-4 rounded-xl text-sm font-medium">
                                    {error}
                                </div>
                            )}

                            <div>
                                <label className="text-base font-semibold text-gray-800">Flat / House / Floor / Building *</label>
                                <Input
                                    className="mt-2 h-14 text-lg rounded-xl border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                    placeholder="e.g. A-305, Sunflower Apartments, 3rd Floor"
                                    value={address.flatHouse}
                                    onChange={(e) => setAddress({ ...address, flatHouse: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="text-base font-semibold text-gray-800">Area / Locality *</label>
                                <Input
                                    className="mt-2 h-14 text-lg bg-gray-100 rounded-xl"
                                    value={address.area}
                                    readOnly
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-base font-semibold text-gray-800">City</label>
                                    <Input className="mt-2 h-14 text-lg bg-gray-100 rounded-xl" value={address.city} readOnly />
                                </div>
                                <div>
                                    <label className="text-base font-semibold text-gray-800">Pincode</label>
                                    <Input className="mt-2 h-14 text-lg bg-gray-100 rounded-xl" value={address.pincode} readOnly />
                                </div>
                            </div>

                            <div>
                                <label className="text-base font-semibold text-gray-800">Your Name *</label>
                                <Input
                                    className="mt-2 h-14 text-lg rounded-xl"
                                    placeholder="Full name"
                                    value={address.name}
                                    onChange={(e) => setAddress({ ...address, name: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="text-base font-semibold text-gray-800">Phone number (optional)</label>
                                <Input
                                    className="mt-2 h-14 text-lg rounded-xl"
                                    placeholder="+91"
                                    value={address.phone}
                                    onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Save Button */}
                        <div className="px-6 py-6 border-t bg-white">
                            <Button
                                onClick={handleSave}
                                disabled={loading || loadingAddress}
                                className="..."
                            >
                                {loading || loadingAddress ? (
                                    <>
                                        <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                                        Saving...
                                    </>
                                ) : (
                                    "Save Address & Proceed"
                                )}
                            </Button>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}