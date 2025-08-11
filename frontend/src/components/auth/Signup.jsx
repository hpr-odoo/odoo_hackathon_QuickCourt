import React, { useState } from "react";
import { Eye, EyeOff, Camera, X } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";

const Signup = ({ onSwitchToLogin, onSignupSuccess }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "player", // Changed to match backend expected values
    avatar: null,
    otp: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [otpSent, setOtpSent] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);

  const { signup, sendOtp, loading } = useAuth();
  const inputBase =
    "w-full h-10 md:h-11 px-3 border rounded-lg bg-white text-gray-900 placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-gray-500";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Clear previous avatar and preview first
    setAvatarPreview(null);
    setFormData((prev) => ({ ...prev, avatar: null }));

    // Check file size (1MB limit)
    if (file.size > 1 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        avatar: "Profile image must be less than 1MB.",
      }));
      toast.error("Profile image must be less than 1MB.");
      // Clear the file input
      e.target.value = "";
      return;
    }

    // File is valid, process it
    const reader = new FileReader();
    reader.onloadend = () => {
      setAvatarPreview(reader.result);
      toast.success("Profile image uploaded successfully!");
    };
    reader.onerror = () => {
      toast.error("Failed to upload image. Please try again.");
      setAvatarPreview(null);
      setFormData((prev) => ({ ...prev, avatar: null }));
    };

    reader.readAsDataURL(file);
    setFormData((prev) => ({ ...prev, avatar: file }));

    // Clear any previous avatar errors
    if (errors.avatar) setErrors((prev) => ({ ...prev, avatar: "" }));
  };

  const clearAvatar = () => {
    setAvatarPreview(null);
    setFormData((prev) => ({ ...prev, avatar: null }));
    if (errors.avatar) setErrors((prev) => ({ ...prev, avatar: "" }));
    toast.success("Profile image removed.");

    const fileInput = document.getElementById("avatar");
    if (fileInput) fileInput.value = "";
    const mobileFileInput = document.getElementById("mobile-avatar");
    if (mobileFileInput) mobileFileInput.value = "";
  };

  const validateForm = () => {
    const newErrors = {};

    // Validate full name (backend requires min 3 characters)
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = "Full name must be at least 3 characters";
    }

    // Validate email
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    // Validate password (matching backend regex pattern)
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    } else if (formData.password.length > 20) {
      newErrors.password = "Password must be no more than 20 characters";
    } else if (
      !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};:'"\\|,.<>/?])/.test(
        formData.password
      )
    ) {
      newErrors.password =
        "Password must include uppercase, lowercase, number, and special character";
    }

    // Validate confirm password
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    // Validate OTP if required
    if (otpSent && (!formData.otp || formData.otp.length !== 6)) {
      newErrors.otp = "Please enter the 6-digit OTP";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSendOtp = async () => {
    // Validate required fields for OTP
    const requiredFields = ["fullName", "email", "password", "confirmPassword"];
    const newErrors = {};

    requiredFields.forEach((field) => {
      if (
        field === "fullName" &&
        (!formData.fullName.trim() || formData.fullName.trim().length < 3)
      ) {
        newErrors.fullName = "Full name must be at least 3 characters";
      } else if (
        field === "email" &&
        (!formData.email || !/\S+@\S+\.\S+/.test(formData.email))
      ) {
        newErrors.email = "Valid email is required";
      } else if (
        field === "password" &&
        (!formData.password ||
          formData.password.length < 8 ||
          formData.password.length > 20 ||
          !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};:'"\\|,.<>/?])/.test(
            formData.password
          ))
      ) {
        newErrors.password =
          "Password must be 8-20 chars with uppercase, lowercase, number, and special character";
      } else if (
        field === "confirmPassword" &&
        formData.password !== formData.confirmPassword
      ) {
        newErrors.confirmPassword = "Passwords do not match";
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setOtpLoading(true);
    try {
      const result = await sendOtp(
        formData.email.trim(),
        formData.fullName.trim()
      );
      if (result.success) {
        setOtpSent(true);
        setErrors({});
      }
    } catch (error) {
      console.error("OTP sending failed:", error);
    } finally {
      setOtpLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!otpSent) {
      await handleSendOtp();
      return;
    }

    if (!validateForm()) return;

    try {
      const result = await signup({
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        password: formData.password,
        role: formData.role,
        avatar: formData.avatar,
        otp: formData.otp,
      });

      if (result.success && onSignupSuccess) {
        onSignupSuccess();
      }
    } catch (err) {
      setErrors((prev) => ({
        ...prev,
        general: err?.message || "Failed to create account. Please try again.",
      }));
    }
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-5 md:p-6">
        <div className="mb-3 md:mb-4">
          <div className="flex items-start justify-between gap-3">
            <div className="text-center w-full md:text-left">
              <h1 className="text-2xl font-bold text-gray-900">QUICKCOURT</h1>
              <h2 className="mt-0.5 text-lg font-semibold text-gray-900">
                Create account
              </h2>
              <p className="text-xs md:text-sm text-gray-500 mt-1">
                Join and start booking in minutes.
              </p>
            </div>
            <div className="hidden md:block ml-2 shrink-0">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden border border-gray-300">
                  {avatarPreview ? (
                    <img
                      src={avatarPreview}
                      alt="Avatar preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Camera className="w-4 h-4 text-gray-400" />
                  )}
                </div>
                {avatarPreview ? (
                  <>
                    <button
                      type="button"
                      onClick={clearAvatar}
                      className="absolute -top-1 -right-1 bg-red-500 text-white p-0.5 rounded-full cursor-pointer hover:bg-red-600 transition"
                      title="Remove image"
                    >
                      <X className="w-3 h-3" />
                    </button>
                    <label
                      htmlFor="avatar"
                      className="absolute -bottom-1 -left-1 bg-gray-900 text-white p-0.5 rounded-full cursor-pointer hover:bg-gray-800 transition"
                      title="Change image"
                    >
                      <Camera className="w-3 h-3" />
                    </label>
                  </>
                ) : (
                  <label
                    htmlFor="avatar"
                    className="absolute -bottom-1 -right-1 bg-gray-900 text-white p-0.5 rounded-full cursor-pointer hover:bg-gray-800 transition"
                    title="Upload image"
                  >
                    <Camera className="w-3 h-3" />
                  </label>
                )}
                <input
                  type="file"
                  id="avatar"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                />
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {errors.general && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-3 py-2 rounded-md text-sm">
              {errors.general}
            </div>
          )}

          {/* Mobile avatar uploader */}
          <div className="md:hidden">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Profile picture
            </label>
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden border border-gray-300">
                  {avatarPreview ? (
                    <img
                      src={avatarPreview}
                      alt="Avatar preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Camera className="w-5 h-5 text-gray-400" />
                  )}
                </div>
                {avatarPreview ? (
                  <>
                    <button
                      type="button"
                      onClick={clearAvatar}
                      className="absolute -top-1 -right-1 bg-red-500 text-white p-0.5 rounded-full cursor-pointer hover:bg-red-600 transition"
                      title="Remove image"
                    >
                      <X className="w-3 h-3" />
                    </button>
                    <label
                      htmlFor="mobile-avatar"
                      className="absolute -bottom-1 -left-1 bg-gray-900 text-white p-0.5 rounded-full cursor-pointer hover:bg-gray-800 transition"
                      title="Change image"
                    >
                      <Camera className="w-3 h-3" />
                    </label>
                  </>
                ) : (
                  <label
                    htmlFor="mobile-avatar"
                    className="absolute -bottom-1 -right-1 bg-gray-900 text-white p-0.5 rounded-full cursor-pointer hover:bg-gray-800 transition"
                    title="Upload image"
                  >
                    <Camera className="w-3 h-3" />
                  </label>
                )}
                <input
                  type="file"
                  id="mobile-avatar"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500">PNG or JPG, max 1MB</p>
                {avatarPreview && (
                  <button
                    type="button"
                    onClick={clearAvatar}
                    className="text-xs text-red-600 hover:text-red-700 mt-1"
                  >
                    Remove image
                  </button>
                )}
              </div>
            </div>
            {errors.avatar && (
              <p className="mt-1 text-sm text-red-600">{errors.avatar}</p>
            )}
          </div>

          {/* Grid fields for compact layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Role */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Sign up as
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className={`${inputBase} bg-white`}
              >
                <option value="player">Player</option>
                <option value="facility_owner">Facility Owner</option>
              </select>
            </div>

            {/* Full name */}
            <div>
              <label
                htmlFor="fullName"
                className="block text-sm font-medium text-gray-700 mb-1.5"
              >
                Full name
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className={`${inputBase} ${
                  errors.fullName ? "border-red-300" : "border-gray-300"
                }`}
                placeholder="John Doe"
              />
              {errors.fullName && (
                <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>
              )}
            </div>

            {/* Email (full width) */}
            <div className="md:col-span-2">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1.5"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`${inputBase} ${
                  errors.email ? "border-red-300" : "border-gray-300"
                }`}
                placeholder="you@example.com"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`${inputBase} pr-10 ${
                    errors.password ? "border-red-300" : "border-gray-300"
                  }`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-red-600">{errors.password}</p>
              )}
            </div>

            {/* Confirm password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-gray-700 mb-1.5"
              >
                Confirm password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`${inputBase} pr-10 ${
                    errors.confirmPassword
                      ? "border-red-300"
                      : "border-gray-300"
                  }`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            {/* OTP Input - Only show after OTP is sent */}
            {otpSent && (
              <div className="col-span-2">
                <label
                  htmlFor="otp"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Enter OTP
                </label>
                <input
                  type="text"
                  id="otp"
                  name="otp"
                  value={formData.otp}
                  onChange={handleChange}
                  maxLength={6}
                  className={`${inputBase} ${
                    errors.otp ? "border-red-300" : "border-gray-300"
                  }`}
                  placeholder="123456"
                />
                {errors.otp && (
                  <p className="mt-1 text-sm text-red-600">{errors.otp}</p>
                )}
                <p className="mt-1 text-xs text-gray-500">
                  We've sent a 6-digit code to your email address.
                </p>
              </div>
            )}
          </div>

          <div className="pt-1.5">
            <button
              type="submit"
              disabled={loading || otpLoading}
              className="w-full h-11 rounded-lg bg-gray-900 hover:bg-gray-800 text-white font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-1 disabled:opacity-60 disabled:cursor-not-allowed transition"
            >
              {loading
                ? "Creating Account..."
                : otpLoading
                ? "Sending OTP..."
                : otpSent
                ? "Create Account"
                : "Send OTP"}
            </button>
          </div>

          <div className="text-center pt-2.5">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <button
                type="button"
                onClick={onSwitchToLogin}
                className="text-gray-900 hover:underline font-medium"
              >
                Log in
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
