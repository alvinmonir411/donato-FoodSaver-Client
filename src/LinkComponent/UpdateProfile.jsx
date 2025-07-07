import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify"; // Import React Toastify
import "react-toastify/dist/ReactToastify.css"; // Import Toastify CSS
import { getAuth, updateProfile } from "firebase/auth"; // Import Firebase methods

const UpdateProfile = () => {
  const axiosSecure = useAxiosSecure(); // Custom hook for axios with token verification

  const [name, setName] = useState(""); // State for the user's name
  const [photoUrl, setPhotoUrl] = useState(""); // State for the user's photo URL
  const [imageFile, setImageFile] = useState(null); // State for selected image file
  const [loading, setLoading] = useState(false); // State for loading indicator

  // Fetch the current user data when the component loads
  useEffect(() => {
    const loadUserData = async () => {
      try {
        const response = await axiosSecure.get("/api/user/me"); // Get user data from the backend
        const { name, photoUrl } = response.data; // Extract the name and photoUrl
        setName(name || ""); // Set the name and photo URL if they exist
        setPhotoUrl(photoUrl || "");
      } catch (error) {
        console.error("Error fetching user data", error); // Log any errors
      }
    };
    loadUserData();
  }, []);

  // Handle image file change
  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  // Handle form submission for updating profile
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form behavior
    setLoading(true); // Set loading to true

    try {
      let updatedPhotoUrl = photoUrl; // Set default photo URL to current one
      console.log(updatedPhotoUrl);

      if (imageFile) {
        // Upload image to ImgBB if a new image is selected
        const formData = new FormData();
        formData.append("image", imageFile);

        const response = await axios.post(
          "https://api.imgbb.com/1/upload", // ImgBB API endpoint
          formData,
          {
            params: {
              key: import.meta.env.VITE_IMGBB_API_KEY, // API Key should be in params
            },
          }
        );

        updatedPhotoUrl = response.data.data.url; // Get the URL of the uploaded image
      }

      // Send updated name and photo URL to the backend (MongoDB)
      await axiosSecure.put("/api/user/update", {
        name,
        photoUrl: updatedPhotoUrl,
      });

      // Now update the Firebase profile
      const auth = getAuth(); // Get Firebase authentication instance
      const user = auth.currentUser; // Get the current logged-in user

      if (user) {
        // Update Firebase Authentication profile
        await updateProfile(user, {
          displayName: name, // Update the display name in Firebase
          photoURL: updatedPhotoUrl, // Update the profile photo URL in Firebase
        });

        setLoading(false); // Set loading to false
        toast.success("Profile updated successfully!"); // Show success toast
      } else {
        setLoading(false); // Set loading to false if no user is logged in
        toast.error("No user is logged in."); // Show error toast
      }
    } catch (error) {
      setLoading(false); // Set loading to false
      console.error("Error updating profile", error); // Log any errors
      toast.error("Profile update failed!"); // Show error toast
    }
  };

  return (
    <motion.div
      className="max-w-lg mx-auto p-6 bg-white rounded-lg shadow-md space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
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
            onChange={(e) => setName(e.target.value)} // Update name state
            placeholder="Enter your name"
            required
            className="input input-bordered w-full text-lg"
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
            onChange={handleImageChange} // Handle image file change
            className="file-input file-input-bordered w-full"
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

        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={loading}
          className={`btn w-full mt-4 ${
            loading ? "btn-disabled" : "btn-primary"
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {loading ? "Updating..." : "Update Profile"}
        </motion.button>
      </form>

      {/* React Toastify Container */}
      <ToastContainer />
    </motion.div>
  );
};

export default UpdateProfile;
