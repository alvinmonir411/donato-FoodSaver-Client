import React from "react";
import { NavLink } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import LoadingSpiner from "../Shared/LoadingSpiner";

const AllDonations = () => {
  const axiosSecure = useAxiosSecure();

  const {
    data: donations = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["all-donations"],
    queryFn: async () => {
      const res = await axiosSecure.get("alldonations");
      return res.data;
    },
  });

  if (isLoading) return <LoadingSpiner />;
  if (error)
    return (
      <p className="text-center text-red-600 mt-6">Failed to load donations.</p>
    );
  if (donations.length === 0)
    return (
      <p className="text-center text-gray-600 mt-6">
        No donations available at the moment.
      </p>
    );

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <h1 className="text-4xl font-bold mb-8 text-center text-blue-700">
        Verified Donations
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {donations.map((donation) => (
          <div
            key={donation._id}
            className="border rounded-lg shadow hover:shadow-lg transition-shadow duration-300 flex flex-col"
          >
            <img
              src={donation.image}
              alt={donation.title}
              className="w-full h-48 object-cover rounded-t-lg"
              loading="lazy"
            />

            <div className="p-4 flex flex-col flex-grow">
              <h2
                className="text-lg font-semibold mb-1 truncate"
                title={donation.title}
              >
                {donation.title}
              </h2>

              <p
                className="text-sm text-gray-700 mb-1 truncate"
                title={donation.restaurantName}
              >
                <span className="font-medium">Restaurant: </span>
                {donation.restaurantName}
              </p>

              <p
                className="text-sm text-gray-700 mb-2 truncate"
                title={donation.location}
              >
                <span className="font-medium">Location: </span>
                {donation.location}
              </p>

              <p
                className="text-sm text-gray-700 mb-2 truncate"
                title={donation.quantity}
              >
                <span className="font-medium">Quantity: </span>
                {donation.quantity}
              </p>

              <span
                className={`inline-block px-3 py-1 rounded-full text-sm font-semibold text-white self-start ${
                  donation.donationStatus === "Available"
                    ? "bg-green-600"
                    : donation.donationStatus === "Requested"
                    ? "bg-yellow-500"
                    : donation.donationStatus === "Picked Up"
                    ? "bg-gray-500"
                    : "bg-blue-500"
                }`}
              >
                {donation.donationStatus}
              </span>

              <NavLink
                to={`/donations/${donation._id}`}
                className=" mt-4 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded font-semibold text-center transition-colors duration-300"
              >
                View Details
              </NavLink>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllDonations;
