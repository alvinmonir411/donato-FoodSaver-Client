// AddDonation.jsx
import React from "react";
import { useForm } from "react-hook-form";

const AddDonate = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("foodType", data.foodType);
    formData.append("quantity", data.quantity);
    formData.append("pickupTime", data.pickupTime);
    formData.append("restaurantName", data.restaurantName);
    formData.append("restaurantEmail", data.restaurantEmail);
    formData.append("location", data.location);
    formData.append("image", data.image[0]); // Image file

    // 🧠 Use mutation (Tanstack Query) or fetch/axios here
    console.log([...formData]); // Debugging

    // reset();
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
          <span className="text-red-500 text-sm">Title is required</span>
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
          <span className="text-red-500 text-sm">Select a food type</span>
        )}

        <input
          {...register("quantity", { required: true })}
          type="text"
          placeholder="Quantity (e.g. 10kg)"
          className="w-full p-2 border rounded"
        />
        {errors.quantity && (
          <span className="text-red-500 text-sm">Quantity is required</span>
        )}

        <input
          {...register("pickupTime", { required: true })}
          type="time"
          className="w-full p-2 border rounded"
        />
        {errors.pickupTime && (
          <span className="text-red-500 text-sm">Pickup time is required</span>
        )}

        <input
          {...register("restaurantName", { required: true })}
          placeholder="Restaurant Name"
          className="w-full p-2 border rounded"
        />
        {errors.restaurantName && (
          <span className="text-red-500 text-sm">
            Restaurant name is required
          </span>
        )}

        <input
          {...register("restaurantEmail", { required: true })}
          placeholder="Restaurant Email"
          type="email"
          className="w-full p-2 border rounded"
        />
        {errors.restaurantEmail && (
          <span className="text-red-500 text-sm">Email is required</span>
        )}

        <input
          {...register("location", { required: true })}
          placeholder="Location or Address"
          className="w-full p-2 border rounded"
        />
        {errors.location && (
          <span className="text-red-500 text-sm">Location is required</span>
        )}

        <input
          {...register("image", { required: true })}
          type="file"
          accept="image/*"
          className="w-full p-2 border rounded bg-white"
        />
        {errors.image && (
          <span className="text-red-500 text-sm">Image is required</span>
        )}

        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded font-semibold"
        >
          Submit Donation
        </button>
      </form>
    </div>
  );
};

export default AddDonate;
