import React from "react";
import { useAuth } from "../context/AuthContext";
import PlayerHomePage from "./PlayerHomePage";
import AdminHomePage from "./AdminHomePage";
import FacilityOwnerHomePage from "./FacilityOwnerHomePage";
import PublicHomePage from "./PublicHomePage";

const RoleBasedHomePage = () => {
  const { user, isAuthenticated } = useAuth();

  // If user is not authenticated, show public home page
  if (!isAuthenticated || !user) {
    return <PublicHomePage />;
  }

  // Render based on user role
  switch (user.role) {
    case "admin":
      return <AdminHomePage />;
    case "owner":
    case "facility_owner":
    case "Facility Owner":
      return <FacilityOwnerHomePage />;
    case "player":
    case "Player":
    default:
      return <PlayerHomePage />;
  }
};

export default RoleBasedHomePage;
