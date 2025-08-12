import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { useAuth } from "../../context/AuthContext";
import OwnerSidebar from "./OwnerSidebar";

const Layout = () => {
  const { isAuthenticated, user } = useAuth();
  const isOwner =
    isAuthenticated &&
    user &&
    (user.role === "owner" || user.role === "facility_owner");

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {isOwner ? (
          <div className="flex">
            <OwnerSidebar />
            <div className="flex-1">
              <Outlet />
            </div>
          </div>
        ) : (
          <Outlet />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
