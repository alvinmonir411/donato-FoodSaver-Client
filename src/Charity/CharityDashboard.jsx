import React, { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { AuthContext } from "../Auth/AuthProvider";

import LoadingSpiner from "../Shared/LoadingSpiner";
import useAxiosSecure from "./../Hooks/useAxiosSecure";

const CharityDashboard = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();

  const { data, isLoading, error } = useQuery({
    queryKey: ["charity-dashboard", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get("charity/dashboard-stats");
      return res.data;
    },
    enabled: !!user?.email,
  });

  if (isLoading) return <LoadingSpiner />;
  if (error)
    return (
      <p className="text-center text-red-600 mt-10">
        Failed to load dashboard data.
      </p>
    );

  // Destructure data
  const {
    totalRequests,
    pendingRequests,
    confirmedPickups,
    totalFavorites,
    recentRequests,
    avgRating,
  } = data;

  // Prepare data for charts
  const requestsData = [
    { name: "Total Requests", value: totalRequests },
    { name: "Pending Requests", value: pendingRequests },
    { name: "Confirmed Pickups", value: confirmedPickups },
  ];

  const COLORS = ["#0088FE", "#FFBB28", "#00C49F"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-7xl mx-auto p-6 space-y-8"
    >
      <h1 className="text-3xl font-bold text-center mb-6">Charity Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Stats Cards */}
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <h3 className="text-lg font-semibold mb-2">Total Requests</h3>
          <p className="text-4xl font-bold">{totalRequests}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <h3 className="text-lg font-semibold mb-2">Pending Requests</h3>
          <p className="text-4xl font-bold">{pendingRequests}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <h3 className="text-lg font-semibold mb-2">Confirmed Pickups</h3>
          <p className="text-4xl font-bold">{confirmedPickups}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Bar Chart for Requests */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4">Requests Overview</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart
              data={requestsData}
              margin={{ top: 10, right: 30, left: 0, bottom: 5 }}
            >
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart for Favorites & Avg Rating */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4">Favorites & Rating</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={[
                  { name: "Favorites", value: totalFavorites },
                  {
                    name: "Remaining",
                    value: Math.max(0, 100 - totalFavorites),
                  },
                ]}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
              >
                <Cell key="favorites" fill="#82ca9d" />
                <Cell key="remaining" fill="#d0d0d0" />
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <p className="mt-4 text-center text-lg font-semibold">
            Average Rating:{" "}
            <span className="text-yellow-500">⭐ {avgRating}</span>
          </p>
        </div>
      </div>

      {/* Recent Donation Requests */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-4">Recent Donation Requests</h3>
        {recentRequests.length === 0 && (
          <p className="text-center text-gray-600">No recent requests found.</p>
        )}
        <ul className="space-y-4 max-h-72 overflow-y-auto">
          {recentRequests.map((req) => (
            <li
              key={req._id}
              className="border p-3 rounded hover:bg-gray-50 transition cursor-pointer"
              title={req.requestDescription || "No description"}
            >
              <p>
                <strong>Donation ID:</strong> {req.donationId}
              </p>
              <p>
                <strong>Status:</strong>{" "}
                <span
                  className={`font-semibold ${
                    req.status === "Rejected"
                      ? "text-red-600"
                      : req.status === "Pending"
                      ? "text-yellow-600"
                      : "text-green-600"
                  }`}
                >
                  {req.status}
                </span>
              </p>
              <p>
                <strong>Pickup Time:</strong> {req.requestPickupTime || "N/A"}
              </p>
              <p>
                <strong>Requested At:</strong>{" "}
                {new Date(req.createdAt).toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

export default CharityDashboard;
