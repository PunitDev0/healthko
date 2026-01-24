"use client";

import { useState } from "react";
import {
  Home,
  Briefcase,
  MoreVertical,
  Plus,
  MapPin,
  LogOut,
  FileText,
  ShoppingBag,
  Shield,
  Loader2,
} from "lucide-react";
import Link from "next/link";

import AddAddressDialog from "./add-address-dialog";
import { useAddresses, useAddAddress } from "@/lib/queries/useAddresses";

export default function MyAddressesPage() {
  const [openAddAddress, setOpenAddAddress] = useState(false);

  // Fetch addresses
  const {
    data: addresses = [],
    isLoading,
    isError,
    error,
  } = useAddresses();

  // Mutation for adding address
  const addAddressMutation = useAddAddress();

  const handleSaveAddress = (addressData) => {
    addAddressMutation.mutate({
      type: addressData.type,
      fullAddress: addressData.fullAddress,
      street: addressData.flatHouse,
      city: addressData.city,
      state: addressData.state || "Delhi",
      zipCode: addressData.pincode,
      landmark: addressData.area,
      lat: addressData.lat,
      lng: addressData.lng,
      isDefault: addresses.length === 0, // First address = default
    }, {
      onSuccess: () => {
        setOpenAddAddress(false);
        // Success handled by onSuccess in mutation
      },
    });
  };

  const getIcon = (type) => {
    switch (type) {
      case "home": return Home;
      case "work": return Briefcase;
      default: return MapPin;
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50 py-28">
        <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-sm grid grid-cols-1 md:grid-cols-4 overflow-hidden">

          {/* SIDEBAR */}
          <aside className="border-r bg-white">
            <div className="p-6 border-b">
              <p className="text-sm text-gray-500">Logged in as</p>
              <p className="font-semibold text-blue-500">+91 83769 05677</p>
            </div>

            <nav className="flex flex-col">
              <SidebarItem icon={MapPin} label="My Addresses" active />
              <SidebarItem icon={ShoppingBag} label="My Orders" />
              <SidebarItem icon={FileText} label="My Prescriptions" />
              <SidebarItem icon={Shield} label="Account Privacy" />
              <SidebarItem icon={LogOut} label="Logout" danger />
            </nav>
          </aside>

          {/* CONTENT */}
          <main className="md:col-span-3 p-6">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-xl font-semibold">My Addresses</h1>

              <button
                onClick={() => setOpenAddAddress(true)}
                className="flex items-center gap-2 text-blue-500 font-medium hover:underline"
              >
                <Plus size={18} />
                Add new address
              </button>
            </div>

            {/* Loading State */}
            {isLoading && (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-green-600" />
              </div>
            )}

            {/* Error State */}
            {isError && (
              <div className="text-red-600 text-center py-8">
                Failed to load addresses: {error?.message}
              </div>
            )}

            {/* Addresses List */}
            {!isLoading && !isError && (
              <div className="space-y-4">
                {addresses.length === 0 ? (
                  <p className="text-center text-gray-500 py-12">
                    No addresses saved yet. Add your first one!
                  </p>
                ) : (
                  addresses.map((addr) => {
                    const Icon = getIcon(addr.type);
                    return (
                      <div
                        key={addr._id}
                        className="flex items-start justify-between p-4 border rounded-lg hover:shadow-sm transition"
                      >
                        <div className="flex gap-4">
                          <div className="p-2 bg-blue-50 rounded-lg text-blue-500">
                            <Icon size={20} />
                          </div>

                          <div>
                            <p className="font-medium capitalize">{addr.type}</p>
                            <p className="text-sm text-gray-600 mt-1 max-w-xl">
                              {addr.fullAddress || `${addr.street}, ${addr.city}, ${addr.zipCode}`}
                            </p>
                            {addr.isDefault && (
                              <span className="inline-block mt-2 px-3 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-full">
                                Default
                              </span>
                            )}
                          </div>
                        </div>

                        <button className="text-gray-400 hover:text-blue-500">
                          <MoreVertical size={18} />
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* ADD ADDRESS DIALOG */}
      <AddAddressDialog
        open={openAddAddress}
        onClose={() => setOpenAddAddress(false)}
        onSave={handleSaveAddress}
        loading={addAddressMutation.isPending}
      />
    </>
  );
}

function SidebarItem({ icon: Icon, label, active, danger }) {
  return (
    <Link
      href="#"
      className={`flex items-center gap-3 px-6 py-4 text-sm border-b hover:bg-blue-50 transition ${
        active
          ? "text-blue-500 font-semibold bg-blue-50"
          : danger
          ? "text-red-500"
          : "text-gray-700"
      }`}
    >
      <Icon size={18} />
      {label}
    </Link>
  );
}