"use client";

import React from "react";
import { motion } from "framer-motion";

const Page = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-6 py-12">
      {/* Main Div */}
      <motion.div
        className="flex flex-col md:flex-row items-center bg-white shadow-xl rounded-2xl overflow-hidden max-w-5xl w-full"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Left */}
        <motion.div
          className="w-full md:w-1/2"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <img
            src="https://ganapatipanda.in/images/gallery/1.png"
            alt="Prof. Ganapati Panda"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Right */}
        <motion.div
          className="w-full md:w-1/2 p-6 md:p-10 text-center md:text-left"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Prof. Ganapati Panda
          </h1>
          <p className="text-lg text-gray-700 mb-2">
            Research Advisor, CGU, Odisha
          </p>
          <p className="text-lg text-gray-700 mb-6">
            Former Deputy Director of IIT, Bhubaneswar
          </p>

          <motion.img
            src="https://ganapatipanda.in/images/experience_badge.png"
            alt="award"
            className="mx-auto md:mx-0 w-40 md:w-48"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 200 }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Page;
