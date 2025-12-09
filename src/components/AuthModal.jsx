"use client";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useState, useEffect } from "react";
import Image from "next/image";
import { api } from "@/lib/api";

export default function AuthModal() {
  const { showAuth, closeAuth } = useAuth();

  const [formType, setFormType] = useState("login");
  const [step, setStep] = useState("phone");

  const [phone, setPhone] = useState("+91 ");
  const [loginOtp, setLoginOtp] = useState("");
  const [fullName, setFullName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [address, setAddress] = useState("");
  const [coords, setCoords] = useState({ lat: null, lng: null });
  const [signupOtp, setSignupOtp] = useState("");
  const [signupOtpSent, setSignupOtpSent] = useState(false);

  const [loading, setLoading] = useState(false);
  const [loadingLocation, setLoadingLocation] = useState(false);

  const OTP_LENGTH = 6;

  // Normalize phone input: always begin with +91
  const normalizePhone = (value) => {
    value = value.replace(/\D/g, "");
    if (!value.startsWith("91")) value = "91" + value;
    return "+".concat(value.substring(0, 13));
  };

  const isValidPhone = () => phone.replace(/\D/g, "").length === 12;

  // Auto detect location on signup tab
  useEffect(() => {
    if (formType === "signup") detectLocation();
  }, [formType]);

  const detectLocation = () => {
    setLoadingLocation(true);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        setCoords({ lat: latitude, lng: longitude });

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`,
            { headers: { "User-Agent": "HealthKO" } }
          );

          const data = await res.json();
          const addr = data?.display_name || "Address detected";
          setAddress(addr);
        } catch {
          setAddress("Unable to detect address");
        }
        setLoadingLocation(false);
      },
      () => {
        setLoadingLocation(false);
        setAddress("Location denied");
      }
    );
  };

  // LOGIN HANDLERS
  const handleLoginSendOtp = async () => {
    if (!isValidPhone()) return alert("Enter a valid number");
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

  const handleLoginVerifyOtp = async () => {
    if (loginOtp.length !== OTP_LENGTH)
      return alert("Enter 6-digit OTP");

    try {
      setLoading(true);
      const res = await api.post("/auth/verify-otp", { phone, otp: loginOtp });
      if (res.data.success) closeAuth();
    } catch {
      alert("Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  // SIGNUP HANDLERS
  const handleSignupSendOtp = async () => {
    if (!fullName || !isValidPhone() || !address)
      return alert("Fill all fields");

    try {
      setLoading(true);
      await api.post("/auth/send-otp", { phone });
      setSignupOtpSent(true);
    } finally {
      setLoading(false);
    }
  };

  const handleSignupVerifyAndCreate = async () => {
    if (signupOtp.length !== OTP_LENGTH) return alert("Enter full OTP");

    try {
      setLoading(true);

      // Verify OTP then Create user
      const signupRes = await api.post("/auth/signup", {
        fullName,
        phone,
        email: signupEmail,
        address,
        latitude: coords.lat,
        longitude: coords.lng,
      });

      if (signupRes.data?.success) {
        alert("Signup successful!");
        closeAuth();
      }
    } catch (err) {
      alert(err.response?.data?.error || "Signup failed");
    } finally {
      setLoading(false);
    }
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
            className="bg-white w-full max-w-md p-8 rounded-3xl shadow-xl relative"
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

            {/* Tabs */}
            <div className="flex justify-center gap-8 mb-6 font-semibold">
              {["login", "signup"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setFormType(tab);
                    setStep("phone");
                    setSignupOtpSent(false);
                    setLoginOtp("");
                  }}
                  className={`pb-1 transition-all ${
                    formType === tab
                      ? "border-b-2 border-blue-600 text-blue-700"
                      : "text-gray-500"
                  }`}
                >
                  {tab.toUpperCase()}
                </button>
              ))}
            </div>

            {/* LOGIN UI */}
            {formType === "login" && (
              <>
                {step === "phone" && (
                  <>
                    <label>Phone</label>
                    <input
                      className="border rounded-md p-3 w-full mt-1"
                      value={phone}
                      onChange={(e) => setPhone(normalizePhone(e.target.value))}
                    />

                    <motion.button
                      onClick={handleLoginSendOtp}
                      disabled={loading || !isValidPhone()}
                      className="w-full mt-5 bg-blue-600 text-white py-3 rounded-lg font-semibold disabled:opacity-40"
                    >
                      {loading ? "Sending..." : "Send OTP"}
                    </motion.button>
                  </>
                )}

                {step === "otp" && (
                  <>
                    <label>Enter OTP</label>
                    <input
                      maxLength={OTP_LENGTH}
                      className="border text-center tracking-widest rounded-md p-3 text-lg mt-1 w-full"
                      value={loginOtp}
                      onChange={(e) => setLoginOtp(e.target.value.replace(/\D/g, ""))}
                    />

                    <motion.button
                      onClick={handleLoginVerifyOtp}
                      className="w-full bg-green-600 text-white py-3 rounded-lg mt-5 font-semibold"
                    >
                      Verify OTP
                    </motion.button>
                  </>
                )}
              </>
            )}

            {/* SIGNUP UI */}
            {formType === "signup" && (
              <div className="space-y-3">
                <input
                  className="border p-3 rounded-md w-full"
                  placeholder="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />

                <input
                  className="border p-3 rounded-md w-full"
                  value={phone}
                  onChange={(e) => setPhone(normalizePhone(e.target.value))}
                />

                <input
                  type="email"
                  className="border p-3 rounded-md w-full"
                  placeholder="Email (optional)"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                />

                <textarea
                  rows={3}
                  className="border p-3 rounded-md w-full"
                  placeholder="Address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />

                {/* OTP Field */}
                {signupOtpSent && (
                  <input
                    maxLength={OTP_LENGTH}
                    className="border p-3 rounded-md w-full text-center text-lg tracking-widest"
                    placeholder="Enter OTP"
                    value={signupOtp}
                    onChange={(e) =>
                      setSignupOtp(e.target.value.replace(/\D/g, ""))
                    }
                  />
                )}

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  disabled={loading}
                  onClick={
                    signupOtpSent
                      ? handleSignupVerifyAndCreate
                      : handleSignupSendOtp
                  }
                  className="bg-gradient-to-r from-blue-600 to-blue-800 text-white w-full py-3 rounded-lg font-semibold mt-3"
                >
                  {loading
                    ? "Please wait..."
                    : signupOtpSent
                    ? "Verify OTP & Create Account"
                    : "Send OTP"}
                </motion.button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
