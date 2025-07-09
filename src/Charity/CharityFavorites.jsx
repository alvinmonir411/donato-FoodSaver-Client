import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import { use } from "react";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import { AuthContext } from "../Auth/AuthProvider";
import LoadingSpiner from "../Shared/LoadingSpiner";

const CharityFavorites = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const { user } = use(AuthContext);
  const { data: favorites = [], isLoading } = useQuery({
    queryKey: ["favorites", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/favorites?email=${user?.email}`);
      return res.data;
    },
  });
  console.log(favorites);
  const { mutate: removeFavorite } = useMutation({
    mutationFn: async (donationId) => {
      await axiosSecure.delete(`/favorites/${donationId}`);
    },
    onSuccess: () => {
      toast.success("Removed from favorites");
      queryClient.invalidateQueries(["favorites"]);
    },
  });

  if (isLoading) return <LoadingSpiner />;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      {favorites?.map((donation) => (
        <div key={donation._id} className="border p-4 rounded shadow">
          <img
            src={donation.image}
            alt={donation.title}
            className="w-full h-40 object-cover rounded"
          />
          <h2 className="text-xl font-bold mt-2">{donation.title}</h2>
          <p>
            <strong>Restaurant:</strong> {donation.restaurantName}
          </p>
          <p>
            <strong>Location:</strong> {donation.location}
          </p>
          <p>
            <strong>Status:</strong> {donation.status}
          </p>
          <p>
            <strong>Quantity:</strong> {donation.quantity}
          </p>
          <div className="mt-2 flex gap-2">
            <Link
              to={`/donations/${donation._id}`}
              className="btn btn-sm btn-info"
            >
              Details
            </Link>
            <button
              onClick={() => removeFavorite(donation._id)}
              className="btn btn-sm btn-error"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CharityFavorites;
