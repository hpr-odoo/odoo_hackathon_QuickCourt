import React, { useState, useEffect } from "react";
import { Camera, Eye, EyeOff, X } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const ProfilePage = () => {
  const { user, isAuthenticated, updateProfile, loading } = useAuth();
  const [activeTab, setActiveTab] = useState("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    oldPassword: "",
    newPassword: "",
    profilePic: null,
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.fullName || "",
        email: user.email || "",
        oldPassword: "",
        newPassword: "",
        profilePic: null,
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file size (1MB limit)
    if (file.size > 1 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        profilePic: "Profile image must be less than 1MB.",
      }));
      toast.error("Profile image must be less than 1MB.");
      e.target.value = "";
      return;
    }

    // Check file type
    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({
        ...prev,
        profilePic: "Please select a valid image file.",
      }));
      toast.error("Please select a valid image file.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result;

      // Check base64 string size (should be under ~1.4MB for 1MB image)
      if (base64String.length > 1400000) {
        setErrors((prev) => ({
          ...prev,
          profilePic:
            "Image too large after processing. Please use a smaller image.",
        }));
        toast.error("Image too large. Please use a smaller image.");
        e.target.value = "";
        return;
      }

      setAvatarPreview(base64String);
      setFormData((prev) => ({ ...prev, profilePic: file }));
      toast.success("Profile image selected!");
    };

    reader.onerror = () => {
      setErrors((prev) => ({
        ...prev,
        profilePic: "Error reading file. Please try again.",
      }));
      toast.error("Error reading file. Please try again.");
    };

    reader.readAsDataURL(file);
    reader.readAsDataURL(file);
    if (errors.profilePic) {
      setErrors((prev) => ({ ...prev, profilePic: "" }));
    }
  };

  const clearAvatar = () => {
    setAvatarPreview(null);
    setFormData((prev) => ({ ...prev, profilePic: null }));
    if (errors.profilePic) setErrors((prev) => ({ ...prev, profilePic: "" }));
    const fileInput = document.getElementById("profile-pic");
    if (fileInput) fileInput.value = "";
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = "Full name must be at least 3 characters";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (formData.newPassword) {
      if (!formData.oldPassword) {
        newErrors.oldPassword = "Old password is required to set new password";
      }
      if (formData.newPassword.length < 8) {
        newErrors.newPassword = "Password must be at least 8 characters";
      } else if (formData.newPassword.length > 20) {
        newErrors.newPassword = "Password must be no more than 20 characters";
      } else if (
        !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};:'"\\|,.<>/?])/.test(
          formData.newPassword
        )
      ) {
        newErrors.newPassword =
          "Password must include uppercase, lowercase, number, and special character";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    try {
      const updateData = {
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
      };

      if (formData.newPassword) {
        updateData.oldPassword = formData.oldPassword;
        updateData.newPassword = formData.newPassword;
      }

      if (formData.profilePic) {
        updateData.profilePic = avatarPreview;
      }

      await updateProfile(updateData);
      setIsEditing(false);
      setFormData((prev) => ({ ...prev, oldPassword: "", newPassword: "" }));
      setAvatarPreview(null);
    } catch (error) {
      console.error("Update profile failed:", error);
    }
  };

  const handleReset = () => {
    if (user) {
      setFormData({
        fullName: user.fullName || "",
        email: user.email || "",
        oldPassword: "",
        newPassword: "",
        profilePic: null,
      });
    }
    setAvatarPreview(null);
    setErrors({});
    setIsEditing(false);
  };

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Please log in to view your profile.</p>
      </div>
    );
  }

  const currentAvatar =
    avatarPreview ||
    (user.profilePic ? `data:image/jpeg;base64,${user.profilePic}` : null);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Profile Page</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6">
              {/* Profile Picture */}
              <div className="text-center mb-6">
                <div className="relative inline-block">
                  <div className="w-32 h-32 bg-gray-200 rounded-full overflow-hidden border-4 border-white shadow-lg">
                    {currentAvatar ? (
                      <img
                        src={currentAvatar}
                        alt="Profile"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = "/assets/placeholder.png";
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gray-300">
                        <Camera className="w-8 h-8 text-gray-500" />
                      </div>
                    )}
                  </div>

                  {isEditing && (
                    <>
                      {avatarPreview && (
                        <button
                          type="button"
                          onClick={clearAvatar}
                          className="absolute -top-1 -right-1 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition"
                          title="Remove image"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                      <label
                        htmlFor="profile-pic"
                        className="absolute bottom-0 right-0 bg-blue-500 text-white p-2 rounded-full cursor-pointer hover:bg-blue-600 transition"
                        title="Change profile picture"
                      >
                        <Camera className="w-4 h-4" />
                      </label>
                      <input
                        type="file"
                        id="profile-pic"
                        accept="image/*"
                        onChange={handleAvatarChange}
                        className="hidden"
                      />
                    </>
                  )}
                </div>
              </div>

              {/* User Info */}
              <div className="text-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-1">
                  {user.fullName}
                </h2>
                <p className="text-gray-600 text-sm mb-2">{user.email}</p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="w-full bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600 transition font-medium"
                  >
                    Edit Profile
                  </button>
                ) : (
                  <div className="space-y-2">
                    <button
                      onClick={handleSave}
                      disabled={loading}
                      className="w-full bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600 transition font-medium disabled:opacity-50"
                    >
                      {loading ? "Saving..." : "Save"}
                    </button>
                    <button
                      onClick={handleReset}
                      className="w-full bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition font-medium"
                    >
                      Reset
                    </button>
                  </div>
                )}

                <button
                  onClick={() => setActiveTab("bookings")}
                  className={`w-full py-2 px-4 rounded-md transition font-medium ${
                    activeTab === "bookings"
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  All Bookings
                </button>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6">
              {activeTab === "profile" || isEditing ? (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">
                    Profile Information
                  </h3>

                  <div className="space-y-6">
                    {/* Full Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                            errors.fullName
                              ? "border-red-300"
                              : "border-gray-300"
                          }`}
                          placeholder="Enter your full name"
                        />
                      ) : (
                        <div className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-md">
                          {user.fullName}
                        </div>
                      )}
                      {errors.fullName && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                      </label>
                      {isEditing ? (
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                            errors.email ? "border-red-300" : "border-gray-300"
                          }`}
                          placeholder="Enter your email"
                        />
                      ) : (
                        <div className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-md">
                          {user.email}
                        </div>
                      )}
                      {errors.email && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Password Fields (only when editing) */}
                    {isEditing && (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Old Password
                          </label>
                          <div className="relative">
                            <input
                              type={showOldPassword ? "text" : "password"}
                              name="oldPassword"
                              value={formData.oldPassword}
                              onChange={handleChange}
                              className={`w-full px-3 py-2 pr-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                errors.oldPassword
                                  ? "border-red-300"
                                  : "border-gray-300"
                              }`}
                              placeholder="Enter old password (optional)"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setShowOldPassword(!showOldPassword)
                              }
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                              {showOldPassword ? (
                                <EyeOff className="w-4 h-4" />
                              ) : (
                                <Eye className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                          {errors.oldPassword && (
                            <p className="mt-1 text-sm text-red-600">
                              {errors.oldPassword}
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            New Password
                          </label>
                          <div className="relative">
                            <input
                              type={showNewPassword ? "text" : "password"}
                              name="newPassword"
                              value={formData.newPassword}
                              onChange={handleChange}
                              className={`w-full px-3 py-2 pr-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                errors.newPassword
                                  ? "border-red-300"
                                  : "border-gray-300"
                              }`}
                              placeholder="Enter new password (optional)"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setShowNewPassword(!showNewPassword)
                              }
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                              {showNewPassword ? (
                                <EyeOff className="w-4 h-4" />
                              ) : (
                                <Eye className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                          {errors.newPassword && (
                            <p className="mt-1 text-sm text-red-600">
                              {errors.newPassword}
                            </p>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">
                    All Bookings
                  </h3>
                  <div className="text-center py-12">
                    <p className="text-gray-500">
                      Booking management coming soon...
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
