import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Lottie from "lottie-react";
import NotFoundAnimation from "../../public/NotFoundAnimation.json";

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-base-200">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full"
      >
        <Lottie
          animationData={NotFoundAnimation}
          loop
          className="w-full h-72"
        />

        <h1 className="text-4xl font-bold text-center text-primary mt-4">
          404 - Page Not Found
        </h1>
        <p className="text-center text-gray-500 mt-2">
          Oops! The page you're looking for doesn't exist.
        </p>

        <div className="text-center mt-6">
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFoundPage;
