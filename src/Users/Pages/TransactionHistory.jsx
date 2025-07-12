import React, { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { AuthContext } from "./../../Auth/AuthProvider";
import useAxiosSecure from "./../../Hooks/useAxiosSecure";

const TransactionHistory = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();

  const { data: transactions = [], isLoading } = useQuery({
    queryKey: ["charity-transactions", user?.email],
    // enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`getMytransection?email=${user.email}`);
      return res.data;
    },
  });

  if (!user?.email) return <p>Loading user info...</p>;
  if (isLoading) return <p className="text-center">Loading...</p>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Transaction History</h2>
      {transactions.length === 0 ? (
        <p>No transactions found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>#</th>
                <th>Transaction ID</th>
                <th>Amount ($)</th>
                <th>Payment Status</th>
                <th>Request Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions?.map((txn, idx) => (
                <tr key={txn._id}>
                  <td>{idx + 1}</td>
                  <td className="text-sm break-all">{txn.transactionId}</td>
                  <td>${txn.amount}</td>
                  <td>
                    <span className="badge badge-success">
                      {txn.paymentStatus}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        txn.requestStatus === "Approved"
                          ? "badge-success"
                          : txn.requestStatus === "Rejected"
                          ? "badge-error"
                          : "badge-warning"
                      }`}
                    >
                      {txn.requestStatus}
                    </span>
                  </td>
                  <td>{format(new Date(txn.createdAt), "PPP")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TransactionHistory;
