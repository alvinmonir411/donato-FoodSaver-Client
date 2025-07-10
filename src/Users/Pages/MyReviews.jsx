import React, { useContext } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { AuthContext } from "../../Auth/AuthProvider";
import LoadingSpiner from "../../Shared/LoadingSpiner";
import { motion, AnimatePresence } from "framer-motion";
import { FaTrashAlt, FaRegClock } from "react-icons/fa";
import { MdRestaurant, MdTitle } from "react-icons/md";
import useAxiosSecure from "../../Hooks/useAxiosSecure";

const MyReviews = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const {
    data: reviews,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["my-reviews", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`reviews/user/${user.email}`);
      return res.data;
    },
    enabled: !!user?.email,
  });
  console.log(reviews);
  const deleteMutation = useMutation({
    mutationFn: async (reviewId) => {
      await axiosSecure.delete(`reviews/${reviewId}`);
    },
    onSuccess: () => {
      toast.success("Review deleted successfully");
      queryClient.invalidateQueries(["my-reviews", user.email]);
    },
    onError: () => toast.error("Failed to delete review"),
  });

  if (isLoading) return <LoadingSpiner />;
  if (error)
    return <p className="text-red-600 text-center">Failed to load reviews.</p>;

  if (!reviews || reviews.length === 0)
    return <p className="text-center text-gray-600">No reviews found.</p>;

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h2 className="text-2xl font-bold text-center mb-6">📝 My Reviews</h2>
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
        <AnimatePresence>
          {reviews.map((review) => (
            <motion.div
              key={review._id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="bg-white border rounded-xl p-5 shadow-lg hover:shadow-xl transition"
            >
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1 space-y-1">
                  <h3 className="text-lg font-bold text-indigo-700 flex items-center gap-1">
                    <MdTitle /> {review.donationTitle}
                  </h3>
                  <p className="text-sm text-gray-600 flex items-center gap-1">
                    <MdRestaurant /> {review.restaurantName}
                  </p>
                  <p className="text-xs text-gray-400 flex items-center gap-1">
                    <FaRegClock />
                    {new Date(review.createdAt).toLocaleString()}
                  </p>
                  <p className="mt-2 text-gray-700">{review.description}</p>
                  <p className="mt-1 text-yellow-500 font-semibold text-sm">
                    {Array.from({ length: review.rating }).map((_, i) => "⭐")}
                  </p>
                </div>
                <button
                  onClick={() => deleteMutation.mutate(review._id)}
                  disabled={deleteMutation.isLoading}
                  className="text-red-600 hover:text-red-800 text-xl"
                  title="Delete Review"
                >
                  <FaTrashAlt />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default MyReviews;
