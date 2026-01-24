"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Calendar, Clock, ChevronRight } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";

const getDateLabel = (option, customDate) => {
  if (option === "today") {
    return format(new Date(), "dd MMMM, EEE");
  }
  if (option === "tomorrow") {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return format(tomorrow, "dd MMMM, EEE");
  }
  if (option === "custom" && customDate) {
    return format(customDate, "dd MMMM, EEE");
  }
  return "Select another day";
};

export default function CheckoutStep2({
  defaultAddress,
  addressesLoading,
  getAddressTypeIcon,
  getAddressTypeLabel,
  contactInfo,
  selectedDateOption,
  setSelectedDateOption,
  selectedTime,
  setSelectedTime,
  timeSlots,
  setIsAddressSheetOpen,
  setOpenContactDialog,
  selectedCustomDate,
  setSelectedCustomDate,
  commentValue,
  setCommentValue,
}) {
  const [isCustomPopoverOpen, setIsCustomPopoverOpen] = useState(false);

  const handleDateOptionChange = (value) => {
    setSelectedDateOption(value);
    if (value !== "custom") {
      setSelectedCustomDate(null); // Clear custom date if today/tomorrow selected
    }
  };

  const handleCustomDateSelect = (date) => {
    if (!date) return;
    setSelectedCustomDate(date);
    setSelectedDateOption("custom"); // Ensure radio stays on custom
    setIsCustomPopoverOpen(false);
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold">Terms of delivery</h2>

      {/* ADDRESS */}
      <Card className="border-0 shadow-lg">
        <CardContent className="p-8 space-y-8">
          <div className="space-y-3">
            <Label className="text-lg font-medium">
              Delivery Address <span className="text-red-500">*</span>
            </Label>

            <div
              className="bg-gray-50 rounded-xl p-5 cursor-pointer hover:bg-gray-100 transition"
              onClick={() => setIsAddressSheetOpen(true)}
            >
              <div className="flex items-start justify-between">
                <div className="flex gap-4">
                  <div className="text-3xl">
                    {defaultAddress
                      ? getAddressTypeIcon(defaultAddress.type)
                      : "🏠"}
                  </div>

                  <div>
                    <p className="font-semibold text-gray-900">
                      {defaultAddress
                        ? getAddressTypeLabel(defaultAddress.type)
                        : "Select Address"}
                    </p>

                    <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                      {defaultAddress
                        ? defaultAddress.fullAddress
                        : addressesLoading
                        ? "Loading addresses..."
                        : "No address selected"}
                    </p>
                  </div>
                </div>

                <ChevronRight className="w-6 h-6 text-gray-500" />
              </div>
            </div>
          </div>

          {/* CONTACT */}
          <div className="space-y-3">
            <Label className="text-lg font-medium">
              Contact Info <span className="text-red-500">*</span>
            </Label>

            <Button
              variant="outline"
              className="w-full h-16 justify-between text-left text-base"
              onClick={() => setOpenContactDialog(true)}
            >
              <span className="text-gray-500">
                {contactInfo.phone || "Add phone number & patient details"}
              </span>
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          {/* COMMENT */}
          <div className="space-y-3">
            <Label className="text-lg font-medium">Comment (Optional)</Label>
            <Textarea
              value={commentValue}
              onChange={(e) => setCommentValue(e.target.value)}
              placeholder="Any special instructions? (e.g., gate code, floor number)"
              className="min-h-32"
            />
          </div>
        </CardContent>
      </Card>

      {/* DATE */}
      <Card className="border-0 shadow-lg">
        <CardContent className="p-8">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
            <Calendar className="w-6 h-6 text-blue-600" />
            Choose a Date
          </h3>

          <RadioGroup value={selectedDateOption} onValueChange={handleDateOptionChange}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {["today", "tomorrow"].map((value) => (
                <label
                  key={value}
                  className={`flex flex-col p-6 rounded-2xl border-2 cursor-pointer text-center transition ${
                    selectedDateOption === value
                      ? "border-blue-600 bg-blue-50 shadow-md"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <RadioGroupItem value={value} className="sr-only" />
                  <p className="font-bold text-lg capitalize">{value}</p>
                  <p className="text-sm text-gray-600 mt-1">
                    {getDateLabel(value, selectedCustomDate)}
                  </p>
                </label>
              ))}

              {/* CUSTOM DATE */}
              <Popover open={isCustomPopoverOpen} onOpenChange={setIsCustomPopoverOpen}>
                <PopoverTrigger asChild>
                  <label
                    className={`flex flex-col p-6 rounded-2xl border-2 cursor-pointer text-center transition ${
                      selectedDateOption === "custom"
                        ? "border-blue-600 bg-blue-50 shadow-md"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <RadioGroupItem value="custom" className="sr-only" />
                    <p className="font-bold text-lg">Choose Date</p>
                    <p className="text-sm text-gray-600 mt-1">
                      {getDateLabel("custom", selectedCustomDate)}
                    </p>
                  </label>
                </PopoverTrigger>

                <PopoverContent className="w-auto p-0" align="center">
                  <CalendarComponent
                    mode="single"
                    selected={selectedCustomDate}
                    onSelect={handleCustomDateSelect}
                    disabled={(date) => date < new Date()}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      {/* TIME */}
      <Card className="border-0 shadow-lg">
        <CardContent className="p-8">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
            <Clock className="w-6 h-6 text-blue-600" />
            Choose a Time Slot
          </h3>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
            {timeSlots.map((time) => (
              <Button
                key={time}
                variant={selectedTime === time ? "default" : "outline"}
                className={`h-14 rounded-xl font-semibold ${
                  selectedTime === time
                    ? "bg-blue-600 hover:bg-blue-700 shadow-lg"
                    : "hover:border-blue-400"
                }`}
                onClick={() => setSelectedTime(time)}
              >
                {time}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}