import React, { use } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { AuthContext } from "../Auth/AuthProvider";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import { useNavigate } from "react-router";

const MyDonations = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = use(AuthContext);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { data: donations = [], isLoading } = useQuery({
    queryKey: ["my-donations", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`my-donations?email=${user.email}`);
      return res.data;
    },
    enabled: !!user?.email,
  });
  console.log(donations);
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const res = await axiosSecure.delete(`donations/${id}`);
      return res.data;
    },
    onSuccess: () => {
      toast.success("Donation deleted!");
      queryClient.invalidateQueries(["my-donations"]);
    },
    onError: () => toast.error("Failed to delete donation"),
  });

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this donation?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteMutation.mutate(id);
      }
    });
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-center mb-6 text-blue-600">
        My Donations
      </h2>
      {isLoading ? (
        <p className="text-center">Loading donations...</p>
      ) : donations.length === 0 ? (
        <p className="text-center text-gray-500">No donations found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table w-full table-zebra">
            <thead className="bg-blue-100">
              <tr>
                <th>#</th>
                <th>Image</th>
                <th>Title</th>
                <th>Food Type</th>
                <th>Quantity</th>
                <th>Status</th>
                <th>Pickup Time</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {donations.map((donation, idx) => (
                <tr key={donation._id}>
                  <td>{idx + 1}</td>
                  <td>
                    <img
                      src={donation.image}
                      alt={donation.title}
                      className="w-14 h-14 object-cover rounded"
                    />
                  </td>
                  <td>{donation.title}</td>
                  <td>{donation.foodType}</td>
                  <td>{donation.quantity}</td>
                  <td>
                    <span
                      className={`badge ${
                        donation.status === "Verified"
                          ? "badge-success"
                          : donation.status === "Rejected"
                          ? "badge-error"
                          : "badge-warning"
                      }`}
                    >
                      {donation.status}
                    </span>
                  </td>
                  <td>{donation.pickupTime}</td>
                  <td className="flex gap-2">
                    {donation.status === "Rejected" && (
                      <button
                        className="btn btn-sm btn-outline btn-info"
                        onClick={() =>
                          navigate(
                            `/dashboard/restaurant/update-donation/${donation._id}`
                          )
                        }
                      >
                        Update
                      </button>
                    )}
                    <button
                      className="btn btn-sm btn-outline btn-error"
                      onClick={() => handleDelete(donation._id)}
                    >
                      Delete
                    </button>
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

export default MyDonations;
