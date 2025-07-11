import React from "react";
import CountUp from "react-countup";
import { motion } from "framer-motion";

const statsData = [
  { id: 1, title: "Food Donated (kg)", value: 12345 },
  { id: 2, title: "Meals Saved", value: 25678 },
  { id: 3, title: "Charities Registered", value: 134 },
  { id: 4, title: "Restaurants Participated", value: 56 },
];

const storiesData = [
  {
    id: 1,
    name: "Hope Harvest",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    story:
      "Thanks to this platform, we rescued thousands of meals and helped families stay fed during difficult times.",
  },
  {
    id: 2,
    name: "GreenBite Alliance",
    photo: "https://randomuser.me/api/portraits/men/46.jpg",
    story:
      "Partnering with local restaurants has made a huge impact in reducing food waste and feeding people.",
  },
  {
    id: 3,
    name: "Nourish Neighbors",
    photo: "https://randomuser.me/api/portraits/women/68.jpg",
    story:
      "We love how easy it is to connect with donors and pick up food donations quickly to distribute.",
  },
];

const StatCard = ({ title, value }) => (
  <motion.div
    className=" rounded-lg shadow p-6 flex flex-col items-center"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.6, ease: "easeOut" }}
  >
    <CountUp
      start={0}
      end={value}
      duration={2.5}
      separator=","
      className="text-4xl font-extrabold text-blue-600"
    />
    <p className="mt-2 text-lg font-medium">{title}</p>
  </motion.div>
);

const StoryCard = ({ name, photo, story }) => (
  <motion.div
    className="p-6 rounded-lg shadow max-w-md mx-auto"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.6, ease: "easeOut" }}
  >
    <div className="flex items-center mb-4">
      <img
        src={photo}
        alt={name}
        className="w-14 h-14 rounded-full object-cover mr-4"
      />
      <h3 className="text-xl font-semibold ">{name}</h3>
    </div>
    <p className="">{story}</p>
  </motion.div>
);

const ImpactAndStories = () => {
  return (
    <div className="conteiner mx-auto px-4 space-y-20 py-12">
      {/* Impact Stats */}
      <motion.section
        className="impact-stats text-center py-12 rounded-lg"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl text-blue-700 font-bold mb-8 t">
          Our Impact So Far
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {statsData.map(({ id, title, value }) => (
            <StatCard key={id} title={title} value={value} />
          ))}
        </div>
      </motion.section>

      {/* Community Stories */}
      <motion.section
        className="community-stories  py-12 rounded-lg"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl text-blue-700 font-bold mb-10 text-center ">
          Community Success Stories
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {storiesData.map(({ id, name, photo, story }) => (
            <StoryCard key={id} name={name} photo={photo} story={story} />
          ))}
        </div>
      </motion.section>
    </div>
  );
};

export default ImpactAndStories;
