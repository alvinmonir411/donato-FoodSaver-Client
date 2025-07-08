import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { getAuth, updateProfile } from "firebase/auth";

const UpdateProfile = ({ onClose }) => {
  const axiosSecure = useAxiosSecure();

  const [name, setName] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch the current user data when the component loads
  useEffect(() => {
    const loadUserData = async () => {
      try {
        const response = await axiosSecure.get("/api/user/me");
        const { name, photoUrl } = response.data;
        setName(name || "");
        setPhotoUrl(photoUrl || "");
      } catch (error) {
        console.error("Error fetching user data", error);
      }
    };
    loadUserData();
  }, [axiosSecure]);

  // Handle image file change
  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let updatedPhotoUrl = photoUrl; // default to existing photoUrl

      if (imageFile) {
        const formData = new FormData();
        formData.append("image", imageFile);

        const response = await axios.post(
          "https://api.imgbb.com/1/upload",
          formData,
          {
            params: {
              key: import.meta.env.VITE_IMGBB_API_KEY,
            },
          }
        );

        updatedPhotoUrl = response.data.data.url;
      }

      // Update user info in your backend
      await axiosSecure.put("/api/user/update", {
        name,
        photoUrl: updatedPhotoUrl,
      });

      // Update Firebase profile
      const auth = getAuth();
      const user = auth.currentUser;

      if (user) {
        await updateProfile(user, {
          displayName: name,
          photoURL: updatedPhotoUrl,
        });

        toast.success("Profile updated successfully!");
        setLoading(false);
        if (onClose) onClose(); // Close modal on success
      } else {
        setLoading(false);
        toast.error("No user is logged in.");
      }
    } catch (error) {
      setLoading(false);
      console.error("Error updating profile", error);
      toast.error("Profile update failed!");
    }
  };

  return (
    <motion.div
      className="max-w-lg mx-auto p-6 bg-white rounded-lg shadow-md space-y-6"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
    >
      <h2 className="text-3xl font-semibold text-center text-gray-700">
        Update Profile
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name Input */}
        <div className="form-control">
          <label htmlFor="name" className="label text-lg font-medium">
            Name:
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            required
            className="input input-bordered w-full text-lg"
            disabled={loading}
          />
        </div>

        {/* Profile Photo Input */}
        <div className="form-control">
          <label htmlFor="photo" className="label text-lg font-medium">
            Profile Photo:
          </label>
          <input
            id="photo"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="file-input file-input-bordered w-full"
            disabled={loading}
          />
        </div>

        {/* Selected Image Preview */}
        {imageFile && (
          <div className="mt-2">
            <p className="text-sm text-gray-500">
              Selected file: {imageFile.name}
            </p>
          </div>
        )}

        {/* Buttons */}
        <div className="flex justify-between pt-4 gap-4">
          <button
            type="button"
            onClick={() => onClose && onClose()}
            className="btn btn-outline flex-1"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className={`btn btn-primary flex-1 ${
              loading ? "btn-disabled" : ""
            }`}
          >
            {loading ? "Updating..." : "Update Profile"}
          </button>
        </div>
      </form>

      {/* React Toastify Container */}
      <ToastContainer />
    </motion.div>
  );
};

export default UpdateProfile;
