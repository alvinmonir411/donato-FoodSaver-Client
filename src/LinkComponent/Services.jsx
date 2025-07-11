import React from "react";
import { motion } from "framer-motion";

const services = [
  {
    title: "Food Donation Management",
    description:
      "Restaurants can easily list surplus food items to donate with pickup time and quantity details.",
    icon: "🍱",
  },
  {
    title: "Charity Access",
    description:
      "Verified charities can browse available donations and request pickups directly from the platform.",
    icon: "🏥",
  },
  {
    title: "Secure Role Request",
    description:
      "Users can request to become a charity role by paying a one-time secure fee using Stripe.",
    icon: "🔐",
  },
  {
    title: "Review System",
    description:
      "Donors and charities can leave feedback after successful donations to ensure trust and transparency.",
    icon: "⭐",
  },
  {
    title: "Donation Tracking",
    description:
      "Track the donation status from 'Available' to 'Requested' to 'Picked Up' with real-time updates.",
    icon: "📦",
  },
  {
    title: "Dashboard Insights",
    description:
      "Admins, restaurants, and charities have dedicated dashboards with analytics, stats, and activity logs.",
    icon: "📊",
  },
];

const Services = () => {
  return (
    <div className="min-h-screen px-6 py-16 md:px-20">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-blue-700 mb-4">
          Our Services
        </h1>
        <p className=" text-lg max-w-2xl mx-auto">
          Donato offers streamlined features to connect restaurants with
          verified charities, reduce food waste, and uplift communities across
          Bangladesh.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className=" p-6 border rounded-lg shadow hover:shadow-md transition text-center"
          >
            <div className="text-4xl mb-3">{service.icon}</div>
            <h3 className="text-xl font-semibold text-blue-700 mb-2">
              {service.title}
            </h3>
            <p className="">{service.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Services;
