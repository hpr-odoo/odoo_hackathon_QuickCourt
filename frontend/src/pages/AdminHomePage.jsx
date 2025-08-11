import React from "react";
import { BarChart3, Users, MapPin, Settings } from "lucide-react";

const AdminHomePage = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage your QuickCourt platform</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <Users className="w-8 h-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total Users</p>
                <p className="text-2xl font-bold text-gray-900">1,234</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <MapPin className="w-8 h-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">
                  Total Venues
                </p>
                <p className="text-2xl font-bold text-gray-900">456</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <BarChart3 className="w-8 h-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Bookings</p>
                <p className="text-2xl font-bold text-gray-900">2,890</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <Settings className="w-8 h-8 text-orange-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">
                  Active Sessions
                </p>
                <p className="text-2xl font-bold text-gray-900">178</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Quick Actions
            </h2>
            <div className="space-y-3">
              <button className="w-full text-left p-3 rounded border hover:bg-gray-50">
                Manage Users
              </button>
              <button className="w-full text-left p-3 rounded border hover:bg-gray-50">
                Approve Venues
              </button>
              <button className="w-full text-left p-3 rounded border hover:bg-gray-50">
                View Reports
              </button>
              <button className="w-full text-left p-3 rounded border hover:bg-gray-50">
                System Settings
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Recent Activity
            </h2>
            <div className="space-y-3 text-sm">
              <div className="border-b pb-2">
                <p className="font-medium">New venue registered</p>
                <p className="text-gray-500">SportZone Arena - 2 hours ago</p>
              </div>
              <div className="border-b pb-2">
                <p className="font-medium">User verification pending</p>
                <p className="text-gray-500">John Doe - 4 hours ago</p>
              </div>
              <div className="border-b pb-2">
                <p className="font-medium">Payment dispute resolved</p>
                <p className="text-gray-500">Booking #1234 - 6 hours ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminHomePage;
