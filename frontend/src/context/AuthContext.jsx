import React, { createContext, useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";

const AuthContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("quickcourt_user");
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        setUser(userData);
        setIsAuthenticated(true);
      } catch {
        localStorage.removeItem("quickcourt_user");
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      setLoading(true);

      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Demo users with different roles
      const demoUsers = {
        "demo@quickcourt.com": {
          id: "1",
          email: "demo@quickcourt.com",
          fullName: "Demo Player",
          avatar: "/assets/placeholder.png",
          role: "player",
        },
        "admin@quickcourt.com": {
          id: "2",
          email: "admin@quickcourt.com",
          fullName: "Admin User",
          avatar: "/assets/placeholder.png",
          role: "admin",
        },
        "owner@quickcourt.com": {
          id: "3",
          email: "owner@quickcourt.com",
          fullName: "Facility Owner",
          avatar: "/assets/placeholder.png",
          role: "facility_owner",
        },
      };

      const userData = demoUsers[email];

      if (userData && password === "password@123") {
        setUser(userData);
        setIsAuthenticated(true);
        localStorage.setItem("quickcourt_user", JSON.stringify(userData));
        toast.success(`Welcome ${userData.fullName}!`);
        return { success: true };
      } else {
        toast.error("Invalid email or password");
        return { success: false, error: "Invalid credentials" };
      }
    } catch (error) {
      toast.error("Login failed. Please try again.");
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const signup = async (userData) => {
    try {
      setLoading(true);

      await new Promise((resolve) => setTimeout(resolve, 1000));

      const signupData = {
        ...userData,
        id: Date.now().toString(),
        verified: false,
      };

      localStorage.setItem(
        "quickcourt_signup_temp",
        JSON.stringify(signupData)
      );
      toast.success("OTP sent to your email!");
      return { success: true, needsVerification: true };
    } catch (error) {
      toast.error("Signup failed. Please try again.");
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const verifyOTP = async (otp) => {
    try {
      setLoading(true);

      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (otp === "123456") {
        const signupData = JSON.parse(
          localStorage.getItem("quickcourt_signup_temp")
        );
        const userData = {
          ...signupData,
          // ensure avatar (data URL) persists to the logged-in user
          avatar: signupData?.avatar || "/assets/placeholder.png",
          verified: true,
        };

        setUser(userData);
        setIsAuthenticated(true);
        localStorage.setItem("quickcourt_user", JSON.stringify(userData));
        localStorage.removeItem("quickcourt_signup_temp");
        toast.success("Account verified successfully!");
        return { success: true };
      } else {
        toast.error("Invalid OTP. Please try again.");
        return { success: false, error: "Invalid OTP" };
      }
    } catch (error) {
      toast.error("OTP verification failed. Please try again.");
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("quickcourt_user");
    toast.success("Logged out successfully!");
  };

  const resendOTP = async () => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      toast.success("OTP resent to your email!");
      return { success: true };
    } catch (error) {
      toast.error("Failed to resend OTP. Please try again.");
      return { success: false, error: error.message };
    }
  };

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    signup,
    verifyOTP,
    logout,
    resendOTP,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
