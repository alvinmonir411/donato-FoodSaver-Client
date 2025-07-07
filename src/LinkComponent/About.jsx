import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className=" min-h-screen py-16 px-6 md:px-20 ">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
          About ZapShift
        </h1>
        <p className="text-lg ">
          ZapShift is a next-generation parcel delivery platform designed for
          businesses and individuals who need reliability, speed, and control
          over logistics. We are here to redefine how Bangladesh delivers.
        </p>
      </motion.div>

      {/* Features */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto text-center"
      >
        <div className="p-6 border rounded-lg shadow hover:shadow-md transition">
          <h3 className="text-xl font-semibold text-primary mb-2">
            ⚡ Fast Delivery
          </h3>
          <p className="">
            Same-day pickup and lightning-speed delivery powered by tech and
            trained couriers.
          </p>
        </div>
        <div className="p-6 border rounded-lg shadow hover:shadow-md transition">
          <h3 className="text-xl font-semibold text-primary mb-2">
            📍 Real-Time Tracking
          </h3>
          <p className="">
            Live map view and SMS updates help customers stay informed at every
            step.
          </p>
        </div>
        <div className="p-6 border rounded-lg shadow hover:shadow-md transition">
          <h3 className="text-xl font-semibold text-primary mb-2">
            🔐 Secure & Verified
          </h3>
          <p className="">
            We verify every delivery digitally — no lost packages, no guesswork.
          </p>
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-center mt-20"
      >
        <h2 className="text-3xl font-bold text-primary mb-4">
          Join the Future of Delivery
        </h2>
        <p className=" mb-6">
          Sign up today and see why businesses across Bangladesh choose
          ZapShift.
        </p>
        <a href="/" className="btn btn-primary px-8 text-white font-semibold">
          Get Started
        </a>
      </motion.div>
    </div>
  );
};

export default About;
