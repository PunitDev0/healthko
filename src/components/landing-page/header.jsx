"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import {
  ShoppingCart,
  Upload,
  Menu,
  X,
  User,
  FileText,
  Package,
  MapPin,
  LogOut,
  Trash2,
  Plus,
  Minus,
  Truck,
  Tag,
  ChevronRight,
  Wallet,
  Clock,
  Home,
} from "lucide-react";

import { useAuth } from "@/context/AuthContext";

import {
  useCart,
  useAddToCart,
  useUpdateCartItem,
  useRemoveFromCart,
} from "@/lib/queries/useCart";

import {
  useAddresses,
  useSetDefaultAddress,
} from "@/lib/queries/useAddresses";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function Header() {
  const linksRef = useRef([]);
  const headerRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAddressSheetOpen, setIsAddressSheetOpen] = useState(false);

  const { openAuth, user, logout } = useAuth();
  const isAuthenticated = !!user;

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Contact us", href: "/contact" },
  ];

  useEffect(() => {
    gsap.fromTo(
      linksRef.current,
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" }
    );
  }, []);

  useEffect(() => {
    let lastScroll = 0;
    const handleScroll = () => {
      const current = window.scrollY;
      gsap.to(headerRef.current, {
        y: current > lastScroll ? -100 : 0,
        duration: 0.4,
        ease: "power3.out",
      });
      lastScroll = current;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Cart data
  const {
    data: cartData = { items: [], totalAmount: 0, itemCount: 0 },
    isLoading: cartLoading,
  } = useCart(isAuthenticated);

  const { items = [], totalAmount = 0, itemCount = 0 } = cartData;

  // Address data
  const { data: addresses = [], isLoading: addressesLoading } = useAddresses(isAuthenticated);
  const setDefaultMutation = useSetDefaultAddress();

  // Find current default address
  const defaultAddress = addresses.find((addr) => addr.isDefault);

  const addToCartMutation = useAddToCart();
  const updateCartMutation = useUpdateCartItem();
  const removeFromCartMutation = useRemoveFromCart();

  const handleIncrement = (serviceId) => {
    const item = items.find((i) => i.service._id.toString() === serviceId);
    if (item) {
      updateCartMutation.mutate({ serviceId, quantity: item.quantity + 1 });
    }
  };

  const handleDecrement = (serviceId) => {
    const item = items.find((i) => i.service._id.toString() === serviceId);
    if (item && item.quantity > 1) {
      updateCartMutation.mutate({ serviceId, quantity: item.quantity - 1 });
    }
  };

  const handleRemove = (serviceId) => {
    removeFromCartMutation.mutate(serviceId);
  };

  const formatDuration = (minutes) => {
    if (!minutes) return "";
    if (minutes >= 60) {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return mins === 0
        ? `${hours} hour${hours > 1 ? "s" : ""}`
        : `${hours}h ${mins}m`;
    }
    return `${minutes} mins`;
  };

  const getAddressTypeIcon = (type) => {
    return type === "work" ? "🏢" : "🏠";
  };

  const getAddressTypeLabel = (type) => {
    return type.charAt(0).toUpperCase() + type.slice(1);
  };

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Image
              src="/assets/logo/Healthko-logo.svg"
              width={160}
              height={50}
              alt="HealthKO"
              className="h-10 w-auto"
            />
          </motion.div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10 font-medium text-gray-700">
          {navLinks.map((item, i) => (
            <Link key={item.label} href={item.href}>
              <motion.span
                ref={(el) => (linksRef.current[i] = el)}
                whileHover={{ y: -3 }}
                className="hover:text-[#127BD0] transition-colors"
              >
                {item.label}
              </motion.span>
            </Link>
          ))}

          <Link href="/upload-prescription">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-[#127BD0] font-medium hover:bg-blue-100"
            >
              <Upload size={18} />
              Upload Prescription
            </motion.div>
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-4">
          {!isAuthenticated ? (
            <Button
              onClick={openAuth}
              className="rounded-full px-8 py-2.5 font-semibold bg-[#127BD0] hover:bg-[#0e62a8] text-white"
            >
              Login / Sign Up
            </Button>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="rounded-full px-6 py-2.5 flex items-center gap-2">
                  <User size={18} />
                  Account
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-64 mr-4">
                <DropdownMenuLabel className="text-[#127BD0]">My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <Link href="/account/prescriptions"><DropdownMenuItem className="gap-3"><FileText size={18} /> My Prescriptions</DropdownMenuItem></Link>
                <Link href="/account/profile"><DropdownMenuItem className="gap-3"><User size={18} /> Profile</DropdownMenuItem></Link>
                <Link href="/account/orders"><DropdownMenuItem className="gap-3"><Package size={18} /> Orders</DropdownMenuItem></Link>
                <Link href="/account/address"><DropdownMenuItem className="gap-3"><MapPin size={18} /> Saved Addresses</DropdownMenuItem></Link>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="gap-3 text-red-600">
                  <LogOut size={18} /> Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {/* Main Cart Sheet */}
          <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
            <SheetTrigger asChild>
              <Button
                disabled={!isAuthenticated}
                className={`relative rounded-full px-6 py-2.5 flex items-center gap-3 shadow-md ${
                  isAuthenticated
                    ? "bg-[#127BD0] hover:bg-[#0e62a8] text-white"
                    : "bg-gray-200 text-gray-500 cursor-not-allowed"
                }`}
              >
                <ShoppingCart size={20} />
                Cart
                {itemCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 bg-white text-[#127BD0] font-bold border border-[#127BD0]">
                    {itemCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>

            <SheetContent className="w-full sm:max-w-lg flex flex-col">
              <SheetHeader className="border-b pb-4">
                <SheetTitle className="text-2xl font-bold text-[#127BD0]">My Cart</SheetTitle>
                <SheetDescription>
                  {itemCount} item{itemCount !== 1 ? "s" : ""} • Free delivery above ₹499
                </SheetDescription>
              </SheetHeader>

              <div className="flex-1 overflow-y-auto py-6 space-y-4">
                {cartLoading ? (
                  [...Array(3)].map((_, i) => (
                    <Card key={i} className="p-4">
                      <div className="flex gap-4">
                        <Skeleton className="w-24 h-24 rounded-xl" />
                        <div className="flex-1 space-y-3">
                          <Skeleton className="h-5 w-full" />
                          <Skeleton className="h-5 w-32" />
                          <Skeleton className="h-10 w-32 rounded-full" />
                        </div>
                      </div>
                    </Card>
                  ))
                ) : items.length === 0 ? (
                  <Card className="p-12 text-center">
                    <ShoppingCart size={60} className="mx-auto text-gray-300 mb-4" />
                    <p className="text-lg text-gray-500">Your cart is empty</p>
                    <p className="text-sm text-gray-400 mt-2">Add services to continue</p>
                  </Card>
                ) : (
                  items.map((item) => {
                    const service = item.service;
                    const totalDuration = service.duration * item.quantity;

                    return (
                      <Card key={service._id} className="p-5 hover:shadow-md transition">
                        <div className="flex gap-4">
                          <div className="relative bg-gray-100 rounded-xl w-24 h-24 flex-shrink-0 overflow-hidden">
                            {service.image ? (
                              <Image src={service.image} alt={service.name} fill className="object-cover" />
                            ) : (
                              <div className="flex items-center justify-center h-full text-gray-400 text-xs">No Image</div>
                            )}
                          </div>

                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 line-clamp-2">{service.name}</h4>
                            <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                              <Clock className="h-4 w-4" />
                              <span>{formatDuration(service.duration)} per session</span>
                            </div>
                            {item.quantity > 1 && (
                              <div className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-green-700 bg-green-50 px-3 py-1 rounded-full">
                                <Clock className="h-4 w-4" />
                                Total: {formatDuration(totalDuration)}
                              </div>
                            )}
                            <div className="mt-4 flex items-baseline gap-2">
                              <span className="text-2xl font-bold text-[#127BD0]">₹{service.price}</span>
                              <span className="text-sm text-gray-500">/ session</span>
                            </div>

                            <div className="flex items-center justify-between mt-5">
                              <div className="flex items-center bg-gray-100 rounded-full">
                                <Button size="icon" variant="ghost" className="h-9 w-9" onClick={() => handleDecrement(service._id)}>
                                  <Minus size={16} />
                                </Button>
                                <span className="px-5 font-bold text-lg">{item.quantity}</span>
                                <Button size="icon" variant="ghost" className="h-9 w-9" onClick={() => handleIncrement(service._id)}>
                                  <Plus size={16} />
                                </Button>
                              </div>
                              <Button size="icon" variant="ghost" className="text-red-600 hover:bg-red-50" onClick={() => handleRemove(service._id)}>
                                <Trash2 size={18} />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </Card>
                    );
                  })
                )}

                {items.length > 0 && (
                  <Card className="p-4 bg-blue-50 border-blue-200 cursor-pointer hover:bg-blue-100">
                    <div className="flex items-center gap-3">
                      <Tag className="text-[#127BD0]" size={20} />
                      <div>
                        <p className="font-medium text-[#127BD0]">Apply Coupon</p>
                        <p className="text-sm text-gray-600">Save more on your booking</p>
                      </div>
                      <ChevronRight className="ml-auto text-[#127BD0]" size={20} />
                    </div>
                  </Card>
                )}
              </div>

              {/* Delivery Address Section - Blinkit Style */}
              {items.length > 0 && (
                <div className="border-t pt-4">
                  <div className="px-4">
                    <div className="bg-gray-50 rounded-xl p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex gap-3">
                          <div className="text-2xl">{defaultAddress ? getAddressTypeIcon(defaultAddress.type) : "🏠"}</div>
                          <div>
                            <p className="font-semibold text-gray-900">
                              {defaultAddress ? getAddressTypeLabel(defaultAddress.type) : "Home"}
                            </p>
                            <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                              {defaultAddress
                                ? defaultAddress.fullAddress
                                : addressesLoading
                                ? "Loading address..."
                                : "No address selected"}
                            </p>
                          </div>
                        </div>

                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-[#127BD0] font-medium"
                          onClick={() => setIsAddressSheetOpen(true)}
                        >
                          Change
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3 px-4">
                    <div className="flex justify-between text-xl font-bold">
                      <span>Total Amount</span>
                      <span className="text-[#127BD0]">₹{totalAmount}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Truck size={18} />
                      <span>Free delivery on this order</span>
                    </div>
                  </div>

                  <SheetFooter className="mt-6">
                    <Link href="/checkout" className="w-full">
                      <Button
                        size="lg"
                        className="w-full text-lg font-semibold bg-[#127BD0] hover:bg-[#0e62a8] py-7"
                        onClick={() => setIsCartOpen(false)}
                      >
                        <Wallet className="mr-2" size={20} />
                        Proceed to Payment
                        <ChevronRight className="ml-2" size={20} />
                      </Button>
                    </Link>
                  </SheetFooter>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>

        {/* Address Selection Sheet (Blinkit Style) */}
        <Sheet open={isAddressSheetOpen} onOpenChange={setIsAddressSheetOpen}>
          <SheetContent side="bottom" className="h-[80vh] rounded-t-3xl">
            <div className="px-6 pt-4">
              <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-6" />
              <SheetTitle className="text-xl font-bold">Select delivery address</SheetTitle>
            </div>

            <div className="mt-6 px-6">
              <Button className="w-full py-6 text-lg bg-blue-600 hover:bg-blue-700 text-white mb-6">
                <Plus className="mr-2" size={20} />
                Add a new address
              </Button>
            </div>

            <div className="px-6 pb-20">
              <p className="text-sm text-gray-600 mb-4">Your saved addresses</p>

              {addressesLoading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <Card key={i} className="p-4">
                      <Skeleton className="h-20 w-full" />
                    </Card>
                  ))}
                </div>
              ) : addresses.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No saved addresses</p>
              ) : (
                <RadioGroup
                  value={defaultAddress?._id || ""}
                  onValueChange={(value) => {
                    setDefaultMutation.mutate(value);
                    setIsAddressSheetOpen(false);
                  }}
                >
                  {addresses.map((addr) => (
                    <label
                      key={addr._id}
                      className="flex items-start gap-4 p-4 rounded-xl border border-gray-200 mb-3 cursor-pointer hover:bg-gray-50 transition"
                    >
                      <RadioGroupItem value={addr._id} className="mt-1" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 font-semibold">
                          <span className="text-xl">{getAddressTypeIcon(addr.type)}</span>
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

        {/* Mobile Menu */}
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Content */}
      {isMenuOpen && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="md:hidden bg-white border-t shadow-lg">
          <div className="px-6 py-6 space-y-5">
            {navLinks.map((item) => (
              <Link key={item.label} href={item.href} className="block text-lg font-medium text-gray-700" onClick={() => setIsMenuOpen(false)}>
                {item.label}
              </Link>
            ))}

            <Link href="/upload-prescription" className="flex items-center gap-3 text-lg font-medium text-[#127BD0]" onClick={() => setIsMenuOpen(false)}>
              <Upload size={20} /> Upload Prescription
            </Link>

            {!isAuthenticated ? (
              <Button onClick={() => { openAuth(); setIsMenuOpen(false); }} className="w-full py-6 text-lg bg-[#127BD0]">
                Login / Sign Up
              </Button>
            ) : (
              <>
                <Separator />
                <div className="space-y-4">
                  <Link href="/account/profile" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3">
                    <User size={18} /> Profile
                  </Link>
                  <Link href="/account/orders" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3">
                    <Package size={18} /> Orders
                  </Link>
                  <button onClick={() => { logout(); setIsMenuOpen(false); }} className="flex items-center gap-3 text-red-600">
                    <LogOut size={18} /> Logout
                  </button>
                </div>
              </>
            )}

            <Button
              className="w-full py-6 text-lg bg-[#127BD0]"
              disabled={!isAuthenticated}
              onClick={() => {
                if (isAuthenticated) {
                  setIsCartOpen(true);
                  setIsMenuOpen(false);
                }
              }}
            >
              <ShoppingCart className="mr-3" size={20} />
              View Cart ({itemCount})
            </Button>
          </div>
        </motion.div>
      )}
    </header>
  );
}