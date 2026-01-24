import Link from "next/link";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Plus } from "lucide-react";

export default function AddressSheet({ isOpen, onOpenChange, addresses, addressesLoading, defaultAddress, setDefaultMutation, getAddressTypeIcon, getAddressTypeLabel }) {
  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-[85vh] rounded-t-3xl">
        <div className="px-6 pt-4">
          <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-6" />
          <SheetTitle className="text-xl font-bold">Select delivery address</SheetTitle>
        </div>
        <div className="mt-6 px-6">
          <Link href="/account/address/add">
            <Button className="w-full py-6 text-lg bg-blue-600 hover:bg-blue-700 text-white mb-6">
              <Plus className="mr-2" size={20} />
              Add a new address
            </Button>
          </Link>
        </div>
        <div className="px-6 pb-20 overflow-y-auto">
          <p className="text-sm text-gray-600 mb-4">Saved addresses</p>
          {addressesLoading ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <Card key={i} className="p-4">
                  <div className="h-24 bg-gray-200 rounded animate-pulse" />
                </Card>
              ))}
            </div>
          ) : addresses.length === 0 ? (
            <p className="text-center text-gray-500 py-10">No saved addresses</p>
          ) : (
            <RadioGroup
              value={defaultAddress?._id || ""}
              onValueChange={(value) => {
                setDefaultMutation.mutate(value);
                onOpenChange(false);
              }}
            >
              {addresses.map((addr) => (
                <label
                  key={addr._id}
                  className="flex items-start gap-4 p-5 rounded-xl border border-gray-200 mb-4 cursor-pointer hover:bg-gray-50 transition"
                >
                  <RadioGroupItem value={addr._id} className="mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 font-semibold">
                      <span className="text-2xl">{getAddressTypeIcon(addr.type)}</span>
                      <span>{getAddressTypeLabel(addr.type)}</span>
                    </div>
                    <p className="text-sm text-gray-700 mt-2">{addr.fullAddress}</p>
                  </div>
                </label>
              ))}
            </RadioGroup>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}