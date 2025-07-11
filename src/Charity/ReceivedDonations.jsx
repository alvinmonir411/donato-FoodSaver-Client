import React, { useContext, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AuthContext } from "../Auth/AuthProvider";

import {
  FaUtensils,
  FaClock,
  FaWeight,
  FaMapMarkerAlt,
  FaStar,
} from "react-icons/fa";
import { AnimatePresence, motion } from "framer-motion";
import LoadingSpiner from "../Shared/LoadingSpiner";
import { toast } from "react-toastify";
import useAxiosSecure from "../Hooks/useAxiosSecure";

const ReceivedDonations = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const [showReviewModal, setShowReviewModal] = useState(false);
  const [selectedDonation, setSelectedDonation] = useState(null);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewDescription, setReviewDescription] = useState("");

  const { data: donations = [], isLoading } = useQuery({
    queryKey: ["received-donations", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`donate?email=${user.email}`);
      return res.data;
    },
  });
  console.log(donations);
  const reviewMutation = useMutation({
    mutationFn: async () => {
      if (!selectedDonation || reviewRating === 0) {
        throw new Error("Please complete the form.");
      }

      return await axiosSecure.post("/reviews", {
        donationId: selectedDonation._id,
        donationTitle: selectedDonation.title,
        restaurantName: selectedDonation.restaurantName,
        reviewerName: user.displayName,
        reviewerEmail: user.email,
        rating: reviewRating,
        description: reviewDescription,
      });
    },
    onSuccess: () => {
      toast.success("Review submitted!");
      setShowReviewModal(false);
      setReviewRating(0);
      setReviewDescription("");
      setSelectedDonation(null);
      queryClient.invalidateQueries(["received-donations", user?.email]);
    },
    onError: (err) => {
      const msg =
        err.response?.data?.message || err.message || "Review failed.";
      toast.error(msg);
    },
  });

  const handleOpenReview = (donation) => {
    setSelectedDonation(donation);
    setShowReviewModal(true);
  };

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center text-indigo-700">
        Received Donations
      </h2>

      {isLoading ? (
        <LoadingSpiner />
      ) : donations.length === 0 ? (
        <p className="text-center text-gray-500">No received donations yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {donations.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-2xl shadow-md border border-gray-200 hover:shadow-lg transition p-5 space-y-3"
            >
              <img
                src={item.image}
                alt={item.title}
                className="rounded-xl h-40 w-full object-cover mb-2"
              />
              <h3 className="text-xl font-semibold text-indigo-800">
                {item.title}
              </h3>
              <div className="text-gray-600 space-y-1 text-sm">
                <p className="flex items-center gap-2">
                  <FaUtensils /> From: {item.restaurantName}
                </p>
                <p className="flex items-center gap-2">
                  <FaClock /> Pickup Time: {item.pickupTime}
                </p>
                <p className="flex items-center gap-2">
                  <FaWeight /> Quantity: {item.quantity}
                </p>
                <p className="flex items-center gap-2">
                  <FaMapMarkerAlt /> Location: {item.location}
                </p>
                <p>
                  Picked On:{" "}
                  {item.updatedAt &&
                    new Date(item.updatedAt).toLocaleDateString()}
                </p>
              </div>
              <button
                onClick={() => handleOpenReview(item)}
                className="mt-2 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-xl transition"
              >
                Leave a Review
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Review Modal */}
      <AnimatePresence>
        {showReviewModal && (
          <motion.div
            key="review-modal"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
          >
            <div className="bg-white  border border-pink-500 text-black rounded-xl p-6 w-full max-w-md shadow-lg relative overflow-y-auto max-h-[90vh]">
              <button
                onClick={() => setShowReviewModal(false)}
                className="absolute top-3 right-4 text-gray-500 hover:text-gray-700 text-2xl"
              >
                &times;
              </button>

              <h2 className="text-2xl font-bold mb-4 text-center text-indigo-700">
                Leave a Review
              </h2>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  reviewMutation.mutate();
                }}
                className="space-y-4"
              >
                <p>
                  <strong>Donation:</strong> {selectedDonation?.title}
                </p>
                <div>
                  <label className="block font-medium mb-1 text-sm">
                    Rating
                  </label>
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FaStar
                        key={star}
                        size={28}
                        className={`cursor-pointer ${
                          reviewRating >= star
                            ? "text-yellow-400"
                            : "text-gray-300"
                        }`}
                        onClick={() => setReviewRating(star)}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-medium mb-1 text-sm">
                    Review Description
                  </label>
                  <textarea
                    required
                    value={reviewDescription}
                    onChange={(e) => setReviewDescription(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:outline-indigo-500"
                    rows="4"
                    placeholder="Write your review..."
                  />
                </div>

                <div className="flex justify-end pt-4 gap-2">
                  <button
                    type="button"
                    onClick={() => setShowReviewModal(false)}
                    className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={reviewMutation.isLoading}
                    className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold"
                  >
                    {reviewMutation.isLoading
                      ? "Submitting..."
                      : "Submit Review"}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ReceivedDonations;
