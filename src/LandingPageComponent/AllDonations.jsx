import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import LoadingSpiner from "../Shared/LoadingSpiner";

const AllDonations = () => {
  const axiosSecure = useAxiosSecure();

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sortField, setSortField] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("desc");
  const [page, setPage] = useState(1);
  const limit = 10;

  // ✅ Debounce logic inside component
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1); // Reset to page 1 on new search
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  const { data, isLoading, error } = useQuery({
    queryKey: ["all-donations", debouncedSearch, sortField, sortOrder, page],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/alldonations?search=${debouncedSearch}&sortField=${sortField}&sortOrder=${sortOrder}&page=${page}&limit=${limit}`
      );
      return res.data;
    },
    keepPreviousData: true,
  });

  const donations = data?.donations || [];
  const pagination = data?.pagination || { page: 1, totalPages: 1 };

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
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-6 text-center text-blue-700">
        Verified Donations
      </h1>

      {/* 🔍 Search + Sort Controls */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
        <input
          type="text"
          placeholder="Search by location..."
          className="input input-bordered w-full md:max-w-sm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="flex gap-4 items-center">
          <select
            className="select select-bordered"
            value={sortField}
            onChange={(e) => setSortField(e.target.value)}
          >
            <option value="createdAt">Newest</option>
            <option value="quantity">Quantity</option>
            <option value="pickupTime">Pickup Time</option>
          </select>

          <select
            className="select select-bordered"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </select>
        </div>
      </div>

      {/* 🧺 Donations Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {donations.map((donation) => (
          <div
            key={donation._id}
            className="border rounded-lg shadow hover:shadow-lg transition duration-300 flex flex-col"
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
              <p className="text-sm mb-1 truncate">
                <span className="font-medium">Restaurant: </span>
                {donation.restaurantName}
              </p>
              <p className="text-sm mb-1 truncate">
                <span className="font-medium">Location: </span>
                {donation.location}
              </p>
              <p className="text-sm mb-1 truncate">
                <span className="font-medium">Quantity: </span>
                {donation.quantity}
              </p>
              <span
                className={`inline-block px-3 py-1 mt-2 rounded-full text-xs font-semibold self-start ${
                  donation.donationStatus === "Available"
                    ? "bg-green-500 text-white"
                    : donation.donationStatus === "Requested"
                    ? "bg-yellow-500 text-white"
                    : donation.donationStatus === "Picked Up"
                    ? "bg-gray-500 text-white"
                    : "bg-blue-500 text-white"
                }`}
              >
                {donation.donationStatus}
              </span>
              <NavLink
                to={`/donations/${donation._id}`}
                className=" bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded text-center font-medium transition-colors duration-300 mt-4"
              >
                View Details
              </NavLink>
            </div>
          </div>
        ))}
      </div>

      {/* ⏩ Pagination */}
      <div className="flex justify-center mt-10 gap-4">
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
    </div>
  );
};

export default AllDonations;
