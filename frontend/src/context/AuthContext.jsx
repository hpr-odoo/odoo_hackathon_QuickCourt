import { createContext, useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";

const AuthContext = createContext();

const API_BASE_URL = "https://quickcourt-is2k.onrender.com";

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

const getToken = () => localStorage.getItem("quickcourt_token");
const setToken = (token) => localStorage.setItem("quickcourt_token", token);
const removeToken = () => localStorage.removeItem("quickcourt_token");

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

  // Function to fetch user profile including profilePic
  const fetchUserProfile = async (email) => {
    try {
      const response = await fetch(`${API_BASE_URL}/user/profile`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      if (data.success && data.data) {
        return data.data;
      }
      return null;
    } catch (error) {
      console.error("Error fetching user profile:", error);
      return null;
    }
  };
  useEffect(async () => {
    const res = await fetch(`${API_BASE_URL}/venue/getAllVenues`, {
      method: "POST",
    });
    console.log(res);
  }, []);

  useEffect(() => {
    const initializeAuth = async () => {
      const token = getToken();
      if (token) {
        try {
          const payload = decodeJWT(token);
          if (payload && payload.exp * 1000 > Date.now()) {
            // Check if user account is active
            if (payload.status !== "ACTIVE") {
              toast.error("Your account is inactive. Please contact support.");
              removeToken();
              setUser(null);
              setIsAuthenticated(false);
            } else {
              // Fetch full user profile including profilePic
              const fullProfile = await fetchUserProfile(payload.email);

              // Token is valid and not expired, and user is active
              const userData = {
                id: payload.id,
                email: payload.email,
                role: payload.role.toLowerCase(),
                status: payload.status,
                fullName: payload.fullName || payload.email.split("@")[0],
                profilePic: fullProfile?.profilePic || undefined,
              };
              setUser(userData);
              setIsAuthenticated(true);
            }
          } else {
            removeToken();
          }
        } catch (error) {
          console.error("Error processing stored token:", error);
          removeToken();
        }
      }
      setLoading(false);
    };

    initializeAuth();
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
          // Fetch full user profile including profilePic
          const fullProfile = await fetchUserProfile(payload.email);

          const userData = {
            id: payload.id,
            email: payload.email,
            role: payload.role.toLowerCase(), // Convert ROLE to lowercase for frontend
            status: payload.status,
            fullName: payload.fullName || payload.email.split("@")[0],
            profilePic: fullProfile?.profilePic || undefined,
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
          // Fetch full user profile including profilePic
          const fullProfile = await fetchUserProfile(payload.email);

          const newUserData = {
            id: payload.id,
            email: payload.email,
            role: payload.role.toLowerCase(),
            status: payload.status,
            fullName: userData.fullName,
            profilePic: fullProfile?.profilePic || undefined,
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

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result;
        // Check file size (1MB limit for base64)
        if (result.length > 1400000) {
          // ~1MB base64 string
          reject(new Error("Image too large. Please use an image under 1MB."));
        } else {
          resolve(result);
        }
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    removeToken();
    toast.success("Logged out successfully!");
  };

  const verifyOTP = async (otpString) => {
    try {
      setLoading(true);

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
          // Fetch full user profile including profilePic
          const fullProfile = await fetchUserProfile(payload.email);

          const newUserData = {
            id: payload.id,
            email: payload.email,
            role: payload.role.toLowerCase(),
            status: payload.status,
            fullName: payload.fullName || temp.fullName,
            profilePic: fullProfile?.profilePic || undefined,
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

  // Update user profile
  const updateProfile = async (updateData) => {
    if (!user) {
      toast.error("No user logged in");
      return { success: false, error: "No user logged in" };
    }

    try {
      setLoading(true);

      const requestData = { ...updateData, email: user.email };

      // Handle profile picture - optimize size
      if (updateData.profilePic) {
        try {
          if (typeof updateData.profilePic === "string") {
            // Already base64 string
            requestData.profilePic = updateData.profilePic;
          } else {
            // File object, convert to base64 with size check
            requestData.profilePic = await convertToBase64(
              updateData.profilePic
            );
          }
        } catch (error) {
          toast.error(error.message);
          return { success: false, error: error.message };
        }
      }

      const response = await fetch(`${API_BASE_URL}/user/update`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify(requestData),
      });

      const data = await response.json();

      // Check if account is inactive
      if (response.status === 403 && data.message?.includes("inactive")) {
        toast.error("Your account is inactive. Please contact support.");
        logout();
        return { success: false, error: "Account inactive" };
      }

      if (data.success && data.data) {
        // Refresh user profile to get updated data including profilePic
        const fullProfile = await fetchUserProfile(user.email);

        // Update user state with refreshed data
        const newUserData = {
          id: user.id,
          email: fullProfile?.email || user.email,
          role: user.role,
          status: fullProfile?.status || user.status,
          fullName: fullProfile?.fullName || user.fullName,
          profilePic: fullProfile?.profilePic || undefined,
        };

        setUser(newUserData);

        toast.success("Profile updated successfully!");
        return { success: true };
      } else {
        toast.error(data.message || "Failed to update profile");
        return { success: false, error: data.message };
      }
    } catch (error) {
      console.error("Update profile error:", error);

      // Handle specific error cases
      if (
        error.message.includes("431") ||
        error.message.includes("Request Header Fields Too Large")
      ) {
        toast.error("Image too large. Please use a smaller image.");
      } else {
        toast.error("Failed to update profile. Please try again.");
      }

      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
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
    updateProfile,
    fetchUserProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
