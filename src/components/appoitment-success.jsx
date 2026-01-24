"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { MapPin, Calendar, User, Phone } from "lucide-react";

export default function AppointmentSuccessClient() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orderId) {
      setLoading(false);
      return;
    }

    // ✅ ALWAYS use env in production (localhost mat rakho)
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/orders/${orderId}`, {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((res) => {
        setData(res);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!orderId) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-md w-full text-center">
          <h2 className="text-lg font-semibold text-gray-900">
            Missing Order ID
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            Please open this page with a valid orderId.
          </p>
        </div>
      </div>
    );
  }

  if (!data?.order) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-md w-full text-center">
          <h2 className="text-lg font-semibold text-gray-900">
            Order not found
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            We couldn’t fetch your appointment details.
          </p>
        </div>
      </div>
    );
  }

  const { order } = data;
  const service = order.services?.[0];

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-[#F3F9FF] p-6 rounded-2xl">
        {/* HEADER */}
        <div className="text-center mb-6">
          <h1 className="text-xl font-semibold text-gray-900">
            Order created successfully!
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            We'll assign our medical expert soon, your payment is successful.
          </p>
        </div>

        {/* DOCTOR CARD */}
        <div className="flex justify-center mb-6">
          <div className="bg-white rounded-xl shadow-sm px-10 py-6 text-center relative w-80 min-h-[180px] flex items-center justify-center">
            {!order.doctor && (
              <p className="text-sm text-gray-500 text-center px-4">
                Your request has been sent to the doctor. You’ll see the reaching
                time once it’s confirmed.
              </p>
            )}

            {order.doctor && (
              <>
                <div>
                  <Image
                    src={
                      order.doctor.avatar ||
                      "https://i.pravatar.cc/100?img=12"
                    }
                    alt="Doctor"
                    width={60}
                    height={60}
                    className="rounded-full mx-auto mb-2"
                  />

                  <h3 className="font-medium text-gray-900">
                    {order.doctor.name}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">Reaching In :</p>

                  <div className="mt-2 text-lg font-semibold text-gray-900">
                    {order.doctor.eta}
                  </div>
                </div>

                {/* WAVE */}
                <div className="absolute bottom-0 left-0 w-full overflow-hidden rounded-b-xl">
                  <svg viewBox="0 0 1440 80" className="w-full h-10">
                    <path
                      fill="#E6F6FF"
                      d="M0,40 C120,60 240,20 360,30 480,40 600,70 720,60 840,50 960,20 1080,30 1200,40 1320,60 1440,50 L1440,80 L0,80 Z"
                    />
                  </svg>
                </div>
              </>
            )}
          </div>
        </div>

        {/* DETAILS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* Appointment Details */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium mb-3">Appointment Details</h4>

            <div className="flex gap-3 mb-3">
              <MapPin className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm font-medium">Patient Address</p>
                <p className="text-xs text-gray-500">{order.address}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Calendar className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm font-medium">Date and time</p>
                <p className="text-xs text-gray-500">
                  {new Date(order.appointmentDateTime).toLocaleString("en-IN", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h4 className="font-medium mb-3">Contact Information</h4>

            <div className="flex gap-3 mb-3">
              <User className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm font-medium">Contact Patient:</p>
                <p className="text-xs text-gray-500">{order.patientName}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Phone className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm font-medium">Phone number:</p>
                <p className="text-xs text-gray-500">{order.user?.phone}</p>
              </div>
            </div>
          </div>
        </div>

        {/* SERVICE */}
        {service && (
          <div className="bg-white rounded-xl p-4 shadow-sm mb-4">
            <div className="flex items-center gap-2 mb-2">
              <User className="w-5 h-5 text-blue-600" />
              <h4 className="font-medium">{order.patientName}</h4>
            </div>

            <p className="text-xs text-gray-500 mb-3">
              {order.patientGender}, Age {order.patientAge || "N/A"}
            </p>

            <div className="bg-[#EAF4FF] rounded-lg p-3 flex justify-between items-center">
              <div>
                <p className="text-sm font-medium">
                  {service.service?.name} (Limited Offer)
                </p>
                <p className="text-xs text-gray-500">
                  {service.service?.duration} minutes
                </p>
              </div>
              <p className="font-semibold">₹ {order.totalAmount}</p>
            </div>
          </div>
        )}

        {/* PRICE SUMMARY */}
        {service && (
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex justify-between text-sm mb-2">
              <span>Home Care ({service.quantity})</span>
              <span>
                ₹ {service.service?.price * service.quantity}
              </span>
            </div>

            <div className="flex justify-between text-sm text-blue-600 mb-3">
              <span>Discount</span>
              <span>
                - ₹{" "}
                {service.service?.price * service.quantity - order.totalAmount}
              </span>
            </div>

            <hr className="mb-3" />

            <div className="flex justify-between font-semibold">
              <span>Total price</span>
              <span>₹ {order.totalAmount}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
