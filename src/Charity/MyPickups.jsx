import React, { useContext } from "react";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { toast } from "react-toastify";
import { AuthContext } from "../Auth/AuthProvider";
import useAxiosSecure from "../Hooks/useAxiosSecure";

const MyPickups = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const { data: pickups = [] } = useQuery({
    queryKey: ["my-pickups", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`pickups?email=${user.email}`);
      return res.data;
    },
  });
  const id = pickups[0]?._id;
  // Mutation to confirm pickup
  const pickupMutation = useMutation({
    mutationFn: async () => {
      return await axiosSecure.patch(`donations/${id}/pickup`);
    },
    onSuccess: () => {
      toast.success("Pickup confirmed. Thank you!");

      queryClient.invalidateQueries(["donation-details", id]);
      queryClient.invalidateQueries(["all-donations"]);
    },
    onError: (err) => {
      const msg = err.response?.data?.message || "Failed to confirm pickup.";
      toast.error(msg);
    },
  });

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold">My Pickups</h2>
      {pickups.length === 0 ? (
        <p>No pickups found.</p>
      ) : (
        pickups.map((item) => (
          <div key={item._id} className="p-4 border rounded-lg shadow">
            <h3 className="font-bold">{item.title}</h3>
            <p>
              Restaurant: {item.restaurantName} ({item.location})
            </p>
            <p>Type: {item.foodType}</p>
            <p>Quantity: {item.quantity}</p>
            <p>Pickup Time: {item.pickupTime}</p>
            <p>Status: {item.Pickupstatus}</p>
            {item.Pickupstatus === "Pending" && (
              <button
                onClick={() => pickupMutation.mutate(item._id)}
                className="mt-2 px-4 py-1 bg-green-600 text-white rounded"
              >
                Confirm Pickup
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default MyPickups;
