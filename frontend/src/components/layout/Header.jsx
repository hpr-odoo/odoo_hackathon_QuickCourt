import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LogOut,
  User,
  Settings,
  Home,
  Users,
  Building2,
  Calendar,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const Header = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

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

  const isPlayer =
    isAuthenticated && user && (user.role === "user" || user.role === "player");

  return (
    <header className="shadow-lg border-b sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20 relative">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                <Building2 className="h-5 w-5 md:h-6 md:w-6 text-white" />
              </div>
              <h1 className="text-xl md:text-2xl font-bold text-black">
                QUICKCOURT
              </h1>
            </div>
          </Link>

          {isAuthenticated && isPlayer ? (
            // Player-specific layout
            <>
              {/* Centered navigation (desktop) */}
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center">
                <Link
                  to="/venues"
                  className="flex items-center space-x-2 text-gray-800 hover:text-black transition-all py-2 px-3 rounded-lg hover:bg-gray-100"
                >
                  <Calendar className="h-5 w-5" />
                  <span className="text-sm font-medium">Book</span>
                </Link>
              </div>

              {/* Right side: avatar + name + dropdown */}
              <div className="flex items-center space-x-3">
                {/* Mobile quick Book icon */}
                <Link
                  to="/venues"
                  className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
                  aria-label="Book"
                >
                  <Calendar className="h-5 w-5" />
                </Link>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setMenuOpen((s) => !s)}
                    className="flex items-center gap-3 bg-gray-50 rounded-full px-2.5 py-1.5 border border-gray-200 hover:border-gray-300 transition-colors"
                    aria-haspopup="true"
                    aria-expanded={menuOpen}
                  >
                    {/* Avatar */}
                    <div className="flex-shrink-0 h-9 w-9 md:h-10 md:w-10 rounded-full overflow-hidden border border-gray-200 shadow-sm">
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

                    {/* Name */}
                    <span className="hidden sm:block text-sm font-medium text-gray-900 max-w-[160px] truncate">
                      {user.fullName}
                    </span>
                  </button>

                  {menuOpen && (
                    <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-50">
                      <Link
                        to="/profile"
                        className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        onClick={() => setMenuOpen(false)}
                      >
                        <User className="h-4 w-4" /> Profile
                      </Link>
                      <button
                        onClick={() => {
                          setMenuOpen(false);
                          handleLogout();
                        }}
                        className="w-full text-left flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                      >
                        <LogOut className="h-4 w-4" /> Logout
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            // Existing layout for other roles or unauthenticated
            <>
              {isAuthenticated ? (
                <div className="flex items-center space-x-6">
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
                          <span className="text-sm font-medium">
                            {item.label}
                          </span>
                        </Link>
                      );
                    })}
                  </nav>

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
                    to="/admin-login"
                    className="flex items-center space-x-2 text-gray-600 hover:text-purple-600 transition-all duration-200 py-2 px-4 rounded-lg hover:bg-purple-50 group"
                  >
                    <Settings className="h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
                    <span className="text-sm font-medium">Admin</span>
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
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
