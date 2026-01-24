import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { Loader2, Clock, ChevronRight, Calendar, MapPin, User } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useRemoveFromCart, useUpdateCartItem } from "@/lib/queries/useCart";
import { Minus, Plus, Trash2, Phone as PhoneIcon } from "lucide-react";

import CheckoutStep1 from "./CheckoutStep1";
import CheckoutStep2 from "./CheckoutStep2";
import CheckoutStep3 from "./CheckoutStep3";

export default function CheckoutStepContent({
  currentStep,
  cartLoading,
  cartError,
  items,
  addressesLoading,
  defaultAddress,
  selectedDateOption,
  setSelectedDateOption,
  setOpenContactDialog,
  setIsAddressSheetOpen,
  selectedTime,
  setSelectedTime,
  contactInfo,
  timeSlots,
  commentValue,
  setCommentValue,
  setSelectedCustomDate,
  selectedCustomDate,
}) {
  const { mutate: removeFromCart, isPending: removingItem } = useRemoveFromCart();
  const { mutate: updateCartItem } = useUpdateCartItem();

  const getAddressTypeIcon = (type) => (type === "work" ? "🏢" : "🏠");
  const getAddressTypeLabel = (type) => type.charAt(0).toUpperCase() + type.slice(1);

  switch (currentStep) {
    case 1:
      return (
        <CheckoutStep1
          items={items}
          cartLoading={cartLoading}
          cartError={cartError}
          removingItem={removingItem}
          removeFromCart={removeFromCart}
          updateCartItem={updateCartItem}
        />
      );
    case 2:
      return (
        <CheckoutStep2
          defaultAddress={defaultAddress}
          addressesLoading={addressesLoading}
          getAddressTypeIcon={getAddressTypeIcon}
          getAddressTypeLabel={getAddressTypeLabel}
          contactInfo={contactInfo}
          selectedDateOption={selectedDateOption}
          setSelectedDateOption={setSelectedDateOption}
          selectedTime={selectedTime}
          setSelectedTime={setSelectedTime}
          timeSlots={timeSlots}
          setIsAddressSheetOpen={setIsAddressSheetOpen}
          setOpenContactDialog={setOpenContactDialog}
          selectedCustomDate={selectedCustomDate}
          setSelectedCustomDate={setSelectedCustomDate}
          commentValue={commentValue}
          setCommentValue={setCommentValue}
        />
      );
    case 3:
      return (
        <CheckoutStep3
          defaultAddress={defaultAddress}
          selectedDateOption={selectedDateOption}
          selectedTime={selectedTime}
          contactInfo={contactInfo}
          items={items}
        />
      );
    default:
      return null;
  }
}