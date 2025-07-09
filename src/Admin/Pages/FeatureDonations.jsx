import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import useAxiosSecure from "./../../Hooks/useAxiosSecure";
import LoadingSpiner from "./../../Shared/LoadingSpiner";

const FeatureDonations = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  // Fetch verified donations
  const { data: donations = [], isLoading } = useQuery({
    queryKey: ["verified-donations"],
    queryFn: async () => {
      const res = await axiosSecure.get("/donations/verified");
      return res.data;
    },
  });

  // Mutation to feature a donation
  const featureMutation = useMutation({
    mutationFn: async (id) => {
      await axiosSecure.patch(`/feature/${id}`);
    },
    onSuccess: () => {
      toast.success("Donation featured!");
      queryClient.invalidateQueries(["verified-donations"]);
    },
  });

  // Mutation to remove featured donation
  const unfeatureMutation = useMutation({
    mutationFn: async (id) => {
      await axiosSecure.patch(`/unfeature/${id}`);
    },
    onSuccess: () => {
      toast.success("Feature removed.");
      queryClient.invalidateQueries(["verified-donations"]);
    },
  });

  if (isLoading) return <LoadingSpiner />;

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg max-w-7xl mx-auto animate-fadeIn">
      <h2 className="text-3xl font-extrabold mb-6 text-gray-800 border-b pb-2">
        Featured Donations Management
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse border border-gray-300 rounded-lg">
          <thead className="bg-gray-50">
            <tr>
              {[
                "Image",
                "Title",
                "Food Type",
                "Restaurant",
                "Featured",
                "Action",
              ].map((head) => (
                <th
                  key={head}
                  className="py-3 px-4 border-b border-gray-300 text-left text-sm font-semibold text-gray-700"
                >
                  {head}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {donations.map((donation) => (
              <tr
                key={donation._id}
                className="transform transition duration-300 hover:scale-[1.02] hover:bg-gray-100 cursor-pointer"
              >
                <td className="p-3 border-b border-gray-300">
                  <img
                    src={donation.image}
                    alt={donation.title}
                    className="w-20 h-20 object-cover rounded-md shadow-sm"
                    loading="lazy"
                  />
                </td>
                <td className="p-3 border-b border-gray-300 text-gray-900 font-medium">
                  {donation.title}
                </td>
                <td className="p-3 border-b border-gray-300 text-gray-700">
                  {donation.foodType}
                </td>
                <td className="p-3 border-b border-gray-300 text-gray-700">
                  {donation.restaurantName}
                </td>
                <td className="p-3 border-b border-gray-300 text-center">
                  {donation.isFeatured ? (
                    <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-semibold select-none">
                      Featured
                    </span>
                  ) : (
                    <span className="inline-block bg-gray-200 text-gray-600 text-xs px-2 py-1 rounded-full font-semibold select-none">
                      Not Featured
                    </span>
                  )}
                </td>
                <td className="p-3 border-b border-gray-300 text-center">
                  {donation.isFeatured ? (
                    <button
                      onClick={() => unfeatureMutation.mutate(donation._id)}
                      className="px-4 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 transition transform hover:scale-105"
                      aria-label={`Remove feature from ${donation.title}`}
                    >
                      Remove Feature
                    </button>
                  ) : (
                    <button
                      onClick={() => featureMutation.mutate(donation._id)}
                      className="px-4 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition transform hover:scale-105"
                      aria-label={`Feature ${donation.title}`}
                    >
                      Feature
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {opacity: 0;}
          to {opacity: 1;}
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease forwards;
        }
      `}</style>
    </div>
  );
};

export default FeatureDonations;
