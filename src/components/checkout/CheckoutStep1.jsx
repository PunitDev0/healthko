import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, Trash2, Plus, Minus, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function CheckoutStep1({ items, cartLoading, cartError, removingItem, removeFromCart, updateCartItem }) {
  const formatDuration = (minutes) => {
    if (!minutes) return "N/A";
    if (minutes >= 60) {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return mins === 0 ? `${hours} hour${hours > 1 ? "s" : ""}` : `${hours}h ${mins}m`;
    }
    return `${minutes} mins`;
  };

  const handleIncrement = (serviceId) => {
    const item = items.find((i) => i.service._id === serviceId);
    if (item) updateCartItem({ serviceId, quantity: item.quantity + 1 });
  };

  const handleDecrement = (serviceId) => {
    const item = items.find((i) => i.service._id === serviceId);
    if (item && item.quantity > 1) {
      updateCartItem({ serviceId, quantity: item.quantity - 1 });
    }
  };

  if (cartLoading) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Review your selected services</h2>
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-10 w-10 animate-spin text-blue-600" />
        </div>
      </div>
    );
  }

  if (cartError || items.length === 0) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Review your selected services</h2>
        <div className="text-center py-20 text-gray-500">
          {items.length === 0 ? "Your cart is empty." : "Error loading cart."}{" "}
          <Link href="/services" className="underline text-blue-600">
            Browse services
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Review your selected services</h2>
      <div className="space-y-6">
        {items.map((item) => {
          const service = item.service;
          const totalDuration = service.duration * item.quantity;
          return (
            <Card key={service._id} className="border-0 shadow-lg overflow-hidden">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900">{service.name}</h3>
                    <div className="flex items-center gap-2 mt-2 text-gray-600">
                      <Clock className="w-5 h-5" />
                      <span>{formatDuration(service.duration)} per session</span>
                    </div>
                    {item.quantity > 1 && (
                      <div className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-green-700 bg-green-50 px-3 py-1 rounded-full">
                        <Clock className="h-4 w-4" />
                        Total: {formatDuration(totalDuration)}
                      </div>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFromCart(service._id)}
                    disabled={removingItem}
                    className="text-red-500 hover:bg-red-50"
                  >
                    {removingItem ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <Trash2 className="w-5 h-5" />
                    )}
                  </Button>
                </div>
                <div className="flex items-end justify-between">
                  <div className="text-4xl font-bold text-blue-600">₹{service.price}</div>
                  <div className="text-right">
                    {service.originalPrice && (
                      <p className="text-lg text-gray-500 line-through">
                        ₹{service.originalPrice}
                      </p>
                    )}
                    {service.discount && (
                      <Badge className="mt-2 bg-orange-100 text-orange-700">
                        Limited Offer
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-start">
                  <div className="flex items-center bg-gray-100 rounded-full">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-10 w-10"
                      onClick={() => handleDecrement(service._id)}
                    >
                      <Minus size={16} />
                    </Button>
                    <span className="px-6 font-bold text-lg">{item.quantity}</span>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-10 w-10"
                      onClick={() => handleIncrement(service._id)}
                    >
                      <Plus size={16} />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
        <Button variant="link" className="text-blue-600 font-medium px-0">
          + Add more services
        </Button>
      </div>
    </div>
  );
}