import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import CountUp from "react-countup";
import {
  FaUsers,
  FaDonate,
  FaHeart,
  FaHandHoldingHeart,
  FaStar,
} from "react-icons/fa";
import useAxiosSecure from "../../Hooks/useAxiosSecure";

const COLORS = ["#6366F1", "#22C55E", "#EC4899", "#F59E0B"];

const statVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1 },
  }),
};

const AdminDashboard = () => {
  const axiosSecure = useAxiosSecure();

  const { data: stats = {}, isLoading } = useQuery({
    queryKey: ["adminStats"],
    queryFn: async () => {
      const res = await axiosSecure.get("/admin/stats");
      return res.data;
    },
  });

  const cards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: <FaUsers className="text-blue-500 text-4xl" />,
    },
    {
      title: "Total Donations",
      value: stats.totalDonations,
      icon: <FaDonate className="text-green-500 text-4xl" />,
    },
    {
      title: "Total Favorites",
      value: stats.totalFavorites,
      icon: <FaHeart className="text-pink-500 text-4xl" />,
    },
    {
      title: "Charity Requests",
      value: stats.totalCharityRequests,
      icon: <FaHandHoldingHeart className="text-purple-500 text-4xl" />,
    },
    {
      title: "Total Reviews",
      value: stats.totalReviews,
      icon: <FaStar className="text-yellow-500 text-4xl" />,
    },
  ];

  const roleData = (stats.roleStats || []).map((r) => ({
    name: r._id || "Unknown",
    value: r.count,
  }));

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-center text-blue-700 mb-10">
        Admin Dashboard Overview
      </h2>

      {/* Summary Cards */}
      {isLoading ? (
        <p className="text-center text-blue-500 font-medium">
          Loading stats...
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          <AnimatePresence>
            {cards.map((card, index) => (
              <motion.div
                key={card.title}
                className="bg-white shadow-lg rounded-2xl p-6 text-center border border-gray-100"
                variants={statVariants}
                initial="hidden"
                animate="visible"
                custom={index}
                exit={{ opacity: 0 }}
              >
                <div className="mb-4 flex justify-center">{card.icon}</div>
                <h4 className="text-lg font-semibold text-gray-600 mb-1">
                  {card.title}
                </h4>
                <motion.h2
                  className="text-3xl font-bold text-gray-900"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <CountUp end={card.value || 0} duration={2} />
                </motion.h2>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Pie Chart */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white shadow-lg rounded-2xl p-6 border">
          <h3 className="text-xl font-semibold mb-4 text-center">
            Role Distribution
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={roleData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
                dataKey="value"
              >
                {roleData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className="bg-white shadow-lg rounded-2xl p-6 border overflow-x-auto">
          <h3 className="text-xl font-semibold mb-4 text-center">
            Recent Donations
          </h3>
          <table className="table table-sm">
            <thead>
              <tr className="bg-base-200">
                <th>Title</th>
                <th>Food Type</th>
                <th>Quantity</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {(stats.recentDonations || []).map((donation) => (
                <tr key={donation._id}>
                  <td>{donation.title}</td>
                  <td>{donation.foodType}</td>
                  <td>{donation.quantity}</td>
                  <td>
                    <span
                      className={`badge badge-sm ${
                        donation.status === "Verified"
                          ? "badge-success"
                          : donation.status === "Pending"
                          ? "badge-warning"
                          : "badge-error"
                      }`}
                    >
                      {donation.status}
                    </span>
                  </td>
                </tr>
              ))}
              {stats.recentDonations?.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center text-gray-500 py-4">
                    No recent donations found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
