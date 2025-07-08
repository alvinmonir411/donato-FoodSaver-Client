import React, { useContext } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import { AuthContext } from "../Auth/AuthProvider";
import LoadingSpiner from "../Shared/LoadingSpiner";

const RequestDonations = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const { user } = useContext(AuthContext);

  const { data: requests = [], isLoading } = useQuery({
    queryKey: ["restaurant-requests", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/restaurant/donations?email=${user.email}&status=Requested`
      );
      return res.data;
    },
    enabled: !!user?.email,
  });

  const respondMutation = useMutation({
    mutationFn: async ({ id, action }) => {
      const res = await axiosSecure.patch(`/donations/${id}/respond`, {
        action,
      });
      return res.data;
    },
    onSuccess: (data) => {
      toast.success(data.message);
      queryClient.invalidateQueries(["restaurant-requests", user?.email]);
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Action failed.");
    },
  });

  const handleResponse = (id, action) => {
    respondMutation.mutate({ id, action });
  };

  if (isLoading) return <LoadingSpiner />;

  if (!user) return <p>Please login to view your donation requests.</p>;

  return (
    <div className="p-4 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">
        Donation Requests for My Donations
      </h1>

      {requests.length === 0 ? (
        <p className="text-gray-500">No donation requests at the moment.</p>
      ) : (
        <div className="space-y-6">
          {requests.map((donation) => (
            <div
              key={donation._id}
              className="p-4 rounded-lg shadow border border-gray-200"
            >
              <h2 className="text-lg font-semibold">{donation.title}</h2>
              <p className="text-sm text-gray-600">
                Food Type: {donation.foodType} | Quantity: {donation.quantity}
              </p>
              <p className="text-sm text-gray-600">
                Pickup Time: {donation.pickupTime}
              </p>

              <p className="mt-2 italic text-gray-700">
                Request by: {donation.charityName || "N/A"} <br />
                Description: {donation.requestDescription || "No description"}
              </p>

              <div className="flex gap-4 mt-4">
                <button
                  onClick={() => handleResponse(donation._id, "accept")}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-semibold disabled:opacity-50"
                  disabled={respondMutation.isLoading}
                >
                  Accept
                </button>
                <button
                  onClick={() => handleResponse(donation._id, "reject")}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded font-semibold disabled:opacity-50"
                  disabled={respondMutation.isLoading}
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RequestDonations;
