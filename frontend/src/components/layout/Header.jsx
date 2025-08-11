import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogOut, User, Settings, Home, Users, Building2 } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const Header = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  console.log(user);
  const handleLogout = () => {
    logout();
    navigate("/auth");
  };

  const getRoleBasedNavigation = () => {
    if (!isAuthenticated || !user) return null;

    const baseNavItems = [{ icon: Home, label: "Home", path: "/" }];

    switch (user.role) {
      case "player":
        return [
          ...baseNavItems,
          { icon: Users, label: "Find Players", path: "/players" },
          { icon: Building2, label: "Venues", path: "/venues" },
        ];
      case "admin":
        return [
          ...baseNavItems,
          { icon: Building2, label: "All Venues", path: "/venues" },
          { icon: Users, label: "Users", path: "/admin/users" },
          { icon: Building2, label: "Manage Venues", path: "/admin/venues" },
          { icon: Settings, label: "Settings", path: "/admin/settings" },
        ];
      case "facility_owner":
        return [
          ...baseNavItems,
          { icon: Building2, label: "All Venues", path: "/venues" },
          { icon: Building2, label: "My Venues", path: "/owner/venues" },
          { icon: Users, label: "Bookings", path: "/owner/bookings" },
          { icon: Settings, label: "Manage", path: "/owner/manage" },
        ];
      default:
        return baseNavItems;
    }
  };

  const navigationItems = getRoleBasedNavigation();

  return (
    <header className="shadow-lg border-b sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                <Building2 className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-black bg-clip-text">
                QuickCourt
              </h1>
            </div>
          </Link>

          {/* Navigation */}
          {isAuthenticated ? (
            <div className="flex items-center space-x-6">
              {/* Role-based Navigation */}
              <nav className="hidden md:flex items-center space-x-8">
                {navigationItems?.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-all duration-200 py-2 px-3 rounded-lg hover:bg-blue-50 group"
                    >
                      <IconComponent className="h-5 w-5 group-hover:scale-110 transition-transform duration-200" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              {/* User Menu */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-3 bg-gray-50 rounded-full px-4 py-2 border border-gray-200 hover:border-gray-300 transition-colors duration-200">
                  <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full overflow-hidden flex items-center justify-center shadow-lg">
                    <img
                      src={
                        user?.profilePic
                          ? `data:image/jpeg;base64,${user.profilePic}`
                          : "/assets/placeholder.png"
                      }
                      alt="Avatar"
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.target.src = "/assets/placeholder.png";
                      }}
                    />
                  </div>
                  <div className="hidden sm:block">
                    <p className="text-sm font-semibold text-gray-900">
                      {user.fullName}
                    </p>
                    <p className="text-xs text-gray-500 capitalize">
                      {user.role.replace("_", " ")}
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-all duration-200 py-2 px-4 rounded-lg hover:bg-red-50 group"
                >
                  <LogOut className="h-5 w-5 group-hover:scale-110 transition-transform duration-200" />
                  <span className="hidden sm:inline text-sm font-medium">
                    Logout
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center space-x-6">
              <Link
                to="/venues"
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-all duration-200 py-2 px-4 rounded-lg hover:bg-blue-50 group"
              >
                <Building2 className="h-5 w-5 group-hover:scale-110 transition-transform duration-200" />
                <span className="text-sm font-semibold">Book Venues</span>
              </Link>
              <div className="h-6 w-px bg-gray-300"></div>
              <Link
                to="/auth"
                className="bg-black text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:shadow-lg transition-all duration-200 hover:scale-105"
              >
                Login / Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
