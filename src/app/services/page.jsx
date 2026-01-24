'use client';

import Image from "next/image";
import { Search, ChevronRight, Locate, LocationEdit } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import HomeServiceTab from "@/components/services-page/home-services/home-service-tab";
import PopularServices from "@/components/services-page/popular-service-tab";
import PharmacyService from "@/components/services-page/pharmacy-service-tab";
import LabTestsServices from "@/components/services-page/labtest-services";

export default function ServicesPage() {
  return (
    <div className="bg-[#f4f7fb] min-h-screen">

      {/* ================= HERO ================= */}
      <div className="relative h-[40vh] w-full">
        <Image
          src="/assets/service-bg.jpg"
          alt="Services"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/45" />

        <div className="absolute bottom-6 left-10 text-white">
          <h1 className="text-[32px] font-semibold">Our Services</h1>
          <p className="text-sm mt-1 opacity-90">Home &gt; Services</p>
        </div>
      </div>

      {/* ================= MAIN WRAPPER ================= */}
      <div className="max-w-7xl mx-auto px-6 relative -mt-12 z-10">

        {/* ================= SEARCH BAR ================= */}
        <div className="bg-white rounded-2xl p-5 shadow-md">
          <div className="flex flex-col gap-4 ">
            <div className="flex items-center justify-between gap-10">
              <div className="flex items-center gap-3 border rounded-full px-5 py-3 w-full">
                <Search size={18} className="text-gray-400" />
                <input
                  className="w-full outline-none text-sm"
                  placeholder="Search Your Services Here"
                />
              </div>
              <div className="flex items-center">
                <LocationEdit />
                <span className="text-sm text-gray-500 ml-2">
                  Your Location
                </span>
              </div>
            </div>

            {/* ===== Tabs (UI SAME) ===== */}
            <Tabs defaultValue="Popular">
              <TabsList className="flex gap-3 flex-wrap bg-transparent border-none p-0">
                {["Popular", "Home Services", "Pharmacy", "Lab Tests"].map(
                  (item) => (
                    <TabsTrigger
                      key={item}
                      value={item}
                      className="data-[state=active]:bg-blue-100 data-[state=active]:text-blue-600 border border-gray-200 data-[state=active]:border-blue-200 rounded-lg px-4 py-2"
                    >
                      {item}
                    </TabsTrigger>
                  )
                )}
              </TabsList>

              {/* ===== Tab Content ===== */}
              <TabsContent value="Popular">
                <PopularServices />
              </TabsContent>

              <TabsContent value="Home Services">
                <HomeServiceTab />
              </TabsContent>

              <TabsContent value="Pharmacy">
                <PharmacyService/>
              </TabsContent>

              <TabsContent value="Lab Tests">
                <LabTestsServices/>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        <div className="h-16" />
      </div>
    </div>
  );
}
