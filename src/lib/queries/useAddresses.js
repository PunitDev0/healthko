// lib/queries/useAddresses.js

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api/client";

// Fetch all addresses
const fetchAddresses = async () => {
  const res = await api.get("/addresses");
  return res.data.addresses || res.data.data || [];
};

// Add new address
const addAddress = async (addressData) => {
  const res = await api.post("/addresses", addressData);
  return res.data.address || res.data.data;
};

// Update existing address
const updateAddress = async ({ id, addressData }) => {
  const res = await api.put(`/addresses/${id}`, addressData);
  return res.data.address || res.data.data;
};

// Delete address
const deleteAddress = async (id) => {
  const res = await api.delete(`/addresses/${id}`);
  return res.data;
};

// Set default address
const setDefaultAddress = async (addressId) => {
  const res = await api.patch(`/addresses/${addressId}/default`);
  console.log(res);
  
  if (!res.data.success) {
    throw new Error(res.data.message || "Failed to set default address");
  }
  return res.data.address; // backend returns the updated default address
};

// ================================
// Hook: Get Addresses
// ================================
export const useAddresses = (enabled = true) => {
  return useQuery({
    queryKey: ["addresses"],
    queryFn: fetchAddresses,
    enabled,
    staleTime: 1000 * 60 * 5,   // 5 minutes
    cacheTime: 1000 * 60 * 10,  // 10 minutes
    retry: false,
  });
};

// ================================
// Mutation: Add Address
// ================================
export const useAddAddress = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addAddress,
    onSuccess: (newAddress) => {
      queryClient.setQueryData(["addresses"], (old = []) => [...old, newAddress]);
    },
    onError: (error) => {
      console.error("Failed to add address:", error);
      alert(error.response?.data?.error || "Failed to save address");
    },
  });
};

// ================================
// Mutation: Update Address
// ================================
export const useUpdateAddress = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateAddress,
    onSuccess: (updatedAddress) => {
      queryClient.setQueryData(["addresses"], (old = []) =>
        old.map((addr) => (addr._id === updatedAddress._id ? updatedAddress : addr))
      );
    },
    onError: (error) => {
      console.error("Failed to update address:", error);
      alert(error.response?.data?.error || "Failed to update address");
    },
  });
};

// ================================
// Mutation: Delete Address
// ================================
export const useDeleteAddress = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteAddress,
    onSuccess: (_, addressId) => {
      queryClient.setQueryData(["addresses"], (old = []) =>
        old.filter((addr) => addr._id !== addressId)
      );
    },
    onError: (error) => {
      console.error("Failed to delete address:", error);
      alert(error.response?.data?.error || "Failed to delete address");
    },
  });
};

// ================================
// Mutation: Set Default Address
// ================================
export const useSetDefaultAddress = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: setDefaultAddress,
    // Optimistic update for instant UI feedback
    onMutate: async (addressId) => {
      await queryClient.cancelQueries(["addresses"]);

      const previousAddresses = queryClient.getQueryData(["addresses"]);

      queryClient.setQueryData(["addresses"], (old = []) =>
        old.map((addr) => ({
          ...addr,
          isDefault: addr._id === addressId,
        }))
      );

      return { previousAddresses };
    },
    onError: (error, addressId, context) => {
      // Rollback on error
      queryClient.setQueryData(["addresses"], context.previousAddresses);
      console.error("Failed to set default address:", error);
      alert(error.message || "Could not set default address");
    },
    onSettled: () => {
      // Always refetch to ensure consistency
      queryClient.invalidateQueries(["addresses"]);
    },
  });
};