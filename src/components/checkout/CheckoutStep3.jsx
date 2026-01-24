import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MapPin, Calendar, User, Phone as PhoneIcon } from "lucide-react";

export default function CheckoutStep3({ defaultAddress, selectedDateOption, selectedTime, contactInfo, items }) {
  const formatDuration = (minutes) => {
    if (!minutes) return "N/A";
    if (minutes >= 60) {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return mins === 0 ? `${hours} hour${hours > 1 ? "s" : ""}` : `${hours}h ${mins}m`;
    }
    return `${minutes} mins`;
  };

  const getDateLabel = (option) => {
    if (option === "today") return "Today";
    if (option === "tomorrow") return "Tomorrow";
    return "Custom Date";
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-3 h-3 bg-blue-500 rounded-full" />
        <h2 className="text-2xl font-bold text-gray-800">Confirm your appointment details</h2>
      </div>
      <p className="text-gray-600">Please review all details before completing</p>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 bg-blue-50 border-0 rounded-2xl p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-5 h-5 text-blue-600" />
                <h3 className="font-semibold">Delivery Address</h3>
              </div>
              <p className="text-sm text-gray-600">
                {defaultAddress ? defaultAddress.fullAddress : "No address selected"}
              </p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Calendar className="w-5 h-5 text-blue-600" />
                <h3 className="font-semibold">Date & Time</h3>
              </div>
              <p className="font-medium">
                {getDateLabel(selectedDateOption)}, {selectedTime}
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-3">
                <User className="w-5 h-5 text-blue-600" />
                <h3 className="font-semibold">Patient Details</h3>
              </div>
              <p className="font-medium">
                {contactInfo.firstName} {contactInfo.lastName}
              </p>
              <p className="text-sm text-gray-600">
                {contactInfo.sex}, Born {contactInfo.birthDate}
              </p>
            </div>
          </div>
          <Separator className="my-6" />
          <div className="space-y-4">
            {items.map((item) => {
              const service = item.service;
              return (
                <div key={service._id} className="flex items-center justify-between p-4 bg-white rounded-xl">
                  <div>
                    <h4 className="font-semibold">{service.name}</h4>
                    <p className="text-sm text-gray-600">
                      {formatDuration(service.duration)} × {item.quantity}
                    </p>
                  </div>
                  <p className="text-2xl font-bold text-blue-600">
                    ₹{service.price * item.quantity}
                  </p>
                </div>
              );
            })}
          </div>
        </Card>
        <Card className="bg-green-50 border-0 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <PhoneIcon className="w-5 h-5 text-green-600" />
            <h3 className="font-semibold">Contact</h3>
          </div>
          <p className="font-medium">{contactInfo.phone}</p>
          <p className="text-sm text-gray-600 mt-1">{contactInfo.email}</p>
        </Card>
      </div>
      <Card className="bg-yellow-50 border-0 rounded-2xl p-6">
        <h3 className="font-semibold mb-4">Order Summary</h3>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span>Subtotal ({items.length} items)</span>
            <span>₹{items.reduce((sum, item) => sum + item.service.price * item.quantity, 0)}</span>
          </div>
          <div className="flex justify-between text-green-600 font-medium">
            <span>Discount</span>
            <span>-₹400</span>
          </div>
          <Separator />
          <div className="flex justify-between text-xl font-bold">
            <span>Total</span>
            <span className="text-blue-600">₹{items.reduce((sum, item) => sum + item.service.price * item.quantity, 0) - 400}</span>
          </div>
        </div>
      </Card>
      <Card className="border-0 rounded-2xl p-6 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl">
            📋
          </div>
          <div>
            <h4 className="font-semibold mb-2">Upload Prescription for Medicines</h4>
            <p className="text-sm text-gray-600">
              Share your prescription and get medicines delivered with your service.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}