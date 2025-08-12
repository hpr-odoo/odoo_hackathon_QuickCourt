import React from "react";
import { NavLink } from "react-router-dom";
import { LayoutDashboard, Building2, Layers3, Clock } from "lucide-react";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/owner/facility", label: "Facility", icon: Building2 },
  { to: "/owner/courts", label: "Courts", icon: Layers3 },
  { to: "/owner/slots", label: "Time Slots", icon: Clock },
];

const OwnerSidebar = () => {
  return (
    <aside className="hidden md:block w-60 shrink-0 border-r bg-white/80 backdrop-blur-sm">
      <div className="p-4">
        <h2 className="text-sm font-semibold text-gray-500 mb-2">Owner</h2>
        <nav className="space-y-1">
          {navItems.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-700 hover:bg-gray-50"
                }`
              }
            >
              {React.createElement(icon, { className: "h-4 w-4" })}
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default OwnerSidebar;
