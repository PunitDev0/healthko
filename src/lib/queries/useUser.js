// lib/queries/useUser.js

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api/client";

// ================================
// Fetch Current User (/me)
// ================================
const fetchUser = async () => {
  const res = await api.get("/auth/me");

  if (!res.data.success) {
    throw new Error(res.data.message || "Failed to fetch user");
  }

  return res.data.user;
};

// ================================
// Update User (Except Address)
// ================================
const updateUser = async (payload) => {
  const res = await api.put("/user/me", payload);

  if (!res.data.success) {
    throw new Error(res.data.message || "Failed to update user");
  }

  return res.data.user;
};

// ================================
// Main Hook: Get User Data
// ================================
export const useUser = (enabled = true) => {
  return useQuery({
    queryKey: ["user"],
    queryFn: fetchUser,
    enabled,
    staleTime: 1000 * 60 * 5, // 5 min
    cacheTime: 1000 * 60 * 15,
    retry: 1,
    refetchOnWindowFocus: false,
    select: (user) => ({
      id: user.id,
      fullName: user.fullName || "",
      phone: user.phone || "",
      email: user.email || "",
      sex: user.sex || "prefer_not_to_say",
      role: user.role,
      avatar: user.avatar || "",
      isPhoneVerified: user.isPhoneVerified,
      lastLoginAt: user.lastLoginAt,
    }),
  });
};

// ================================
// Mutation: Update User
// ================================
export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUser,
    onSuccess: (updatedUser) => {
      queryClient.setQueryData(["user"], updatedUser);
    },
    onError: (error) => {
      console.error("Failed to update user:", error);
      alert(error.message || "Could not update profile");
    },
  });
};
