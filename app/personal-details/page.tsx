"use client"; // <--- ADD THIS LINE AT THE VERY TOP

import React from 'react';
import { motion } from 'framer-motion';
import BiographySections from '@/components/BiographySections';

// A reusable variant for fade-in-up animation
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: 'easeInOut' },
};

const PersonalDetailsPage = () => { // Renamed for clarity, as it's a "page"
  const academicJourney = [
    {
      year: '1984-1987',
      title: 'Post-Doctoral Work',
      field: 'Adaptive Signal Processing',
      institution: 'University of Edinburgh, UK',
    },
    {
      year: '1982',
      title: 'PhD',
      field: 'Digital Signal Processing',
      institution: 'IIT Kharagpur',
    },
    {
      year: '1977',
      title: 'M.Sc. Engineering',
      field: 'Communication Systems',
      institution: 'Sambalpur University',
    },
    {
      year: '1971',
      title: 'B.Sc. Engineering',
      field: 'Electrical Engineering',
      institution: 'UCE, Burla, Sambalpur University',
    },
  ];

  return (
    <div className="bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 min-h-screen p-4 sm:p-8 font-sans mt-6">
      <motion.div
        className="max-w-7xl mx-auto"
        initial="initial"
        animate="animate"
        variants={{
          animate: {
            transition: {
              staggerChildren: 0.2,
            },
          },
        }}
      >
        {/* Header */}
        <motion.header variants={fadeInUp} className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-blue-600 dark:text-blue-400">
            Prof. Ganapati Panda
          </h1>
         
        </motion.header>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left Column: Basic Information */}
          <motion.div variants={fadeInUp} className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 h-full">
              <h2 className="text-2xl font-semibold mb-6 border-b-2 border-blue-200 dark:border-gray-700 pb-2">
                Basic Information 👤
              </h2>
              <div className="space-y-4 text-gray-700 dark:text-gray-300">
                <div>
                  <strong className="block text-blue-600 dark:text-blue-400">Full Name</strong>
                  <p>Prof. Ganapati Panda</p>
                </div>
                <div>
                  <strong className="block text-blue-600 dark:text-blue-400">Born</strong>
                  <p>July 24, 1948 in Tali Tamparsara, Bargarh, Sambalpur</p>
                </div>
                <div>
                  <strong className="block text-blue-600 dark:text-blue-400">Schooling</strong>
                  <p>Larambha High School, Sambalpur</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Academic Journey */}
          <motion.div variants={fadeInUp} className="lg:col-span-3">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 h-full">
              <h2 className="text-2xl font-semibold mb-6 border-b-2 border-blue-200 dark:border-gray-700 pb-2">
                Academic Journey 🎓
              </h2>
              <div className="relative border-l-2 border-blue-300 dark:border-gray-600 pl-8 space-y-8">
                <div className="absolute top-0 -left-[2px] w-0.5 h-full bg-blue-500"></div>
                
                {academicJourney.map((item, index) => (
                  <motion.div
                    key={index}
                    className="relative"
                    custom={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="absolute -left-[38px] top-1 w-6 h-6 bg-white dark:bg-gray-800 border-4 border-blue-500 rounded-full"></div>
                    <p className="font-mono text-sm text-blue-600 dark:text-blue-400 mb-1">{item.year}</p>
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p className="text-md text-gray-600 dark:text-gray-400">{item.field}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-500">{item.institution}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
      <BiographySections/>
    </div>
  );
};

export default PersonalDetailsPage;