import React, { useState, useEffect, useCallback } from "react";
import {
  Calendar,
  DollarSign,
  TrendingUp,
  Activity,
  Clock,
  MapPin,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import KPICard from "../components/KPICard";
import BookingTrendsChart from "../components/charts/BookingTrendsChart";
import PeakHoursChart from "../components/charts/PeakHoursChart";
import VenueDistributionChart from "../components/charts/VenueDistributionChart";
import toast from "react-hot-toast";

const FacilityOwnerHomePage = () => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboardData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(
        "https://quickcourt-is2k.onrender.com/owner/dashboard",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${
              localStorage.getItem("quickcourt_token") || ""
            }`,
          },
          credentials: "include",
          body: JSON.stringify({
            email: user?.email,
          }),
        }
      );

      const result = await response.json();

      if (result.success) {
        setDashboardData(result.data);
      } else {
        setError(result.message || "Failed to fetch dashboard data");
        toast.error(result.message || "Failed to fetch dashboard data");
      }
    } catch (err) {
      setError("Network error occurred");
      toast.error("Network error occurred");
      console.error("Dashboard fetch error:", err);
    } finally {
      setLoading(false);
    }
  }, [user?.email]);

  useEffect(() => {
    if (user?.email) {
      fetchDashboardData();
    }
  }, [user?.email, fetchDashboardData]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    });
  };

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h3 className="text-lg font-medium text-red-800 mb-2">
              Error Loading Dashboard
            </h3>
            <p className="text-red-600">{error}</p>
            <button
              onClick={fetchDashboardData}
              className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  const { kpis, charts, recentBookings } = dashboardData || {};

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.fullName || "Owner"}!
          </h1>
          <p className="text-gray-600 mt-2">
            Here's what's happening with your sports facilities today
          </p>
        </div>

        {/* KPI Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KPICard
            title="Today's Bookings"
            value={kpis?.todaysBookings || 0}
            icon={Calendar}
            color="blue"
            change={`${kpis?.weeklyBookings || 0} this week`}
            changeType="positive"
          />
          <KPICard
            title="Monthly Revenue"
            value={formatCurrency(kpis?.monthlyEarnings || 0)}
            icon={DollarSign}
            color="green"
            change={`${formatCurrency(kpis?.weeklyEarnings || 0)} this week`}
            changeType="positive"
          />
          <KPICard
            title="Active Courts"
            value={kpis?.activeCourts || 0}
            icon={Activity}
            color="purple"
            change={`${kpis?.activeVenues || 0} venues`}
            changeType="neutral"
          />
          <KPICard
            title="Total Bookings"
            value={kpis?.totalBookings || 0}
            icon={TrendingUp}
            color="orange"
            change={`${kpis?.monthlyBookings || 0} this month`}
            changeType="positive"
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Booking Trends Chart */}
          <div className="lg:col-span-2">
            <BookingTrendsChart
              data={
                charts?.dailyTrends?.map((item) => ({
                  ...item,
                  date: formatDate(item.date),
                })) || []
              }
              title="Daily Booking Trends (Last 30 Days)"
            />
          </div>

          {/* Peak Hours Chart */}
          <PeakHoursChart
            data={charts?.peakHours || []}
            title="Peak Booking Hours"
          />

          {/* Venue Distribution Chart */}
          <VenueDistributionChart
            data={charts?.venueDistribution || []}
            title="Venue Performance"
          />
        </div>

        {/* Weekly Trends */}
        <div className="mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              Weekly Trends
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-7 gap-4">
              {charts?.weeklyTrends?.map((week, index) => (
                <div key={index} className="text-center">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="text-sm font-medium text-gray-600">
                      {week.week}
                    </h4>
                    <p className="text-xl font-bold text-blue-600 mt-1">
                      {week.bookings}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatCurrency(week.earnings)}
                    </p>
                  </div>
                </div>
              )) || []}
            </div>
          </div>
        </div>

        {/* Recent Bookings */}
        <div className="bg-white rounded-lg shadow-md">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800">
              Recent Bookings
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Venue
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentBookings?.slice(0, 10).map((booking, index) => (
                  <tr key={booking._id || index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-8 w-8">
                          <div className="h-8 w-8 bg-blue-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-sm font-medium">
                              {booking.user?.fullName?.charAt(0) || "U"}
                            </span>
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {booking.user?.fullName || "Unknown User"}
                          </div>
                          <div className="text-sm text-gray-500">
                            {booking.user?.email || ""}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-900">
                          {booking.schedule?.[0]?.timing?.[0]?.venue?.[0]
                            ?.vname || "Unknown Venue"}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-900">
                          {booking.schedule?.[0]?.date
                            ? new Date(
                                booking.schedule[0].date
                              ).toLocaleDateString("en-IN")
                            : "Unknown Date"}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                          booking.bookingStatus === "CONFIRMED"
                            ? "bg-green-100 text-green-800"
                            : booking.bookingStatus === "PENDING"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {booking.bookingStatus || "Unknown"}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatCurrency(500)}
                    </td>
                  </tr>
                )) || []}
              </tbody>
            </table>
            {(!recentBookings || recentBookings.length === 0) && (
              <div className="text-center py-8">
                <p className="text-gray-500">No recent bookings found</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacilityOwnerHomePage;
