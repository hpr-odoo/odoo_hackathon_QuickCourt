import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AdminSidebar from "../../components/AdminSidebar";
import AdminHomePage from "./AdminHomePage";
import FacilityApprovalPage from "./FacilityApprovalPage";

const AdminLayout = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const navigate = useNavigate();

  useEffect(() => {
    // Check if admin is logged in
    const adminToken = localStorage.getItem("quickcourt_admin_token");
    if (!adminToken) {
      navigate("/admin-login");
    }
  }, [navigate]);

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <AdminHomePage />;
      case "facilities":
        return <FacilityApprovalPage />;
      case "users":
        return (
          <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                User Management
              </h1>
              <p className="text-gray-600">
                User management features coming soon...
              </p>
            </div>
          </div>
        );
      case "settings":
        return (
          <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Settings
              </h1>
              <p className="text-gray-600">Settings panel coming soon...</p>
            </div>
          </div>
        );
      default:
        return <AdminHomePage />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1">{renderContent()}</div>
    </div>
  );
};

export default AdminLayout;
