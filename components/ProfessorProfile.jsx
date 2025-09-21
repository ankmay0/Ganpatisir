
"use client";

import { motion } from "framer-motion";

const professorData = {
  username: "panda_sir",
  name: "Prof. Ganapati Panda (G. Panda)",
  institute: "C V Raman Global University-Odisha",
  email: "Verified email at cgu-odisha.ac.in",
  image: "https://ganapatipanda.in/images/dr_ganapati_sir.jpg",
  stats: {
    citations: 15577,
    hIndex: 60,
    i10Index: 235,
    citations5y: 6258,
    hIndex5y: 38,
    i10Index5y: 143,
  },
  researchFocus: [
    "Signal Processing",
    "Machine Learning",
    "Neural Networks",
    "Data Mining",
    "Pattern Recognition",
  ],
};

export default function ProfessorProfile() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white shadow-lg rounded-xl p-6 sm:p-8"
        >
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
            <div className="flex items-center gap-4">
              <img
                src={professorData.image}
                alt={professorData.name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover shadow-md"
              />
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                  {professorData.name}
                </h2>
                <p className="text-gray-500">{professorData.institute}</p>
                <p className="text-gray-400 text-sm mt-1">{professorData.email}</p>
              </div>
            </div>
            <span className="mt-4 sm:mt-0 inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium text-sm">
              @{professorData.username}
            </span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
            {[
              { value: professorData.stats.citations, label: "Citations" },
              { value: professorData.stats.hIndex, label: "h-index" },
              { value: professorData.stats.i10Index, label: "i10-index" },
              { value: professorData.stats.citations5y, label: "Citations (5y)" },
              { value: professorData.stats.hIndex5y, label: "h-index (5y)" },
              { value: professorData.stats.i10Index5y, label: "i10-index (5y)" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-100 rounded-lg p-4 text-center"
              >
                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                <p className="text-gray-500 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Research Focus */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Research Focus</h3>
            <div className="flex flex-wrap gap-2">
              {professorData.researchFocus.map((topic, index) => (
                <motion.span
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full"
                >
                  {topic}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
