import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useQuery, useMutation } from "@tanstack/react-query";

import { toast } from "react-toastify";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import LoadingSpiner from "../Shared/LoadingSpiner";

const imgbbApiKey = import.meta.env.VITE_IMGBB_API_KEY;

const UpdateDonation = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  const [oldImage, setOldImage] = useState("");

  const watchImage = watch("image");

  const {
    data: donationData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["donation", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`donations/${id}`);
      return res.data;
    },
  });

  // Pre-fill form fields when data is loaded
  useEffect(() => {
    if (donationData) {
      reset(donationData);
      setOldImage(donationData.image);
    }
  }, [donationData, reset]);

  const updateMutation = useMutation({
    mutationFn: async (updatedData) => {
      // Prepare payload
      const payload = { ...updatedData };
      delete payload._id;
      delete payload.status;

      // If new image is uploaded, upload it to imgbb
      if (watchImage && watchImage.length > 0) {
        const imageFile = watchImage[0];
        const formData = new FormData();
        formData.append("image", imageFile);

        // Upload to imgbb
        const imgbbResponse = await fetch(
          `https://api.imgbb.com/1/upload?key=${imgbbApiKey}`,
          {
            method: "POST",
            body: formData,
          }
        );

        const imgbbResult = await imgbbResponse.json();

        if (!imgbbResult.success) {
          throw new Error("Image upload failed");
        }

        // Replace image URL with the uploaded one
        payload.image = imgbbResult.data.url;
      } else {
        // If no new image uploaded, keep old image URL
        payload.image = oldImage;
      }

      const res = await axiosSecure.put(`donations/${id}`, payload);
      return res.data;
    },
    onSuccess: () => {
      toast.success("Donation updated successfully!");
      navigate("/dashboard/my-donations");
    },
    onError: (error) => {
      toast.error("Failed to update donation: " + error.message);
    },
  });

  const onSubmit = (data) => {
    updateMutation.mutate(data);
  };

  if (isLoading) return <LoadingSpiner />;
  if (error) return <p>Failed to load donation data.</p>;

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow rounded-lg">
      <h2 className="text-2xl font-semibold text-center text-blue-500 mb-6">
        Update Donation
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          {...register("title", { required: "Title is required" })}
          placeholder="Donation Title"
          className="w-full p-2 border rounded"
        />
        {errors.title && (
          <span className="text-red-500 text-sm">{errors.title.message}</span>
        )}

        <select
          {...register("foodType", { required: "Select a food type" })}
          className="w-full p-2 border rounded"
        >
          <option value="">Select Food Type</option>
          <option value="Bakery">Bakery</option>
          <option value="Produce">Produce</option>
          <option value="Dairy">Dairy</option>
          <option value="Cooked Meals">Cooked Meals</option>
        </select>
        {errors.foodType && (
          <span className="text-red-500 text-sm">
            {errors.foodType.message}
          </span>
        )}

        <input
          {...register("quantity", { required: "Quantity is required" })}
          type="text"
          placeholder="Quantity (e.g. 10kg)"
          className="w-full p-2 border rounded"
        />
        {errors.quantity && (
          <span className="text-red-500 text-sm">
            {errors.quantity.message}
          </span>
        )}

        <input
          {...register("pickupTime", { required: "Pickup time is required" })}
          type="time"
          className="w-full p-2 border rounded"
        />
        {errors.pickupTime && (
          <span className="text-red-500 text-sm">
            {errors.pickupTime.message}
          </span>
        )}

        <input
          {...register("restaurantName", {
            required: "Restaurant name is required",
          })}
          placeholder="Restaurant Name"
          className="w-full p-2 border rounded"
        />
        {errors.restaurantName && (
          <span className="text-red-500 text-sm">
            {errors.restaurantName.message}
          </span>
        )}

        <input
          {...register("restaurantEmail", { required: "Email is required" })}
          placeholder="Restaurant Email"
          type="email"
          className="w-full p-2 border rounded bg-gray-100"
          readOnly
        />
        {errors.restaurantEmail && (
          <span className="text-red-500 text-sm">
            {errors.restaurantEmail.message}
          </span>
        )}

        <input
          {...register("location", { required: "Location is required" })}
          placeholder="Location or Address"
          className="w-full p-2 border rounded"
        />
        {errors.location && (
          <span className="text-red-500 text-sm">
            {errors.location.message}
          </span>
        )}

        {/* Show current image */}
        <div>
          <p className="mb-1 font-semibold">Current Image:</p>
          {oldImage && (
            <img
              src={oldImage}
              alt="Current donation"
              className="w-24 h-24 object-cover rounded mb-2"
            />
          )}
        </div>

        <input
          {...register("image")}
          type="file"
          accept="image/*"
          className="w-full p-2 border rounded bg-white"
        />
        <small className="text-gray-500">
          Upload a new image to replace the current one.
        </small>

        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded font-semibold"
          disabled={updateMutation.isLoading}
        >
          {updateMutation.isLoading ? "Updating..." : "Update Donation"}
        </button>
      </form>
    </div>
  );
};

export default UpdateDonation;
