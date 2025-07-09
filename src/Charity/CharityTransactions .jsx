import React, { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "./../Hooks/useAxiosSecure";
import { AuthContext } from "./../Auth/AuthProvider";
const CharityTransactions = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();

  const { data: transactions = [] } = useQuery({
    queryKey: ["charity-transactions", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/payments/charity?email=${user.email}`
      );
      return res.data;
    },
  });

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Transaction History</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full border">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-2">Transaction ID</th>
              <th className="p-2">Amount</th>
              <th className="p-2">Date</th>
              <th className="p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.length === 0 ? (
              <tr>
                <td colSpan="4" className="p-4 text-center">
                  No transactions found.
                </td>
              </tr>
            ) : (
              transactions.map((tx) => (
                <tr key={tx._id} className="border-t">
                  <td className="p-2">{tx.transactionId}</td>
                  <td className="p-2">${tx.amount}</td>
                  <td className="p-2">
                    {new Date(tx.date).toLocaleDateString()}
                  </td>
                  <td className="p-2 capitalize">{tx.status}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CharityTransactions;
