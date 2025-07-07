import React from "react";
import {
  FaEnvelope,
  FaPhone,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

const ContactPage = () => {
  return (
    <div className="min-h-screen px-6 py-12 flex flex-col items-center text-white">
      <h1 className="text-3xl md:text-4xl font-bold mb-2 text-blue-500 border-b-4 border-blue-500 pb-2">
        Get in Touch
      </h1>
      <p className="mb-10 text-center max-w-xl text-gray-300">
        Feel free to reach out to me for any questions or opportunities!
      </p>

      <div className="flex flex-col lg:flex-row gap-8 max-w-6xl w-full">
        {/* Left - Contact Info */}
        <div className="flex flex-col gap-6 lg:w-1/2">
          {/* Email */}
          <div className="border rounded-md p-5 flex items-center gap-4">
            <FaEnvelope className="text-blue-500 text-xl flex-shrink-0" />
            <div>
              <p className="font-semibold">Email</p>
              <p className="text-gray-400">alvinmonir411@gmail.com</p>
            </div>
          </div>

          {/* Phone */}
          <div className="border rounded-md p-5 flex items-center gap-4">
            <FaPhone className="text-blue-500 text-xl flex-shrink-0" />
            <div>
              <p className="font-semibold">Phone</p>
              <p className="text-gray-400">+880 19799-15165</p>
            </div>
          </div>

          {/* WhatsApp */}
          <div className="border rounded-md p-5 flex items-center gap-4">
            <FaWhatsapp className="text-blue-500 text-xl flex-shrink-0" />
            <div>
              <p className="font-semibold">WhatsApp</p>
              <p className="text-gray-400">+880 19799-15165</p>
            </div>
          </div>

          {/* Location */}
          <div className="border rounded-md p-5 flex items-center gap-4">
            <FaMapMarkerAlt className="text-blue-500 text-xl flex-shrink-0" />
            <div>
              <p className="font-semibold">Location</p>
              <p className="text-gray-400">Dhaka, Bangladesh</p>
            </div>
          </div>
        </div>

        {/* Right - Contact Form */}
        <form className="border rounded-md p-8 flex flex-col gap-5 lg:w-1/2">
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="flex-1 bg-transparent border border-gray-600 rounded-md p-3 placeholder-gray-400 text-white focus:outline-none focus:border-blue-500"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              className="flex-1 bg-transparent border border-gray-600 rounded-md p-3 placeholder-gray-400 text-white focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <input
            type="text"
            placeholder="Subject"
            className="bg-transparent border border-gray-600 rounded-md p-3 placeholder-gray-400 text-white focus:outline-none focus:border-blue-500"
            required
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="bg-transparent border border-gray-600 rounded-md p-3 placeholder-gray-400 text-white focus:outline-none focus:border-blue-500 resize-none"
            required
          ></textarea>

          <button
            type="submit"
            className="self-end bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-md flex items-center gap-2 shadow-md transition"
          >
            Send Message <FaPaperPlane />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;
