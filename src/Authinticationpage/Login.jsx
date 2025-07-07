// src/pages/Login.jsx
import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { AuthContext } from "../Auth/AuthProvider";
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import { FaEnvelope, FaGoogle, FaLock } from "react-icons/fa";
import Lottie from "lottie-react";
import loginAnimation from "../../public/loginAnimation.json";
import LoadingSpiner from "../Shared/LoadingSpiner";

const Login = () => {
  const navigate = useNavigate();
  const { handleEmailLogin, handleGoogleLogin, setUser, loading, setLoading } =
    useContext(AuthContext);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async ({ email, password }) => {
    setLoading(true);
    try {
      const res = await handleEmailLogin(email, password);
      const user = res.user;
      setUser(user);

      toast.success("Login successful!");
      navigate("/");
    } catch (error) {
      toast.error("Login failed: " + error.message);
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

      await axios
        .post(`${import.meta.env.VITE_API_URL}user`, userInfo)
        .catch((err) => {
          if (err.response?.status !== 409) {
            toast.error("DB error: " + err.message);
          }
        });

      toast.success("Google login successful!");
      navigate("/");
    } catch (error) {
      toast.error("Google login failed: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpiner />;

  return (
    <div className="min-h-screen flex flex-col-reverse md:flex-row justify-center items-center gap-10 px-4 py-10 bg-base-100">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className="w-full max-w-md"
      >
        <Lottie animationData={loginAnimation} loop />
      </motion.div>

      <motion.form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md bg-white dark:bg-gray-900 p-6 md:p-8 rounded-lg shadow-md"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="text-3xl font-bold text-center text-primary mb-6">
          Login
        </h2>

        {/* Email */}
        <div className="form-control mb-4">
          <label className="label">Email</label>
          <div className="relative">
            <input
              type="email"
              className="input input-bordered w-full pl-10"
              placeholder="you@example.com"
              {...register("email", { required: "Email is required" })}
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
              {...register("password", { required: "Password is required" })}
            />
            <FaLock className="absolute left-3 top-3.5 text-gray-400" />
          </div>
          {errors.password && (
            <p className="text-error">{errors.password.message}</p>
          )}
        </div>

        <button className="btn btn-primary w-full mb-4" disabled={isSubmitting}>
          {isSubmitting ? "Logging in..." : "Login"}
        </button>

        <button
          type="button"
          onClick={handleGoogle}
          className="btn btn-outline w-full flex items-center justify-center"
        >
          <FaGoogle className="mr-2" /> Login with Google
        </button>

        <p className="text-center text-sm mt-4">
          Don&apos;t have an account?{" "}
          <NavLink
            to="/register"
            className="text-primary underline font-semibold"
          >
            Register
          </NavLink>
        </p>
      </motion.form>
    </div>
  );
};

export default Login;
