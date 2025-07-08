import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import useAxiosSecure from "./../../Hooks/useAxiosSecure";

const ManageDonations = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const [filter, setFilter] = useState("Pending");

  const { data: donations = [], isLoading } = useQuery({
    queryKey: ["donations", filter],
    queryFn: async () => {
      const res = await axiosSecure.get(`donations?status=${filter}`);
      return res.data;
    },
  });

  // Mutation to update the status
  const updateStatus = useMutation({
    mutationFn: async ({ id, newStatus }) => {
      const res = await axiosSecure.patch(`donations/${id}/status`, {
        isVerified: newStatus,
        status: newStatus,
      });
      return res.data;
    },
    onSuccess: () => {
      toast.success("Status updated successfully!");

      queryClient.invalidateQueries({ queryKey: ["donations", filter] });
    },
    onError: (err) =>
      toast.error(err.response?.data?.error || "Failed to update status."),
  });

  // Handler for Verify/Reject actions
  const handleAction = (id, newStatus) => {
    Swal.fire({
      title: `Are you sure you want to mark as ${newStatus}?`,
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: `Yes, mark as ${newStatus}`,
    }).then((result) => {
      if (result.isConfirmed) {
        updateStatus.mutate({ id, newStatus });
      }
    });
  };

  // Helper to get badge color based on status
  const getBadgeClass = (status) => {
    switch (status) {
      case "Verified":
        return "badge badge-success text-white";
      case "Rejected":
        return "badge badge-error text-white";
      case "Pending":
      default:
        return "badge badge-warning";
    }
  };

  return (
    <div className="p-4 md:p-6">
      <h2 className="text-2xl font-bold mb-4">Manage Donations</h2>

      {/* Filter Buttons */}
      <div className="mb-4 flex space-x-2">
        <button
          onClick={() => setFilter("Pending")}
          className={`btn btn-sm ${
            filter === "Pending" ? "btn-primary" : "btn-outline"
          }`}
        >
          Pending
        </button>
        <button
          onClick={() => setFilter("Verified")}
          className={`btn btn-sm ${
            filter === "Verified" ? "btn-primary" : "btn-outline"
          }`}
        >
          Verified
        </button>
        <button
          onClick={() => setFilter("Rejected")}
          className={`btn btn-sm ${
            filter === "Rejected" ? "btn-primary" : "btn-outline"
          }`}
        >
          Rejected
        </button>
      </div>

      {isLoading ? (
        <p>Loading...</p>
      ) : donations.length === 0 ? (
        <p className="text-gray-500 mt-4">
          No {filter.toLowerCase()} donations found.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead className="bg-gray-100">
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Restaurant</th>
                <th>Email</th>
                <th>Quantity</th>
                <th>Status</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {donations.map((donation, index) => (
                <tr key={donation._id}>
                  <td>{index + 1}</td>
                  <td>{donation.title}</td>
                  <td>{donation.restaurantName}</td>
                  <td>{donation.restaurantEmail}</td>
                  <td>{donation.quantity}</td>
                  <td>
                    <span className={getBadgeClass(donation.isVerified)}>
                      {donation.isVerified}
                    </span>
                  </td>
                  <td className="text-center">
                    {/* Conditionally render buttons ONLY for Pending items */}
                    {donation.isVerified === "Pending" ? (
                      <div className="space-x-2">
                        <button
                          onClick={() => handleAction(donation._id, "Verified")}
                          className="btn btn-xs btn-success text-white"
                        >
                          Verify
                        </button>
                        <button
                          onClick={() => handleAction(donation._id, "Rejected")}
                          className="btn btn-xs btn-error text-white"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageDonations;
