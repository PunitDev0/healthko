import { motion } from "framer-motion";

export default function CheckoutStepper({ currentStep }) {
  return (
    <div className="bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="relative flex items-center justify-between">
          <motion.div
            className={`absolute top-1/2 left-[16.6%] right-[50%] h-0.5 -translate-y-1/2 transition-colors ${
              currentStep >= 2 ? "bg-blue-600" : "bg-gray-200"
            }`}
          />
          <motion.div
            className={`absolute top-1/2 left-[50%] right-[16.6%] h-0.5 -translate-y-1/2 transition-colors ${
              currentStep >= 3 ? "bg-blue-600" : "bg-gray-200"
            }`}
          />
          {[1, 2, 3].map((step) => (
            <div key={step} className="relative z-10 flex justify-center w-1/3">
              <motion.div
                animate={{ scale: currentStep >= step ? 1.1 : 0.95 }}
                className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold shadow-md ${
                  currentStep >= step
                    ? "bg-blue-600 text-white ring-4 ring-blue-100"
                    : "bg-gray-300 text-gray-600"
                }`}
              >
                {step}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}