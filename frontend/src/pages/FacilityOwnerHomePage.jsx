import React from "react";
import { Plus, Calendar, Users, DollarSign, TrendingUp } from "lucide-react";

const FacilityOwnerHomePage = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Facility Owner Dashboard
          </h1>
          <p className="text-gray-600 mt-2">
            Manage your sports facilities and bookings
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <Calendar className="w-8 h-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">
                  Today's Bookings
                </p>
                <p className="text-2xl font-bold text-gray-900">12</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <DollarSign className="w-8 h-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">
                  Monthly Revenue
                </p>
                <p className="text-2xl font-bold text-gray-900">₹45,670</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <Users className="w-8 h-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">
                  Active Users
                </p>
                <p className="text-2xl font-bold text-gray-900">234</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <TrendingUp className="w-8 h-8 text-orange-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">
                  Occupancy Rate
                </p>
                <p className="text-2xl font-bold text-gray-900">78%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Your Venues</h2>
              <button className="flex items-center text-blue-600 hover:text-blue-800">
                <Plus className="w-4 h-4 mr-1" />
                Add Venue
              </button>
            </div>
            <div className="space-y-3">
              <div className="p-3 border rounded-lg">
                <h3 className="font-medium">SportZone Arena</h3>
                <p className="text-sm text-gray-500">
                  Badminton • 4 courts • Active
                </p>
              </div>
              <div className="p-3 border rounded-lg">
                <h3 className="font-medium">Victory Ground</h3>
                <p className="text-sm text-gray-500">
                  Football • 2 fields • Active
                </p>
              </div>
              <div className="p-3 border rounded-lg">
                <h3 className="font-medium">Ace Tennis Club</h3>
                <p className="text-sm text-gray-500">
                  Tennis • 3 courts • Maintenance
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Recent Bookings
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Court 1 - Badminton</p>
                  <p className="text-sm text-gray-500">
                    Today 6:00 PM - 7:00 PM
                  </p>
                </div>
                <span className="text-green-600 font-medium">₹500</span>
              </div>
              <div className="flex justify-between items-center p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Field A - Football</p>
                  <p className="text-sm text-gray-500">
                    Tomorrow 4:00 PM - 6:00 PM
                  </p>
                </div>
                <span className="text-green-600 font-medium">₹1,200</span>
              </div>
              <div className="flex justify-between items-center p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Court 2 - Tennis</p>
                  <p className="text-sm text-gray-500">
                    Tomorrow 8:00 AM - 9:00 AM
                  </p>
                </div>
                <span className="text-green-600 font-medium">₹800</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacilityOwnerHomePage;
