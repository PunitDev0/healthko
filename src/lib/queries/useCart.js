// lib/queries/useCart.js

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api/client";

// Fetch user's cart
const fetchCart = async () => {
  const res = await api.get("/cart");
  if (!res.data.success) {
    throw new Error(res.data.message || "Failed to fetch cart");
  }
  return res.data.data; // { items: [...], totalAmount, itemCount }
};

// Add item to cart
const addToCart = async ({ serviceId, quantity = 1 }) => {
  const res = await api.post("/cart/add", { serviceId, quantity });
  if (!res.data.success) {
    throw new Error(res.data.message || "Failed to add item to cart");
  }
  return res.data.data;
};

// Update item quantity
const updateCartItem = async ({ serviceId, quantity }) => {
  const res = await api.put("/cart/update", { serviceId, quantity });
  if (!res.data.success) {
    throw new Error(res.data.message || "Failed to update cart");
  }
  return res.data.data;
};

// Remove item from cart
const removeFromCart = async (serviceId) => {
  const res = await api.delete(`/cart/remove/${serviceId}`);
  if (!res.data.success) {
    throw new Error(res.data.message || "Failed to remove item");
  }
  return res.data.data;
};

// Clear entire cart
const clearCart = async () => {
  const res = await api.delete("/cart/clear");
  if (!res.data.success) {
    throw new Error(res.data.message || "Failed to clear cart");
  }
  return res.data.data;
};

// ================================
// Main Hook: Get Cart Data
// ================================
export const useCart = (enabled = true) => {
  return useQuery({
    queryKey: ["cart"],
    queryFn: fetchCart,
    enabled, // Only fetch if user is logged in (controlled externally if needed)
    staleTime: 1000 * 60 * 2, // 2 minutes
    cacheTime: 1000 * 60 * 10, // 10 minutes
    retry: 1,
    refetchOnWindowFocus: true,
    select: (data) => ({
      items: data.items || [],
      totalAmount: data.totalAmount || 0,
      itemCount: data.itemCount || 0,
    }),
  });
};

// ================================
// Mutation: Add to Cart
// ================================
export const useAddToCart = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addToCart,
    onSuccess: (updatedCart) => {
      queryClient.setQueryData(["cart"], updatedCart);
    },
    onError: (error) => {
      console.error("Failed to add to cart:", error);
      alert(error.message || "Could not add item to cart");
    },
  });
};

// ================================
// Mutation: Update Quantity
// ================================
export const useUpdateCartItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCartItem,
    onSuccess: (updatedCart) => {
      queryClient.setQueryData(["cart"], updatedCart);
    },
    onError: (error) => {
      console.error("Failed to update cart item:", error);
      alert(error.message || "Could not update quantity");
    },
  });
};

// ================================
// Mutation: Remove Item
// ================================
export const useRemoveFromCart = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeFromCart,
    onSuccess: (updatedCart) => {
      queryClient.setQueryData(["cart"], updatedCart);
    },
    onError: (error) => {
      console.error("Failed to remove item:", error);
      alert(error.message || "Could not remove item from cart");
    },
  });
};

// ================================
// Mutation: Clear Cart
// ================================
export const useClearCart = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: clearCart,
    onSuccess: () => {
      queryClient.setQueryData(["cart"], {
        items: [],
        totalAmount: 0,
        itemCount: 0,
      });
    },
    onError: (error) => {
      console.error("Failed to clear cart:", error);
      alert(error.message || "Could not clear cart");
    },
  });
};