import React, { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import { AuthContext } from "../Auth/AuthProvider";

const CharityTransactions = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();

  const { data: transactions = [], isLoading } = useQuery({
    queryKey: ["charity-transactions", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/payments/charity?email=${user.email}`
      );
      return res.data;
    },
    enabled: !!user?.email,
  });

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-blue-700 mb-6 drop-shadow-sm">
        Charity Transaction History
      </h2>

      {isLoading ? (
        <p className="text-center text-gray-500 animate-pulse">Loading...</p>
      ) : transactions.length === 0 ? (
        <div className="text-center text-gray-400 text-lg italic">
          No transactions found.
        </div>
      ) : (
        <div className="overflow-x-auto shadow-lg rounded-lg border border-gray-200">
          <table className="table w-full table-zebra">
            <thead className="bg-blue-200 text-blue-900">
              <tr>
                <th className="text-sm font-semibold px-4 py-2">#</th>
                <th className="text-sm font-semibold px-4 py-2">
                  Transaction ID
                </th>
                <th className="text-sm font-semibold px-4 py-2">Amount</th>
                <th className="text-sm font-semibold px-4 py-2">Date</th>
                <th className="text-sm font-semibold px-4 py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx, idx) => (
                <tr key={tx._id} className="hover">
                  <td className="px-4 py-2 text-sm">{idx + 1}</td>
                  <td className="px-4 py-2 text-sm font-mono text-blue-700">
                    {tx.transactionId}
                  </td>
                  <td className="px-4 py-2 text-sm text-green-600 font-semibold">
                    ${tx.amount.toFixed(2)}
                  </td>
                  <td className="px-4 py-2 text-sm text-gray-700">
                    {new Date(tx.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </td>
                  <td className="px-4 py-2 text-sm">
                    <span
                      className={`badge ${
                        tx.paymentStatus === "Paid"
                          ? "badge-success"
                          : "badge-warning"
                      }`}
                    >
                      {tx.paymentStatus}
                    </span>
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

export default CharityTransactions;
