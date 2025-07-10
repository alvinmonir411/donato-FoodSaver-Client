import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { useContext } from "react";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import { AuthContext } from "../Auth/AuthProvider";
import LoadingSpiner from "../Shared/LoadingSpiner";

const CharityFavorites = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const { user } = useContext(AuthContext);

  const { data: favorites = [], isLoading } = useQuery({
    queryKey: ["favorites", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/favorites?email=${user.email}`);
      return res.data; // Array of donations with favoriteId
    },
  });

  const { mutate: removeFavorite } = useMutation({
    mutationFn: async (favoriteId) => {
      await axiosSecure.delete(`/favorites/${favoriteId}`);
    },
    onSuccess: () => {
      toast.success("Removed from favorites");
      queryClient.invalidateQueries(["favorites"]);
    },
    onError: () => {
      toast.error("Failed to remove favorite");
    },
  });

  if (isLoading) return <LoadingSpiner />;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">❤️ My Favorites</h2>

      {favorites.length === 0 ? (
        <p className="text-center text-gray-500">You have no favorites yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((donation) => (
            <div
              key={donation._id}
              className="border rounded-lg p-4 shadow-md bg-white"
            >
              <img
                src={donation.image}
                alt={donation.title}
                className="w-full h-40 object-cover rounded-md"
              />
              <h2 className="text-lg font-semibold mt-2">{donation.title}</h2>
              <p>
                <strong>Restaurant:</strong> {donation.restaurantName}
              </p>
              <p>
                <strong>Location:</strong> {donation.location}
              </p>
              <p>
                <strong>Status:</strong>{" "}
                <span
                  className={`badge ${
                    donation.status === "Verified"
                      ? "badge-success"
                      : donation.status === "Rejected"
                      ? "badge-error"
                      : "badge-warning"
                  }`}
                >
                  {donation.status}
                </span>
              </p>
              <p>
                <strong>Quantity:</strong> {donation.quantity}
              </p>

              <div className="mt-3 flex gap-3">
                <Link
                  to={`/donations/${donation._id}`}
                  className="btn btn-sm btn-info"
                >
                  View Details
                </Link>
                <button
                  onClick={() => removeFavorite(donation.favoriteId)}
                  className="btn btn-sm btn-error"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CharityFavorites;
