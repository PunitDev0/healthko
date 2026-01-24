"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";

import CheckoutStepper from "./CheckoutStepper";
import CheckoutStepContent from "./CheckoutStepContent";
import CheckoutSummarySidebar from "./CheckoutSummarySidebar";
import AddressSheet from "./AddressSheet";
import ContactDialog from "./ContactDialog";
import { useCart, useRemoveFromCart, useUpdateCartItem } from "@/lib/queries/useCart";
import { useAddresses, useSetDefaultAddress } from "@/lib/queries/useAddresses";
import { useAuth } from "@/context/AuthContext";
import { useContactInfo } from "./useContactInfo";
import api from "@/lib/api/client";

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDateOption, setSelectedDateOption] = useState("today");
  const [selectedTime, setSelectedTime] = useState("10:30");
  const [openContactDialog, setOpenContactDialog] = useState(false); // Fixed: Added missing state
  const [isAddressSheetOpen, setIsAddressSheetOpen] = useState(false);
  const [selectedCustomDate, setSelectedCustomDate] = useState(null);
  const [commentValue, setCommentValue] = useState("");

  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const { contactInfo, setContactInfo, handleContactConfirm } = useContactInfo(); // Fixed: Full hook

  // Cart
  const {
    data: cartData,
    isLoading: cartLoading,
    isError: cartError,
  } = useCart();
  const { mutate: removeFromCart, isPending: removingItem } = useRemoveFromCart();
  const { mutate: updateCartItem } = useUpdateCartItem();
  const { items = [], totalAmount = 0, itemCount = 0 } = cartData || {};
  const subtotal = totalAmount;
  const discount = 400;
  const total = subtotal - discount;

  // Addresses
  const { data: addresses = [], isLoading: addressesLoading } = useAddresses();
  const setDefaultMutation = useSetDefaultAddress();
  const defaultAddress = addresses.find((addr) => addr.isDefault);

  // Time slots (constant)
  const timeSlots = [
    "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
    "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
    "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
    "18:00", "18:30", "19:00", "19:30", "20:00", "20:30",
  ];

  // Fixed: Define utilities here (shared) and pass down
  const getAddressTypeIcon = (type) => (type === "work" ? "🏢" : "🏠");
  const getAddressTypeLabel = (type) => type.charAt(0).toUpperCase() + type.slice(1);

  const goToNextStep = () => {
    if (currentStep < 3) setCurrentStep((prev) => prev + 1);
  };

  const goToPreviousStep = () => {
    if (currentStep > 1) setCurrentStep((prev) => prev - 1);
  };

  const handleBackClick = () => {
    if (currentStep === 1) {
      window.location.href = "/services";
    } else {
      goToPreviousStep();
    }
  };

  const getStepContent = () => (
    <CheckoutStepContent
      currentStep={currentStep}
      cartLoading={cartLoading}
      cartError={cartError}
      items={items}
      addressesLoading={addressesLoading}
      defaultAddress={defaultAddress}
      selectedDateOption={selectedDateOption}
      setSelectedDateOption={setSelectedDateOption}
      selectedTime={selectedTime}
      setSelectedTime={setSelectedTime}
      contactInfo={contactInfo}
      timeSlots={timeSlots}
      openContactDialog={openContactDialog}
      setOpenContactDialog={setOpenContactDialog}
      isAddressSheetOpen={isAddressSheetOpen}
      setIsAddressSheetOpen={setIsAddressSheetOpen}
      removingItem={removingItem}
      removeFromCart={removeFromCart}
      updateCartItem={updateCartItem}
      getAddressTypeIcon={getAddressTypeIcon}
      getAddressTypeLabel={getAddressTypeLabel}
      selectedCustomDate={selectedCustomDate}
      setSelectedCustomDate={setSelectedCustomDate}
      commentValue={commentValue}
      setCommentValue={setCommentValue}
    />
  );

  const handleConfirmAndPay = async () => {
    console.log('click payout');

    // if (loading) return;
    // setLoading(true);

    try {
      // Validate required fields
      if (!defaultAddress) {
        alert("Please select a delivery address");
        setLoading(false);
        return;
      }

      if (!contactInfo.phone || !contactInfo.firstName) {
        alert("Please fill in patient contact details");
        setLoading(false);
        return;
      }

      if (!selectedDateOption || (selectedDateOption === "custom" && !selectedCustomDate)) {
        alert("Please select an appointment date");
        setLoading(false);
        return;
      }

      if (!selectedTime) {
        alert("Please select a time slot");
        setLoading(false);
        return;
      }

      // Prepare order data
      const orderData = {
        patientName: `${contactInfo.firstName.trim()} ${contactInfo.lastName.trim()}`,
        patientAge: contactInfo.birthDate
          ? new Date().getFullYear() - new Date(contactInfo.birthDate).getFullYear()
          : undefined,
        patientGender: contactInfo.sex,
        address: defaultAddress.fullAddress,
        location: {
          lat: defaultAddress.location?.coordinates[1] || 0,
          lng: defaultAddress.location?.coordinates[0] || 0,
        },
        services: items.map((item) => ({
          service: item.service._id,
          quantity: item.quantity,
        })),
        totalAmount: total, // Final amount after discount
        appointmentDateTime: combineDateAndTime(), // Helper below
        notes: commentValue?.trim() || "", // From your <Textarea> value
      };

      // Step 1: Create order on backend
      const response = await api.post("/orders/create", orderData);

      if (!response.data.success) {
        throw new Error(response.data.message || "Failed to create order");
      }

      const { razorpayOrder, order } = response.data;

      // Step 2: Open Razorpay Checkout (script already loaded in layout)
      const options = {
        key: razorpayOrder.key, // Razorpay key from backend
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        order_id: razorpayOrder.id,
        name: "Your Clinic / Service Name",
        description: "Home Healthcare Appointment",
        image: "/logo.png", // Optional: your logo
        handler: async function (response) {
          try {
            // Step 3: Verify payment on backend
            await api.post("/orders/verify-payment", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              orderId: order._id,
            });

            alert("Payment Successful! Your appointment is confirmed 🎉");
            // Redirect to success/thank you page
            window.location.href = `/appointment-success?orderId=${order._id}`;
          } catch (err) {
            console.error("Payment verification failed:", err);
            alert("Payment verification failed. Please contact support.");
          }
        },
        prefill: {
          name: orderData.patientName,
          email: contactInfo.email || "",
          contact: contactInfo.phone.replace(/^\+91/, ""), // Remove +91 if present
        },
        theme: {
          color: "#2563eb", // Your primary blue
        },
        modal: {
          ondismiss: () => {
            setLoading(false);
            alert("Payment was cancelled");
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

      // Handle payment failure
      rzp.on("payment.failed", function (response) {
        alert(`Payment failed: ${response.error.description}`);
        setLoading(false);
      });
    } catch (error) {
      console.error("Order creation error:", error);
      alert(
        error.response?.data?.message ||
        error.message ||
        "Something went wrong. Please try again."
      );
      setLoading(false);
    }
  };

  // Helper: Combine selected date + time into ISO string
  const combineDateAndTime = () => {
    let baseDate;

    if (selectedDateOption === "today") {
      baseDate = new Date();
    } else if (selectedDateOption === "tomorrow") {
      baseDate = new Date();
      baseDate.setDate(baseDate.getDate() + 1);
    } else if (selectedDateOption === "custom" && selectedCustomDate) {
      baseDate = new Date(selectedCustomDate);
    } else {
      throw new Error("Invalid date selection");
    }

    const [hours, minutes] = selectedTime.split(":");
    baseDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);

    return baseDate.toISOString();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-28">
      <CheckoutStepper currentStep={currentStep} />

      <div className="max-w-5xl mx-auto px-6 py-10">
        <Button
          variant="ghost"
          onClick={handleBackClick}
          className="mb-10 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          {currentStep === 1 ? "Back to Services" : "Back"}
        </Button>

        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">{getStepContent()}</div>
          <CheckoutSummarySidebar
            currentStep={currentStep}
            subtotal={subtotal}
            discount={discount}
            total={total}
            itemCount={itemCount}
            loading={loading}
            handleConfirmAndPay={handleConfirmAndPay}
            onNext={goToNextStep}
          />
        </div>
      </div>

      <AddressSheet
        isOpen={isAddressSheetOpen}
        onOpenChange={setIsAddressSheetOpen}
        addresses={addresses}
        addressesLoading={addressesLoading}
        defaultAddress={defaultAddress}
        setDefaultMutation={setDefaultMutation}
        getAddressTypeIcon={getAddressTypeIcon} // Fixed: Passed
        getAddressTypeLabel={getAddressTypeLabel} // Fixed: Passed
      />
      <ContactDialog
        contactInfo={contactInfo}
        setContactInfo={setContactInfo}
        handleContactConfirm={handleContactConfirm}
        open={openContactDialog}
        setOpen={setOpenContactDialog}
      /> {/* Fixed: Passed open/setOpen */}
    </div>
  );
}