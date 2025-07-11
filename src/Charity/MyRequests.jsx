import React, { useContext } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import useAxiosSecure from "./../Hooks/useAxiosSecure";
import { AuthContext } from "./../Auth/AuthProvider";
import LoadingSpiner from "../Shared/LoadingSpiner";

const MyRequests = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useContext(AuthContext);
  const queryClient = useQueryClient();

  const {
    data: requests = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["charity-requests", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `charity/my-requests?email=${user.email}`
      );
      return res.data;
    },
    enabled: !!user?.email,
  });

  const cancelMutation = useMutation({
    mutationFn: async (id) => {
      return await axiosSecure.delete(`charity/cancel-request/${id}`);
    },
    onSuccess: () => {
      toast.success("Request cancelled successfully.");
      queryClient.invalidateQueries(["charity-requests", user?.email]);
    },
    onError: () => {
      toast.error("Failed to cancel request.");
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-48">
        <LoadingSpiner />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center text-red-500 py-10">
        Error loading requests: {error.message}
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 bg-white rounded-lg shadow-md">
      <h2 className="text-3xl font-semibold text-center mb-6 text-gray-800">
        My Requests
      </h2>

      {requests.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">No requests found.</p>
      ) : (
        <div className="space-y-6">
          {requests.map((item) => (
            <div
              key={item._id}
              className="border border-gray-300 rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-bold mb-2 text-indigo-600">
                {item.title}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-gray-700">
                <p>
                  <span className="font-semibold">Restaurant:</span>{" "}
                  {item.restaurantName}
                </p>
                <p>
                  <span className="font-semibold">Food Type:</span>{" "}
                  {item.foodType}
                </p>
                <p>
                  <span className="font-semibold">Quantity:</span>{" "}
                  {item.quantity}
                </p>
                <p>
                  <span className="font-semibold">Status:</span>{" "}
                  <span
                    className={`font-semibold ${
                      item.status === "Pending"
                        ? "text-yellow-600"
                        : item.status === "Rejected"
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  >
                    {item.status}
                  </span>
                </p>
              </div>

              {item.status === "Requested" && (
                <button
                  onClick={() => cancelMutation.mutate(item._id)}
                  disabled={cancelMutation.isLoading}
                  className={`mt-4 inline-block px-5 py-2 rounded-md font-semibold text-white transition ${
                    cancelMutation.isLoading
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-red-600 hover:bg-red-700"
                  }`}
                >
                  {cancelMutation.isLoading
                    ? "Cancelling..."
                    : "Cancel Request"}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyRequests;
