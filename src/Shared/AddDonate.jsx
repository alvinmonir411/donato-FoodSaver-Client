import React, { useState, useContext } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import { AuthContext } from "../Auth/AuthProvider";

const AddDonate = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();
  const imgbbApiKey = import.meta.env.VITE_IMGBB_API_KEY;
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data) => {
    setIsLoading(true);

    const imageFile = data.image[0];
    const formData = new FormData();
    formData.append("image", imageFile);
    const imgbbUrl = `https://api.imgbb.com/1/upload?key=${imgbbApiKey}`;

    try {
      const imgbbRes = await fetch(imgbbUrl, {
        method: "POST",
        body: formData,
      });
      const imgbbData = await imgbbRes.json();

      if (imgbbData.success) {
        const imageUrl = imgbbData.data.display_url;

        const donation = {
          title: data.title,
          foodType: data.foodType,
          quantity: data.quantity,
          pickupTime: data.pickupTime,
          restaurantName: user.displayName,
          restaurantEmail: user.email,
          location: data.location,
          image: imageUrl,
          status: "Pending", // Pending until admin verifies
          isVerified: "Pending",
          createdAt: new Date(),
        };

        const res = await axiosSecure.post("/donations", donation);

        if (res.data?.insertedId) {
          toast.success("Donation submitted and awaiting approval!");
          reset();
        } else {
          toast.error("Failed to submit donation.");
        }
      } else {
        toast.error("Image upload failed!");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow rounded-lg">
      <h2 className="text-2xl font-semibold text-center text-blue-500 mb-6">
        Add Surplus Food Donation
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          {...register("title", { required: true })}
          placeholder="Donation Title"
          className="w-full p-2 border rounded"
        />
        {errors.title && (
          <span className="text-red-500">Title is required</span>
        )}

        <select
          {...register("foodType", { required: true })}
          className="w-full p-2 border rounded"
        >
          <option value="">Select Food Type</option>
          <option value="Bakery">Bakery</option>
          <option value="Produce">Produce</option>
          <option value="Dairy">Dairy</option>
          <option value="Cooked Meals">Cooked Meals</option>
        </select>
        {errors.foodType && (
          <span className="text-red-500">Select a food type</span>
        )}

        <input
          {...register("quantity", { required: true })}
          type="text"
          placeholder="Quantity (e.g. 10kg)"
          className="w-full p-2 border rounded"
        />
        {errors.quantity && (
          <span className="text-red-500">Quantity is required</span>
        )}

        <input
          {...register("pickupTime", { required: true })}
          type="time"
          className="w-full p-2 border rounded"
        />
        {errors.pickupTime && (
          <span className="text-red-500">Pickup time is required</span>
        )}

        <input
          {...register("location", { required: true })}
          placeholder="Location or Address"
          className="w-full p-2 border rounded"
        />
        {errors.location && (
          <span className="text-red-500">Location is required</span>
        )}

        <input
          {...register("image", { required: true })}
          type="file"
          accept="image/*"
          className="file-input file-input-bordered w-full"
        />
        {errors.image && (
          <span className="text-red-500">Image is required</span>
        )}

        <div>
          <label className="font-semibold">Restaurant Name</label>
          <input
            type="text"
            value={user?.displayName || ""}
            readOnly
            className="w-full p-2 border rounded bg-gray-100 cursor-not-allowed"
          />
        </div>

        <div>
          <label className="font-semibold">Restaurant Email</label>
          <input
            type="email"
            value={user?.email || ""}
            readOnly
            className="w-full p-2 border rounded bg-gray-100 cursor-not-allowed"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full btn btn-primary text-white"
        >
          {isLoading ? (
            <span className="loading loading-spinner"></span>
          ) : (
            "Submit Donation"
          )}
        </button>
      </form>
    </div>
  );
};

export default AddDonate;
