import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { toast } from "react-toastify";
import { FaCheck, FaTimes } from "react-icons/fa";
import useAxiosSecure from "../../Hooks/useAxiosSecure";

const CharityRequests = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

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

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="overflow-x-auto mt-10 max-w-4xl mx-auto">
      <h2 className="text-xl font-bold mb-4 text-center">Charity Requests</h2>
      <table className="table table-zebra">
        <thead>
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
          {requests.map((req) => (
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
              <td>{new Date(req.createdAt).toLocaleDateString()}</td>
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
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CharityRequests;
