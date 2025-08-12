import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import AuthPage from "./pages/AuthPage";
import RoleBasedHomePage from "./pages/RoleBasedHomePage";
import FacilityManagementPage from "./pages/owner/FacilityManagementPage";
import CourtManagementPage from "./pages/owner/CourtManagementPage";
import TimeSlotManagementPage from "./pages/owner/TimeSlotManagementPage";
import Layout from "./components/layout/Layout";
import OwnerRoute from "./components/auth/OwnerRoute";
import VenuesListPage from "./pages/VenuesListPage";
import ProfilePage from "./pages/ProfilePage";
import AdminLoginPage from "./pages/admin/AdminLoginPage";
import AdminLayout from "./pages/admin/AdminLayout";

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="App">
          <Routes>
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/admin-login" element={<AdminLoginPage />} />
            <Route path="/admin" element={<AdminLayout />} />
            <Route path="/" element={<Layout />}>
              <Route index element={<RoleBasedHomePage />} />
              <Route path="venues" element={<VenuesListPage />} />
              <Route path="profile" element={<ProfilePage />} />
              {/* Owner management pages (owner-only) */}
              <Route
                path="owner/facility"
                element={
                  <OwnerRoute>
                    <FacilityManagementPage />
                  </OwnerRoute>
                }
              />
              <Route
                path="owner/courts"
                element={
                  <OwnerRoute>
                    <CourtManagementPage />
                  </OwnerRoute>
                }
              />
              <Route
                path="owner/slots"
                element={
                  <OwnerRoute>
                    <TimeSlotManagementPage />
                  </OwnerRoute>
                }
              />
              {/* Add more protected routes here as needed */}
            </Route>
          </Routes>
          <Toaster
            position="bottom-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: "#363636",
                color: "#fff",
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: "#4ade80",
                  secondary: "#fff",
                },
              },
              error: {
                duration: 4000,
                iconTheme: {
                  primary: "#ef4444",
                  secondary: "#fff",
                },
              },
            }}
          />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
