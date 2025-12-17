"use client";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import Image from "next/image";
import { api } from "@/lib/api";

export default function AuthModal() {
  const { showAuth, closeAuth, handleAuthSuccess } = useAuth();

  const [step, setStep] = useState("phone");

  const [phone, setPhone] = useState("+91 ");
  const [otp, setOtp] = useState("");

  const [loading, setLoading] = useState(false);

  const OTP_LENGTH = 6;

  // Normalize phone input: always begin with +91
  const normalizePhone = (value) => {
    value = value.replace(/\D/g, "");
    if (!value.startsWith("91")) value = "91" + value;
    return "+".concat(value.substring(0, 13));
  };

  const isValidPhone = () => phone.replace(/\D/g, "").length === 12;

  const handleSendOtp = async () => {
    if (!isValidPhone()) return alert("Please enter a valid phone number");
    try {
      setLoading(true);
      await api.post("/auth/send-otp", { phone });
      setStep("otp");
    } catch (err) {
      alert(err.response?.data?.error || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (otp.length !== OTP_LENGTH) return alert("Please enter full 6-digit OTP");

    setLoading(true);
    try {
      // Verify OTP (backend handles login/signup automatically)
      const verifyRes = await api.post("/auth/verify-otp", { phone, otp });
      if (verifyRes.data.success) {
        await handleAuthSuccess(); // Refetches user, updates context, and closes modal
        return;
      }
    } catch (err) {
      const errorMsg = err.response?.data?.error || "Invalid OTP";
      alert(errorMsg);
    } finally {
      setLoading(false);
    }

    // Fallback error
    alert("Authentication failed");
  };

  const resetForm = () => {
    setStep("phone");
    setOtp("");
    setPhone("+91 ");
  };

  // Resend OTP handler (simple reset for now; can enhance with actual resend API call)
  const handleResendOtp = () => {
    setOtp("");
    handleSendOtp(); // Re-triggers send OTP
  };

  return (
    <AnimatePresence>
      {showAuth && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-md flex justify-center items-center z-[999]"
        >
          <motion.div
            initial={{ scale: 0.85 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.85 }}
            transition={{ type: "spring", stiffness: 120 }}
            className="bg-white w-full max-w-md p-8 rounded-3xl shadow-xl relative max-h-[90vh] overflow-y-auto"
          >
            {/* Close Button */}
            <button
              onClick={closeAuth}
              className="absolute top-4 right-4 bg-gray-300/50 p-2 rounded-full hover:bg-gray-400"
            >
              <X size={18} />
            </button>

            {/* Logo */}
            <div className="flex justify-center mb-6">
              <Image
                src="/assets/logo/Healthko-logo.svg"
                width={150}
                height={45}
                alt="HealthKO"
              />
            </div>

            {/* Content based on step */}
            {step === "phone" ? (
              <>
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Log in or Sign up</h2>
                  <p className="text-gray-600 mt-1">Enter your mobile number to continue</p>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(normalizePhone(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter mobile number"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  onClick={handleSendOtp}
                  disabled={loading || !isValidPhone()}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {loading ? "Sending..." : "Continue"}
                </motion.button>

                <button
                  onClick={resetForm}
                  className="w-full mt-3 text-gray-500 text-sm underline"
                >
                  Change number
                </button>
              </>
            ) : (
              <>
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Enter OTP</h2>
                  <p className="text-gray-600">
                    We sent a 6-digit code to <strong>{phone}</strong>
                  </p>
                </div>

                <div className="mb-6">
                  <input
                    type="text"
                    maxLength={OTP_LENGTH}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-center text-lg tracking-widest focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter 6-digit code"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  onClick={handleVerifyOtp}
                  disabled={loading}
                  className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {loading ? "Verifying..." : "Continue"}
                </motion.button>

                <button
                  onClick={() => setStep("phone")}
                  className="w-full mt-3 text-gray-500 text-sm underline"
                >
                  Wrong number? Change
                </button>

                <button
                  onClick={handleResendOtp}
                  disabled={loading}
                  className="w-full mt-1 text-blue-600 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Resending..." : "Resend OTP"}
                </button>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}