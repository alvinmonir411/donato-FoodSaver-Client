import React from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { motion } from "framer-motion";

const LatestCharityRequests = () => {
  const {
    data = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["latestCharityRequests"],
    queryFn: async () => {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}charity-requests/latest`
      );
      return res.data;
    },
  });

  const skeletonArray = Array(6).fill(null);

  if (isLoading)
    return (
      <section className="py-12 px-4 container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10 text-blue-700">
          🌟 Latest Charity Requests
        </h2>
        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {skeletonArray.map((_, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-md animate-pulse p-6 space-y-4"
            >
              <div className="h-4 bg-gray-300 rounded w-3/4" />
              <div className="h-3 bg-gray-300 rounded w-full" />
              <div className="h-3 bg-gray-300 rounded w-5/6" />
              <div className="h-6 w-24 bg-gray-300 rounded-full" />
            </div>
          ))}
        </div>
      </section>
    );

  if (error)
    return (
      <p className="text-center text-red-500 font-medium">
        ❌ Failed to load charity requests.
      </p>
    );

  return (
    <section className="py-12 px-4 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-10 text-blue-700">
        🌟 Latest Charity Requests
      </h2>

      {data.length === 0 ? (
        <p className="text-center text-gray-600">
          No recent charity requests available.
        </p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {data.map((request, index) => (
            <motion.div
              key={request._id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-6"
            >
              <div className="flex flex-col h-full">
                <h3 className="text-xl font-semibold text-blue-700 mb-1">
                  {request.userName}
                </h3>
                <p className="text-sm text-gray-500 mb-2">{request.email}</p>
                <p className="text-gray-600 line-clamp-3 mb-4">
                  <span className="font-medium text-gray-800">Mission:</span>{" "}
                  {request.mission || "No mission statement provided."}
                </p>
                <p className="text-gray-600 mb-2">
                  <span className="font-medium text-gray-800">
                    Organization:
                  </span>{" "}
                  {request.organization || "N/A"}
                </p>
                <div className="mt-auto flex flex-wrap gap-2">
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs">
                    💳 {request.status}
                  </span>
                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs">
                    ⏳ {request.requestStatus}
                  </span>
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs">
                    💲{request.amount}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
};

export default LatestCharityRequests;
