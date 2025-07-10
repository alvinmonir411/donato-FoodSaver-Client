import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { AuthContext } from "../Auth/AuthProvider";
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import { FaUser, FaEnvelope, FaLock, FaGoogle } from "react-icons/fa";
import Lottie from "lottie-react";
import registerAnimation from "../../public/registerAnimation.json";
import LoadingSpiner from "../Shared/LoadingSpiner";

const RegisterPage = () => {
  const navigate = useNavigate();
  const {
    handleloginwitheamil,
    handleGoogleLogin,
    setUser,
    loading,
    setLoading,
  } = useContext(AuthContext);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async ({ name, email, password }) => {
    console.log(name, email, password);
    setLoading(true);
    console.log(handleloginwitheamil);
    try {
      const res = await handleloginwitheamil(email, password, name);

      const user = res.user;
      setUser(user);
      console.log(user);
      const userInfo = {
        name,
        email,
        uid: user.uid,
        role: "user",
        created_at: new Date().toISOString(),
      };

      await axios.post(`${import.meta.env.VITE_API_URL}user`, userInfo);
      toast.success("Registration successful!");
      navigate("/");
    } catch (error) {
      toast.error("Registration failed: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    try {
      const res = await handleGoogleLogin();
      const user = res.user;
      setUser(user);

      const userInfo = {
        name: user.displayName || "Google User",
        email: user.email,
        uid: user.uid,
        role: "user",
        created_at: new Date().toISOString(),
      };

      await axios.post(`${import.meta.env.VITE_API_URL}user`, userInfo);
      toast.success("Google registration successful!");
      navigate("/");
    } catch (error) {
      toast.error("Google registration failed: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpiner />;

  return (
    <div className="min-h-screen flex flex-col md:flex-row justify-center items-center gap-10 px-4 py-10 bg-base-100">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className="w-full max-w-md"
      >
        <Lottie animationData={registerAnimation} loop />
      </motion.div>

      <motion.form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md bg-white dark:bg-gray-900 p-6 md:p-8 rounded-lg shadow-md"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="text-3xl font-bold text-center text-primary mb-6">
          Register
        </h2>

        {/* Name */}
        <div className="form-control mb-4">
          <label className="label">Full Name</label>
          <div className="relative">
            <input
              type="text"
              className="input input-bordered w-full pl-10"
              placeholder="Your name"
              {...register("name", { required: "Name is required" })}
            />
            <FaUser className="absolute left-3 top-3.5 text-gray-400" />
          </div>
          {errors.name && <p className="text-error">{errors.name.message}</p>}
        </div>

        {/* Email */}
        <div className="form-control mb-4">
          <label className="label">Email</label>
          <div className="relative">
            <input
              type="email"
              className="input input-bordered w-full pl-10"
              placeholder="email@example.com"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
                  message: "Invalid email",
                },
              })}
            />
            <FaEnvelope className="absolute left-3 top-3.5 text-gray-400" />
          </div>
          {errors.email && <p className="text-error">{errors.email.message}</p>}
        </div>

        {/* Password */}
        <div className="form-control mb-6">
          <label className="label">Password</label>
          <div className="relative">
            <input
              type="password"
              className="input input-bordered w-full pl-10"
              placeholder="********"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "At least 6 characters" },
              })}
            />
            <FaLock className="absolute left-3 top-3.5 text-gray-400" />
          </div>
          {errors.password && (
            <p className="text-error">{errors.password.message}</p>
          )}
        </div>

        <button className="btn btn-primary w-full mb-4" disabled={isSubmitting}>
          {isSubmitting ? "Registering..." : "Register"}
        </button>

        <button
          type="button"
          onClick={handleGoogle}
          className="btn btn-outline w-full mb-4 flex items-center justify-center"
        >
          <FaGoogle className="mr-2" /> Register with Google
        </button>

        <p className="text-sm text-center">
          Already have an account?{" "}
          <NavLink to="/login" className="text-primary underline">
            Login
          </NavLink>
        </p>
      </motion.form>
    </div>
  );
};

export default RegisterPage;
