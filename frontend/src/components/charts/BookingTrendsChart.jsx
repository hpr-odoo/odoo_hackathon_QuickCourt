import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const BookingTrendsChart = ({ data, title = "Booking Trends" }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 12 }}
            angle={-45}
            textAnchor="end"
            height={60}
          />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip
            labelFormatter={(value) => `Date: ${value}`}
            formatter={(value, name) => [
              value,
              name === "bookings" ? "Bookings" : "Earnings (₹)",
            ]}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="bookings"
            stroke="#8884d8"
            strokeWidth={2}
            dot={{ r: 4 }}
            name="Bookings"
          />
          <Line
            type="monotone"
            dataKey="earnings"
            stroke="#82ca9d"
            strokeWidth={2}
            dot={{ r: 4 }}
            name="Earnings (₹)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BookingTrendsChart;
