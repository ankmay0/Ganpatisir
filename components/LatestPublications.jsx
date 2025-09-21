// components/LatestPublications.jsx
"use client";
import { motion } from "framer-motion";

const publications = [
  // ... same publications array
];

export default function LatestPublications() {
  return (
    <section className=" bg-gray-50">
      <div className="max-w-5xl mx-auto px-4">
        {/* Publication Cards */}
        <div className="flex flex-col gap-6">
          {publications.map((pub, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-1">
                {pub.title}
              </h3>
              <p className="text-gray-600 text-sm sm:text-base mb-1">
                {pub.authors}
              </p>
              <p className="text-gray-500 text-sm sm:text-base mb-2">
                {pub.journal}
              </p>
              <div className="flex justify-between items-center text-gray-700 text-sm sm:text-base font-medium mt-2">
                <span>{pub.year}</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs sm:text-sm">
                  {pub.citations} citations
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
