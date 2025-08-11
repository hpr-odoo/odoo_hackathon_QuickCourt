import React, { createContext, useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";

const AuthContext = createContext();

// API Base URL - matches your backend port
const API_BASE_URL = "http://localhost:8000";

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

// JWT token utilities
const getToken = () => localStorage.getItem("quickcourt_token");
const setToken = (token) => localStorage.setItem("quickcourt_token", token);
const removeToken = () => localStorage.removeItem("quickcourt_token");

// Decode JWT payload (basic decode without verification)
const decodeJWT = (token) => {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map(function (c) {
          return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
        })
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error("Error decoding JWT:", error);
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = getToken();
    if (token) {
      try {
        const payload = decodeJWT(token);
        if (payload && payload.exp * 1000 > Date.now()) {
          // Token is valid and not expired
          const userData = {
            id: payload.id,
            email: payload.email,
            role: payload.role.toLowerCase(), // Convert to frontend format (user, owner, admin)
            status: payload.status,
            fullName: payload.fullName || payload.email.split("@")[0], // Fallback name
            token: token,
          };
          setUser(userData);
          setIsAuthenticated(true);
        } else {
          // Token expired or invalid
          removeToken();
        }
      } catch (error) {
        console.error("Error processing stored token:", error);
        removeToken();
      }
    }
    setLoading(false);
  }, []);

  const sendOtp = async (email, fullName) => {
    try {
      setLoading(true);

      const response = await fetch(`${API_BASE_URL}/sendOtp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, fullName }),
      });

      const data = await response.json();

      if (data.success) {
        toast.success("OTP sent to your email!");
        return { success: true };
      } else {
        toast.error(data.message || "Failed to send OTP");
        return { success: false, error: data.message };
      }
    } catch (error) {
      console.error("Send OTP error:", error);
      toast.error("Failed to send OTP. Please try again.");
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setLoading(true);

      const response = await fetch(`${API_BASE_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success && data.data) {
        const token = data.data;
        const payload = decodeJWT(token);

        if (payload) {
          const userData = {
            id: payload.id,
            email: payload.email,
            role: payload.role.toLowerCase(), // Convert ROLE to lowercase for frontend
            status: payload.status,
            fullName: payload.fullName || payload.email.split("@")[0],
            token: token,
          };

          setUser(userData);
          setIsAuthenticated(true);
          setToken(token);

          toast.success(`Welcome back!`);
          return { success: true };
        } else {
          toast.error("Invalid token received");
          return { success: false, error: "Invalid token" };
        }
      } else {
        toast.error(data.message || "Login failed");
        return { success: false, error: data.message };
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Login failed. Please try again.");
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const signup = async (userData) => {
    try {
      setLoading(true);

      // Convert role to backend format
      const roleMapping = {
        player: "USER",
        facility_owner: "OWNER",
      };

      const signupData = {
        fullName: userData.fullName,
        email: userData.email,
        password: userData.password,
        role: roleMapping[userData.role] || "USER",
        otp: userData.otp,
        avatar: userData.avatar
          ? await convertToBase64(userData.avatar)
          : undefined,
      };

      const response = await fetch(`${API_BASE_URL}/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(signupData),
      });

      const data = await response.json();

      if (data.success && data.data) {
        const token = data.data;
        const payload = decodeJWT(token);

        if (payload) {
          const newUserData = {
            id: payload.id,
            email: payload.email,
            role: payload.role.toLowerCase(),
            status: payload.status,
            fullName: userData.fullName,
            token: token,
          };

          setUser(newUserData);
          setIsAuthenticated(true);
          setToken(token);

          toast.success("Account created successfully!");
          return { success: true };
        } else {
          toast.error("Invalid token received");
          return { success: false, error: "Invalid token" };
        }
      } else {
        toast.error(data.message || "Signup failed");
        return { success: false, error: data.message };
      }
    } catch (error) {
      console.error("Signup error:", error);
      toast.error("Signup failed. Please try again.");
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  // Helper function to convert file to base64
  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    removeToken();
    toast.success("Logged out successfully!");
  };

  // Legacy methods for OTP verification (now handled in signup)
  const verifyOTP = async () => {
    // This is now handled in the signup flow
    return { success: true };
  };

  const resendOTP = async (email, fullName) => {
    return await sendOtp(email, fullName);
  };

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    signup,
    sendOtp,
    verifyOTP,
    logout,
    resendOTP,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
