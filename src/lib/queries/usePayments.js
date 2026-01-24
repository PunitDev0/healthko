import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api/client";

/* ================================
   API FUNCTIONS
================================ */

// Create payment
const createPayment = async (paymentData) => {
  const res = await api.post("/payments", paymentData);
  if (!res.data.success) {
    throw new Error(res.data.message || "Failed to create payment");
  }
  return res.data.data;
};

// Mark payment paid
const markPaymentPaid = async ({ paymentId, transactionId, gatewayResponse }) => {
  const res = await api.patch(`/payments/${paymentId}/success`, {
    transactionId,
    gatewayResponse,
  });
  if (!res.data.success) {
    throw new Error(res.data.message || "Payment update failed");
  }
  return res.data.data;
};

// Mark payment failed
const markPaymentFailed = async ({ paymentId, gatewayResponse }) => {
  const res = await api.patch(`/payments/${paymentId}/fail`, {
    gatewayResponse,
  });
  if (!res.data.success) {
    throw new Error(res.data.message || "Payment failed");
  }
  return res.data.data;
};

/* ================================
   MUTATIONS
================================ */

// Create payment
export const useCreatePayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createPayment,
    onSuccess: (payment) => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
    onError: (error) => {
      console.error("Payment creation failed:", error);
      alert(error.message);
    },
  });
};

// Payment success
export const useMarkPaymentPaid = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: markPaymentPaid,
    onSuccess: (payment) => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({
        queryKey: ["order", payment.order],
      });
    },
    onError: (error) => {
      console.error("Payment success failed:", error);
      alert(error.message);
    },
  });
};

// Payment failed
export const useMarkPaymentFailed = () => {
  return useMutation({
    mutationFn: markPaymentFailed,
    onError: (error) => {
      console.error("Payment failed:", error);
      alert(error.message);
    },
  });
};
