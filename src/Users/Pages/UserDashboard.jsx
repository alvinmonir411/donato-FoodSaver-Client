import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import CountUp from "react-countup";
import useAxiosSecure from "../../Hooks/useAxiosSecure";

import {
  FaDonate,
  FaCheckCircle,
  FaHourglassHalf,
  FaStar,
} from "react-icons/fa";

const statVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1 },
  }),
};

const UserDashboard = () => {
  const axiosSecure = useAxiosSecure();

  const { data: stats = {}, isLoading } = useQuery({
    queryKey: ["userStats"],
    queryFn: async () => {
      const res = await axiosSecure.get("/user/stats");
      return res.data;
    },
  });

  const cards = [
    {
      title: "Total Donations",
      value: stats.totalDonations,
      icon: <FaDonate className="text-green-500 text-4xl" />,
    },
    {
      title: "Successful Pickups",
      value: stats.successfulPickups,
      icon: <FaCheckCircle className="text-blue-500 text-4xl" />,
    },
    {
      title: "Pending Requests",
      value: stats.pendingRequests,
      icon: <FaHourglassHalf className="text-yellow-500 text-4xl" />,
    },
    {
      title: "Total Reviews",
      value: stats.totalReviews,
      icon: <FaStar className="text-yellow-400 text-4xl" />,
    },
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-green-700 mb-10">
        User Dashboard Overview
      </h2>

      {isLoading ? (
        <p className="text-center text-green-500 font-medium">
          Loading stats...
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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

      {/* Recent Donations Table */}
      <div className="mt-12 bg-white shadow-lg rounded-2xl p-6 border overflow-x-auto">
        <h3 className="text-xl font-semibold mb-4 text-center">
          Recent Donations
        </h3>
        <table className="table table-sm w-full">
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
                      donation.status === "Donated"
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
  );
};

export default UserDashboard;
