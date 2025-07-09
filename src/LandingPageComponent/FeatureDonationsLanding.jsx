import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";

import LoadingSpiner from "../Shared/LoadingSpiner";
import axios from "axios";

const FeatureDonationsLanding = () => {
  const { data: featuredDonations = [], isLoading } = useQuery({
    queryKey: ["featured-donations"],
    queryFn: async () => {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}featured`);
      return res.data;
    },
  });

  if (isLoading) return <LoadingSpiner />;

  if (featuredDonations.length === 0)
    return (
      <div className="text-center py-10 text-gray-600">
        No featured donations available right now.
      </div>
    );

  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="text-4xl font-extrabold mb-8 text-center text-gray-900">
        Featured Donations
      </h2>

      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {featuredDonations.map((donation) => (
          <Link
            to={`/donations/${donation._id}`}
            key={donation._id}
            className="group block bg-white rounded-xl shadow-md overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-lg"
            aria-label={`View details of ${donation.title}`}
          >
            <div className="relative w-full h-48 overflow-hidden rounded-t-xl">
              <img
                src={donation.image}
                alt={donation.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              {donation.isFeatured && (
                <span className="absolute top-3 left-3 bg-yellow-400 text-yellow-900 font-semibold px-3 py-1 rounded-full shadow-md text-sm select-none">
                  Featured
                </span>
              )}
            </div>

            <div className="p-4 space-y-1">
              <h3
                className="text-lg font-semibold text-gray-900 truncate"
                title={donation.title}
              >
                {donation.title}
              </h3>
              <p
                className="text-sm text-gray-600 truncate"
                title={donation.foodType}
              >
                Food Type: {donation.foodType}
              </p>
              <p
                className="text-sm text-gray-600 truncate"
                title={donation.restaurantName}
              >
                Restaurant: {donation.restaurantName}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default FeatureDonationsLanding;
