import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api/client";

/* ================================
   API FUNCTIONS
================================ */

// Create Order
const createOrder = async (orderData) => {
  const res = await api.post("/orders", orderData);
  if (!res.data.success) {
    throw new Error(res.data.message || "Failed to create order");
  }
  return res.data.data;
};

// Fetch logged-in user's orders
const fetchMyOrders = async () => {
  const res = await api.get("/orders");
  if (!res.data.success) {
    throw new Error(res.data.message || "Failed to fetch orders");
  }
  return res.data.data;
};

// Fetch single order
const fetchOrderById = async (orderId) => {
  const res = await api.get(`/orders/${orderId}`);
  if (!res.data.success) {
    throw new Error(res.data.message || "Failed to fetch order");
  }
  return res.data.data;
};

// Cancel order
const cancelOrder = async (orderId) => {
  const res = await api.patch(`/orders/${orderId}/cancel`);
  if (!res.data.success) {
    throw new Error(res.data.message || "Failed to cancel order");
  }
  return res.data.data;
};

/* ================================
   QUERIES
================================ */

// Get my orders
export const useMyOrders = (enabled = true) => {
  return useQuery({
    queryKey: ["orders"],
    queryFn: fetchMyOrders,
    enabled,
    staleTime: 1000 * 60 * 2,
    retry: 1,
  });
};

// Get single order
export const useOrder = (orderId, enabled = true) => {
  return useQuery({
    queryKey: ["order", orderId],
    queryFn: () => fetchOrderById(orderId),
    enabled: !!orderId && enabled,
    retry: 1,
  });
};

/* ================================
   MUTATIONS
================================ */

// Create order
export const useCreateOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createOrder,
    onSuccess: (order) => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
    onError: (error) => {
      console.error("Create order failed:", error);
      alert(error.message);
    },
  });
};

// Cancel order
export const useCancelOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cancelOrder,
    onSuccess: (updatedOrder) => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({
        queryKey: ["order", updatedOrder._id],
      });
    },
    onError: (error) => {
      console.error("Cancel order failed:", error);
      alert(error.message);
    },
  });
};
