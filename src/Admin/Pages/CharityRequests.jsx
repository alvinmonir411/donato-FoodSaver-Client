import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { FaCheck, FaTimes } from "react-icons/fa";
import useAxiosSecure from "../../Hooks/useAxiosSecure";

const CharityRequests = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState("All");

  const { data: requests = [], isLoading } = useQuery({
    queryKey: ["charity_requests"],
    queryFn: async () => {
      const res = await axiosSecure.get("charity_role_requests");
      return res.data;
    },
  });

  const mutation = useMutation({
    mutationFn: async ({ id, email, status }) => {
      return axiosSecure.patch(`charity_role_requests/${id}`, {
        status,
        email,
      });
    },
    onSuccess: () => {
      toast.success("Status updated!");
      queryClient.invalidateQueries(["charity_requests"]);
    },
    onError: () => {
      toast.error("Update failed");
    },
  });

  const handleDecision = (id, email, status) => {
    mutation.mutate({ id, email, status });
  };

  const filteredRequests =
    filter === "All"
      ? requests
      : requests.filter((req) => req.requestStatus === filter);

  if (isLoading)
    return (
      <p className="text-center text-blue-600 font-medium mt-10">
        Loading charity requests...
      </p>
    );

  return (
    <div className="mt-10 px-4 container mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">
        Charity Role Requests
      </h2>

      {/* Filter Buttons */}
      <div className="flex justify-center gap-3 mb-6 flex-wrap">
        {["All", "Approved", "Rejected", "Pending"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`btn btn-sm ${
              filter === status ? "btn-primary" : "btn-outline"
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Requests Table */}
      <div className="overflow-x-auto rounded-lg shadow">
        <table className="table table-zebra">
          <thead className="bg-base-200">
            <tr>
              <th>Email</th>
              <th>Amount</th>
              <th>Payment</th>
              <th>Status</th>
              <th>Requested At</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredRequests.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center text-gray-500 py-8">
                  No requests found.
                </td>
              </tr>
            ) : (
              filteredRequests.map((req) => (
                <tr key={req._id}>
                  <td>{req.email}</td>
                  <td>${req.amount}</td>
                  <td className="text-center">
                    <div className="flex items-center justify-center gap-2">
                      <FaCheck className="text-green-600" />
                      <span>{req.paymentStatus}</span>
                    </div>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        req.requestStatus === "Approved"
                          ? "badge-success"
                          : req.requestStatus === "Rejected"
                          ? "badge-error"
                          : "badge-warning"
                      }`}
                    >
                      {req.requestStatus}
                    </span>
                  </td>
                  <td>{new Date(req.createdAt).toLocaleDateString("en-GB")}</td>
                  <td className="space-x-2">
                    {req.requestStatus === "Pending" && (
                      <>
                        <button
                          onClick={() =>
                            handleDecision(req._id, req.email, "Approved")
                          }
                          className="btn btn-xs btn-success"
                        >
                          <FaCheck />
                        </button>
                        <button
                          onClick={() =>
                            handleDecision(req._id, req.email, "Rejected")
                          }
                          className="btn btn-xs btn-error"
                        >
                          <FaTimes />
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CharityRequests;
