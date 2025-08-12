import React, { useEffect, useState } from "react";
import {
  BarChart3,
  Users,
  Building,
  Calendar,
  TrendingUp,
  Activity,
} from "lucide-react";
import {
  initializeAdminDummyData,
  getAdminUsers,
  getAdminFacilityOwners,
  getAdminBookings,
  getAdminBookingTrends,
  getAdminUserRegistrationTrends,
  getAdminFacilityApprovalTrends,
  getAdminMostActiveSports,
} from "../../utils/adminDummyData";

const AdminHomePage = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalFacilityOwners: 0,
    totalBookings: 0,
    totalActiveCourts: 0,
    totalEarnings: 0,
  });

  const [chartData, setChartData] = useState({
    bookingTrends: [],
    userRegistrationTrends: [],
    facilityApprovalTrends: [],
    mostActiveSports: [],
  });

  useEffect(() => {
    // Initialize admin dummy data
    initializeAdminDummyData();

    // Load stats
    const users = getAdminUsers();
    const facilityOwners = getAdminFacilityOwners();
    const bookings = getAdminBookings();

    const totalEarnings = bookings.reduce(
      (sum, booking) => sum + booking.amount,
      0
    );
    const activeCourts = 24; // Dummy count

    setStats({
      totalUsers: users.length,
      totalFacilityOwners: facilityOwners.filter(
        (owner) => owner.status === "approved"
      ).length,
      totalBookings: bookings.length,
      totalActiveCourts: activeCourts,
      totalEarnings: totalEarnings,
    });

    // Load chart data
    setChartData({
      bookingTrends: getAdminBookingTrends(),
      userRegistrationTrends: getAdminUserRegistrationTrends(),
      facilityApprovalTrends: getAdminFacilityApprovalTrends(),
      mostActiveSports: getAdminMostActiveSports(),
    });
  }, []);

  const StatCard = ({ title, value, icon, color }) => {
    const IconComponent = icon;
    return (
      <div
        className="bg-white rounded-lg shadow-md p-6 border-l-4"
        style={{ borderLeftColor: color }}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
          </div>
          <IconComponent className="h-8 w-8" style={{ color }} />
        </div>
      </div>
    );
  };

  const SimpleChart = ({ data, title, xKey, yKey, color = "#3B82F6" }) => (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="h-64 flex items-end justify-between space-x-2">
        {data.map((item, index) => {
          const maxValue = Math.max(...data.map((d) => d[yKey]));
          const height = (item[yKey] / maxValue) * 200;
          return (
            <div key={index} className="flex flex-col items-center">
              <div
                className="w-8 rounded-t transition-all duration-300 hover:opacity-80"
                style={{
                  height: `${height}px`,
                  backgroundColor: color,
                  minHeight: "4px",
                }}
                title={`${item[xKey]}: ${item[yKey]}`}
              />
              <span className="text-xs text-gray-600 mt-2">{item[xKey]}</span>
            </div>
          );
        })}
      </div>
    </div>
  );

  const SportsChart = () => (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Most Active Sports
      </h3>
      <div className="space-y-4">
        {chartData.mostActiveSports.map((sport, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: `hsl(${index * 60}, 70%, 50%)` }}
              />
              <span className="text-sm font-medium">{sport.sport}</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-32 bg-gray-200 rounded-full h-2">
                <div
                  className="h-2 rounded-full transition-all duration-300"
                  style={{
                    width: `${sport.percentage}%`,
                    backgroundColor: `hsl(${index * 60}, 70%, 50%)`,
                  }}
                />
              </div>
              <span className="text-sm text-gray-600 w-16 text-right">
                {sport.bookings} ({sport.percentage}%)
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Welcome to QuickCourt Administration Panel
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <StatCard
            title="Total Users"
            value={stats.totalUsers}
            icon={Users}
            color="#3B82F6"
          />
          <StatCard
            title="Facility Owners"
            value={stats.totalFacilityOwners}
            icon={Building}
            color="#10B981"
          />
          <StatCard
            title="Total Bookings"
            value={stats.totalBookings}
            icon={Calendar}
            color="#F59E0B"
          />
          <StatCard
            title="Active Courts"
            value={stats.totalActiveCourts}
            icon={Activity}
            color="#EF4444"
          />
          <StatCard
            title="Total Earnings"
            value={`₹${stats.totalEarnings.toLocaleString()}`}
            icon={TrendingUp}
            color="#8B5CF6"
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <SimpleChart
            data={chartData.bookingTrends}
            title="Booking Activity Over Time"
            xKey="month"
            yKey="bookings"
            color="#3B82F6"
          />
          <SimpleChart
            data={chartData.userRegistrationTrends}
            title="User Registration Trends"
            xKey="month"
            yKey="users"
            color="#10B981"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Facility Approval Trend
            </h3>
            <div className="h-64 flex items-end justify-between space-x-2">
              {chartData.facilityApprovalTrends.map((item, index) => {
                const maxValue = Math.max(
                  ...chartData.facilityApprovalTrends.map(
                    (d) => d.approved + d.rejected
                  )
                );
                const approvedHeight = (item.approved / maxValue) * 180;
                const rejectedHeight = (item.rejected / maxValue) * 180;
                return (
                  <div key={index} className="flex flex-col items-center">
                    <div className="flex flex-col items-center space-y-1">
                      <div
                        className="w-6 bg-green-500 rounded-t"
                        style={{
                          height: `${approvedHeight}px`,
                          minHeight: "4px",
                        }}
                        title={`${item.month}: ${item.approved} approved`}
                      />
                      <div
                        className="w-6 bg-red-500 rounded-b"
                        style={{
                          height: `${rejectedHeight}px`,
                          minHeight: "4px",
                        }}
                        title={`${item.month}: ${item.rejected} rejected`}
                      />
                    </div>
                    <span className="text-xs text-gray-600 mt-2">
                      {item.month}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="flex justify-center space-x-4 mt-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded" />
                <span className="text-xs text-gray-600">Approved</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded" />
                <span className="text-xs text-gray-600">Rejected</span>
              </div>
            </div>
          </div>

          <SportsChart />
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Earnings Simulation
          </h3>
          <div className="h-64 flex items-end justify-between space-x-2">
            {chartData.bookingTrends.map((item, index) => {
              const maxEarnings = Math.max(
                ...chartData.bookingTrends.map((d) => d.earnings)
              );
              const height = (item.earnings / maxEarnings) * 200;
              return (
                <div key={index} className="flex flex-col items-center">
                  <div
                    className="w-8 bg-purple-500 rounded-t transition-all duration-300 hover:opacity-80"
                    style={{ height: `${height}px`, minHeight: "4px" }}
                    title={`${item.month}: ₹${item.earnings.toLocaleString()}`}
                  />
                  <span className="text-xs text-gray-600 mt-2">
                    {item.month}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminHomePage;
