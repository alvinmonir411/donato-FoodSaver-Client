import React, { useContext, useState } from "react";
import { useQuery } from "@tanstack/react-query";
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
import { AuthContext } from "../Auth/AuthProvider";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import LoadingSpiner from "../Shared/LoadingSpiner";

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
  const [startDate, setStartDate] = useState(""); // optional
  const [endDate, setEndDate] = useState(""); // optional

  const { data: stats = [], isLoading } = useQuery({
    queryKey: ["donation-stats", user?.email, startDate, endDate],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/restaurant-donation-stats?email=${user.email}&startDate=${startDate}&endDate=${endDate}`
      );
      return res.data;
    },
    enabled: !!user?.email,
  });

  const toggleChart = () => {
    setChartType(chartType === "pie" ? "bar" : "pie");
  };

  if (isLoading) return <LoadingSpiner />;

  return (
    <div className="p-6 bg-white shadow rounded-lg mt-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
        <h2 className="text-xl font-bold text-blue-700 text-center md:text-left">
          Donation Statistics
        </h2>

        {/* Chart Toggle Button */}
        <button onClick={toggleChart} className="btn btn-sm btn-secondary">
          Switch to {chartType === "pie" ? "Bar" : "Pie"} Chart
        </button>
      </div>

      {/* Optional: Date Range Filter */}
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
        <button
          className="btn btn-sm btn-primary"
          onClick={() => setChartType(chartType)} // trigger refetch via queryKey change
        >
          Apply Filter
        </button>
      </div>

      {stats.length === 0 ? (
        <p className="text-center text-gray-500">
          No donation data available yet.
        </p>
      ) : (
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
      )}
    </div>
  );
};

export default DonationStats;
