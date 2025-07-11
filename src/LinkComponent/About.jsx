import React from "react";
import { motion } from "framer-motion";
import CountUp from "react-countup";

const About = () => {
  return (
    <div className="min-h-screen py-16 px-6 md:px-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center max-w-3xl mx-auto mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-blue-700 mb-4">
          About Donato
        </h1>
        <p className="text-lg ">
          Donato is a community-driven food waste reduction platform where
          restaurants donate surplus food and verified charities collect and
          distribute it to those in need. Our mission is to reduce waste, fight
          hunger, and create a more sustainable world.
        </p>
      </motion.div>

      {/* Mission */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
        className=" rounded-lg shadow p-8 max-w-4xl mx-auto mb-12"
      >
        <h2 className="text-2xl font-bold text-blue-600 mb-4 text-center">
          🌱 Our Mission
        </h2>
        <p className=" text-center">
          Donato connects food donors and charities to minimize food waste and
          ensure quality meals reach people who need them the most. Through
          smart logistics and real-time systems, we’re reshaping how food flows
          across communities.
        </p>
      </motion.div>

      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center max-w-6xl mx-auto"
      >
        {[
          { label: "Food Donated (kg)", value: 1500 },
          { label: "Charity Partners", value: 85 },
          { label: "Happy Meals Served", value: 3200 },
          { label: "Donors Registered", value: 120 },
        ].map((item, i) => (
          <div
            key={i}
            className=" p-6 rounded shadow hover:shadow-md transition"
          >
            <h3 className="text-3xl font-bold text-blue-600 mb-2">
              <CountUp end={item.value} duration={2} />+
            </h3>
            <p className=" font-medium">{item.label}</p>
          </div>
        ))}
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        viewport={{ once: true }}
        className="text-center mt-20"
      >
        <h2 className="text-3xl font-bold text-blue-700 mb-4">
          Ready to Make an Impact?
        </h2>
        <p className=" mb-6">
          Whether you're a restaurant, donor, or charity, join Donato and be
          part of the food-saving revolution.
        </p>
        <a
          href="/register"
          className="btn btn-success px-8 text-white font-semibold"
        >
          Get Started
        </a>
      </motion.div>
    </div>
  );
};

export default About;
