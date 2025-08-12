import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const OwnerRoute = ({ children }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const isOwner =
    isAuthenticated &&
    user &&
    (user.role === "owner" || user.role === "facility_owner");

  if (!isAuthenticated) return <Navigate to="/auth" replace />;
  if (!isOwner) return <Navigate to="/" replace />;

  return children;
};

export default OwnerRoute;
