import React, { useState, useContext } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { AuthContext } from "../Auth/AuthProvider";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import { useNavigate } from "react-router-dom";
import LoadingSpiner from "./LoadingSpiner";
import { motion, AnimatePresence } from "framer-motion";

const MyDonations = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useContext(AuthContext);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sortField] = useState("createdAt");
  const [sortOrder] = useState("desc");
  const limit = 10;

  const { data, isLoading } = useQuery({
    queryKey: ["my-donations", user?.email, page, search, sortField, sortOrder],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/my-donations?email=${user.email}&page=${page}&limit=${limit}&search=${search}&sortField=${sortField}&sortOrder=${sortOrder}`
      );
      return res.data;
    },
    enabled: !!user?.email,
    staleTime: 5000,
  });

  const donations = data?.donations || [];
  const pagination = data?.pagination || { page: 1, totalPages: 1 };

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const res = await axiosSecure.delete(`donations/${id}`);
      return res.data;
    },
    onSuccess: () => {
      toast.success("✅ Donation deleted!");
      queryClient.invalidateQueries(["my-donations"]);
    },
    onError: () => toast.error("❌ Failed to delete donation"),
  });

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this donation?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#2563eb",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteMutation.mutate(id);
      }
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
  };

  return (
    <motion.div
      className="p-6 container mx-auto"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-3xl font-bold text-center mb-8 text-blue-700 tracking-wide">
        My Donations
      </h2>

      <form onSubmit={handleSearch} className="mb-6 flex gap-4 justify-center">
        <motion.input
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          type="text"
          placeholder="Search donations..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input input-bordered w-full max-w-xs"
        />
        <motion.button
          type="submit"
          whileTap={{ scale: 0.95 }}
          className="btn btn-primary"
        >
          Search
        </motion.button>
      </form>

      {isLoading ? (
        <LoadingSpiner />
      ) : donations.length === 0 ? (
        <motion.div
          className="text-center text-gray-400 italic text-lg mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p>No donations found.</p>
        </motion.div>
      ) : (
        <>
          <div className="overflow-x-auto rounded-xl shadow border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200 table-auto">
              <thead className="bg-gradient-to-r from-blue-300 to-blue-500 text-white">
                <tr>
                  {[
                    "#",
                    "Image",
                    "Title",
                    "Food Type",
                    "Quantity",
                    "Status",
                    "Pickup Time",
                    "Actions",
                  ].map((h, i) => (
                    <th
                      key={i}
                      className="px-4 py-3 text-left text-sm font-semibold"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                <AnimatePresence>
                  {donations.map((donation, idx) => (
                    <motion.tr
                      key={donation._id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="hover:bg-blue-50"
                    >
                      <td className="px-4 py-3">
                        {(page - 1) * limit + idx + 1}
                      </td>
                      <td className="px-4 py-3">
                        <img
                          src={donation.image}
                          alt={donation.title}
                          className="w-16 h-16 object-cover rounded-md border"
                        />
                      </td>
                      <td className="px-4 py-3 font-medium text-gray-900">
                        {donation.title}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {donation.foodType}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {donation.quantity}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`badge text-xs ${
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
                      <td className="px-4 py-3 text-gray-700">
                        {donation.pickupTime}
                      </td>
                      <td className="px-4 py-3 flex justify-center gap-2">
                        {donation.status === "Rejected" && (
                          <button
                            onClick={() =>
                              navigate(
                                `/dashboard/my-donations/edit/${donation._id}`
                              )
                            }
                            className="btn btn-sm btn-info text-white"
                          >
                            Update
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(donation._id)}
                          className="btn btn-sm btn-error text-white"
                        >
                          Delete
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          <div className="flex justify-center mt-6 gap-2">
            <button
              className="btn btn-sm"
              disabled={page === 1}
              onClick={() => setPage((prev) => prev - 1)}
            >
              Prev
            </button>
            <span className="btn btn-sm btn-disabled">
              Page {pagination.page} of {pagination.totalPages}
            </span>
            <button
              className="btn btn-sm"
              disabled={page === pagination.totalPages}
              onClick={() => setPage((prev) => prev + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </motion.div>
  );
};

export default MyDonations;
