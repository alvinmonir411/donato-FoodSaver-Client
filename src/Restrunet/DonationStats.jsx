import React, { useContext, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "./../Hooks/useAxiosSecure";
import { AuthContext } from "./../Auth/AuthProvider";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import LoadingSpiner from "../Shared/LoadingSpiner";

// Define chart colors for pie and bar charts
const COLORS = [
  "#4f46e5",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#6366f1",
  "#f43f5e",
  "#0ea5e9",
];

const DonationStats = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useContext(AuthContext);

  const [chartType, setChartType] = useState("pie");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Fetch data using React Query
  const {
    data: response = {}, // Default to empty object if no data is returned
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["donation-stats", user?.email, startDate, endDate],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/restaurant-donation-stats?email=${user.email}&startDate=${startDate}&endDate=${endDate}`
      );
      console.log("Fetched stats:", res.data); // Log the response to check its structure
      return res.data;
    },
    enabled: !!user?.email,
  });

  // Extract the stats array from the response
  const stats = response.stats || []; // Default to empty array if stats doesn't exist

  // Toggle between Pie and Bar charts
  const toggleChart = () => {
    setChartType(chartType === "pie" ? "bar" : "pie");
  };

  // Apply date range filter
  const applyFilter = () => {
    refetch(); // Refetch data with updated date range
  };

  if (isLoading) return <LoadingSpiner />;

  // Handle error during data fetching
  if (error) {
    return (
      <p className="text-center text-red-600 mt-10">
        Failed to load donation data.
      </p>
    );
  }

  // Safely check if stats is an array before calling map
  const isArrayStats = Array.isArray(stats) && stats.length > 0;

  return (
    <div className="p-6 bg-white shadow rounded-lg mt-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
        <h2 className="text-xl font-bold text-blue-700 text-center md:text-left">
          Donation Statistics
        </h2>
        <button onClick={toggleChart} className="btn btn-sm btn-secondary">
          Switch to {chartType === "pie" ? "Bar" : "Pie"} Chart
        </button>
      </div>

      {/* 🔍 Date Range Filter */}
      <div className="flex flex-wrap gap-4 items-center mb-4">
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="input input-bordered input-sm"
        />
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className="input input-bordered input-sm"
        />
        <button className="btn btn-sm btn-primary" onClick={applyFilter}>
          Apply Filter
        </button>
      </div>

      {isArrayStats ? (
        <ResponsiveContainer width="100%" height={350}>
          {chartType === "pie" ? (
            <PieChart>
              <Pie
                data={stats}
                dataKey="totalQuantity"
                nameKey="foodType"
                cx="50%"
                cy="50%"
                outerRadius={110}
                label={({ foodType, percent }) =>
                  `${foodType} (${(percent * 100).toFixed(0)}%)`
                }
                animationDuration={800}
              >
                {stats.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend
                layout="horizontal"
                verticalAlign="bottom"
                align="center"
              />
            </PieChart>
          ) : (
            <BarChart
              data={stats}
              margin={{ top: 10, right: 30, left: 10, bottom: 10 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="foodType" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="totalQuantity"
                fill="#4f46e5"
                radius={[5, 5, 0, 0]}
                animationDuration={800}
              />
            </BarChart>
          )}
        </ResponsiveContainer>
      ) : (
        <p className="text-center text-gray-500">
          No donation data available yet.
        </p>
      )}

      {/* Stats Summary */}
      {isArrayStats && (
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-gray-700">
            Stats Summary:
          </h3>
          {stats.map((stat) => (
            <div key={stat.foodType} className="flex justify-between py-2">
              <span className="font-medium">{stat.foodType}</span>
              <span className="text-xl font-bold">{stat.totalQuantity}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DonationStats;
