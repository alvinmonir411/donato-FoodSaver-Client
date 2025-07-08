import React, { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import LoadingSpiner from "../Shared/LoadingSpiner";
import { toast } from "react-toastify";
import { AuthContext } from "../Auth/AuthProvider";
import useUserRole from "../Hooks/useUserRole";
import FormInput from "./FormInput";
import StatusBadge from "./StatusBadge";
const DonationDetails = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const { role } = useUserRole();
  const { user } = useContext(AuthContext);

  const [showRequestModal, setShowRequestModal] = useState(false);
  const [requestDescription, setRequestDescription] = useState("");
  const [requestPickupTime, setRequestPickupTime] = useState("");
  const [pickupConfirmed, setPickupConfirmed] = useState(false);

  const {
    data: donation,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["donation-details", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/donations/${id}`);
      return res.data;
    },
  });

  const favoriteMutation = useMutation({
    mutationFn: async () => {
      const res = await axiosSecure.post(`/favorites`, {
        donationId: id,
        userEmail: user.email,
      });
      return res.data;
    },
    onSuccess: () => toast.success("Added to favorites!"),
    onError: () => toast.error("Failed to add to favorites."),
  });

  const requestMutation = useMutation({
    mutationFn: async () => {
      if (!user || !user.email || !user.displayName) {
        throw new Error("Missing user info.");
      }
      return await axiosSecure.patch(`/donations/${id}/request`, {
        charityName: user.displayName,
        charityEmail: user.email,
        requestDescription,
        requestPickupTime,
        Pickupstatus: "Pending",
      });
    },
    onSuccess: () => {
      toast.success("Request submitted!");
      setShowRequestModal(false);
      setRequestDescription("");
      setRequestPickupTime("");
      queryClient.invalidateQueries(["donation-details", id]);
      queryClient.invalidateQueries(["all-donations"]);
    },
    onError: (err) => {
      const msg = err.response?.data?.message || "Failed to submit request.";
      toast.error(msg);
    },
  });

  const pickupMutation = useMutation({
    mutationFn: async () => {
      return await axiosSecure.patch(`/donations/${id}/pickup`);
    },
    onSuccess: () => {
      toast.success("Pickup confirmed. Thank you!");
      setPickupConfirmed(true);
      queryClient.invalidateQueries(["donation-details", id]);
      queryClient.invalidateQueries(["all-donations"]);
    },
    onError: (err) => {
      const msg = err.response?.data?.message || "Failed to confirm pickup.";
      toast.error(msg);
    },
  });

  if (isLoading) return <LoadingSpiner />;
  if (error)
    return (
      <p className="text-center text-red-600">
        Failed to load donation details. {error.message}
      </p>
    );
  if (!donation) return <p className="text-center">Donation not found.</p>;

  const canRequest =
    role === "charity" && donation.donationStatus === "Available";
  const canPickup =
    role === "charity" &&
    donation.status === "Accepted" &&
    donation.Pickupstatus === "Pending" &&
    donation.requestedBy === user.email;

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="md:flex">
          <img
            src={donation.image}
            alt={donation.title}
            className="w-full md:w-1/2 h-64 object-cover"
          />
          <div className="p-6 md:w-1/2 space-y-4">
            <h1 className="text-3xl font-bold text-gray-800">
              {donation.title}
            </h1>

            <div className="space-y-1 text-gray-700">
              <p>
                <strong>Type:</strong> {donation.foodType}
              </p>
              <p>
                <strong>Quantity:</strong> {donation.quantity}
              </p>
              <p>
                <strong>Pickup Time:</strong> {donation.pickupTime}
              </p>
              <p>
                <strong>Restaurant:</strong> {donation.restaurantName},{" "}
                {donation.location}
              </p>
            </div>

            <div className="pt-2 space-y-2">
              <StatusBadge label="Donation" value={donation.donationStatus} />
              <StatusBadge label="Request" value={donation.status} />
              <StatusBadge label="Pickup" value={donation.Pickupstatus} />
            </div>

            <div className="pt-4 space-y-3">
              <button
                onClick={() => favoriteMutation.mutate()}
                disabled={favoriteMutation.isLoading}
                className="w-full px-4 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-lg font-medium shadow"
              >
                {favoriteMutation.isLoading ? "Saving..." : "Save to Favorites"}
              </button>

              {canRequest && (
                <button
                  onClick={() => setShowRequestModal(true)}
                  className="w-full px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium shadow"
                >
                  Request Donation
                </button>
              )}

              {canPickup && !pickupConfirmed && (
                <button
                  onClick={() => pickupMutation.mutate()}
                  disabled={pickupMutation.isLoading}
                  className="w-full px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium shadow"
                >
                  {pickupMutation.isLoading
                    ? "Confirming..."
                    : "Confirm Pickup"}
                </button>
              )}

              {pickupConfirmed || donation.Pickupstatus === "Confirmed" ? (
                <p className="px-4 py-2 bg-green-100 text-green-700 text-center rounded-lg font-semibold">
                  Pickup confirmed. Thank you!
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {showRequestModal && (
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70"
          >
            <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-lg relative overflow-y-auto max-h-[90vh]">
              <button
                onClick={() => setShowRequestModal(false)}
                className="absolute top-3 right-4 text-gray-500 hover:text-gray-700 text-2xl"
              >
                &times;
              </button>

              <h2 className="text-2xl font-bold mb-4 text-center text-indigo-700">
                Request Donation
              </h2>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  requestMutation.mutate();
                }}
                className="space-y-4"
              >
                <FormInput
                  label="Donation Title"
                  value={donation.title}
                  readOnly
                />
                <FormInput
                  label="Restaurant"
                  value={donation.restaurantName}
                  readOnly
                />
                <FormInput
                  label="Charity Name"
                  value={user?.displayName || ""}
                  readOnly
                />
                <FormInput
                  label="Charity Email"
                  value={user?.email || ""}
                  readOnly
                />

                <div>
                  <label className="block font-medium mb-1 text-sm">
                    Request Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    value={requestDescription}
                    onChange={(e) => setRequestDescription(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:outline-indigo-500"
                    rows="3"
                    placeholder="Instructions for pickup..."
                  />
                </div>

                <div>
                  <label className="block font-medium mb-1 text-sm">
                    Pickup Time <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="time"
                    required
                    value={requestPickupTime}
                    onChange={(e) => setRequestPickupTime(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:outline-indigo-500"
                  />
                </div>

                <div className="flex justify-end pt-4 gap-2">
                  <button
                    type="button"
                    onClick={() => setShowRequestModal(false)}
                    className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={requestMutation.isLoading}
                    className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold"
                  >
                    {requestMutation.isLoading
                      ? "Submitting..."
                      : "Submit Request"}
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

export default DonationDetails;
