// src/context/AuthContext.js (or wherever your AuthContext is defined)
// Assuming you have a basic AuthContext, extend it like this for production-ready user management

"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { api } from "@/lib/api"; // Your API client (ensure it includes credentials: 'include' for cookies)

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState(null);
  const [userLoading, setUserLoading] = useState(true);
  const [userError, setUserError] = useState(null);

  const closeAuth = () => setShowAuth(false);
  const openAuth = () => setShowAuth(true);

  // Function to fetch current user from /me endpoint
  const fetchUser = async () => {
    console.log(!userLoading);
    
    if (!user) {
      setUserLoading(true);
      setUserError(null);
      try {
        console.log('hello');
        
        const response = await api.get("/auth/me");
        console.log(response);
        
        if (response.data.success) {
          setUser(response.data.user);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error("Failed to fetch user:", error);
        setUserError(error.response?.data?.error || "Failed to load user profile");
        setUser(null);
      } finally {
        setUserLoading(false);
      }
    }
  };

  // Auto-fetch user on mount (for SSR/CSR consistency in Next.js)
  useEffect(() => {
    fetchUser();
    console.log('hello');
    
  }, []);

  // Listen for auth changes (e.g., after login/signup)
  const handleAuthSuccess = async () => {
    await fetchUser();
    closeAuth();
  };

  const value = {
    showAuth,
    openAuth,
    closeAuth,
    user,
    userLoading,
    userError,
    refetchUser: fetchUser,
    handleAuthSuccess, // Pass this to AuthModal for use after verifyOtp
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};