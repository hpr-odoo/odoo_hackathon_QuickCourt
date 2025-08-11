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

  // Verify OTP in a dedicated step and complete signup with backend
  const verifyOTP = async (otpString) => {
    try {
      setLoading(true);

      // Retrieve temp signup data saved during Send OTP
      const temp = JSON.parse(
        localStorage.getItem("quickcourt_signup_temp") || "{}"
      );

      if (!temp.email || !temp.fullName || !temp.password || !temp.role) {
        return {
          success: false,
          error: "Missing signup details. Please restart signup.",
        };
      }

      // Map role to backend format
      const roleMapping = {
        player: "USER",
        facility_owner: "OWNER",
      };

      const signupData = {
        fullName: temp.fullName,
        email: temp.email,
        password: temp.password,
        role: roleMapping[temp.role] || "USER",
        otp: otpString,
        // avatar already a base64 dataURL string if provided
        avatar: temp.avatar || undefined,
      };

      const response = await fetch(`${API_BASE_URL}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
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
            fullName: payload.fullName || temp.fullName,
            token: token,
          };

          setUser(newUserData);
          setIsAuthenticated(true);
          setToken(token);
          localStorage.removeItem("quickcourt_signup_temp");

          toast.success("Account verified successfully!");
          return { success: true };
        } else {
          toast.error("Invalid token received");
          return { success: false, error: "Invalid token" };
        }
      } else {
        toast.error(data.message || "OTP verification failed");
        return { success: false, error: data.message };
      }
    } catch (error) {
      console.error("OTP verification error:", error);
      toast.error("OTP verification failed. Please try again.");
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const resendOTP = async (email, fullName) => {
    // Fallback to temp signup data if params not provided
    const temp = JSON.parse(
      localStorage.getItem("quickcourt_signup_temp") || "{}"
    );
    const _email = email || temp.email;
    const _fullName = fullName || temp.fullName;
    if (!_email || !_fullName) {
      toast.error("Missing email/full name to resend OTP.");
      return { success: false, error: "Missing details" };
    }
    return await sendOtp(_email, _fullName);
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
