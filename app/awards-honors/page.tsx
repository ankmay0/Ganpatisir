"use client";
import React from "react";
import { motion } from "framer-motion";

const awards = [
  {
    year: "2025",
    title: "Research.com Recognition",
    description:
      "Prof. Ganapati Panda appeared in the list of Best Scientist in Electronics & Electrical Engineering and Computer Science Engineering of India with National Ranks 19 and 26 (D-index 49 and 55). Released by Research.com on 10th April 2025. He is the only computer scientist from Odisha on the list.",
  },
  {
    year: "2024",
    title: "Vidyasagar Award",
  },
  {
    year: "2024",
    title: "Research Gate Award",
  },
  {
    year: "2024",
    title:
      "Fellow of National Academy of Engineering (FNAE), Fellow of the National Academy of Science, India (FNASc), Fellow of (AAIA)",
  },
  {
    year: "2022",
    title: "Member of Technology Advisory Board",
    description:
      "Centre for Development of Telematics (C-DOT), Govt. of India",
  },
  {
    year: "2021",
    title: "Senior Scientist Award",
    description: "Odisha Bigyan Academy",
  },
  {
    year: "2021-2024",
    title: "Top 2% Scientist of the World",
    description: "Listed by Stanford University (2021, 2022, 2023, 2024)",
  },
  {
    year: "2021",
    title: "Life Time Achievement Award",
    description: "Ravenshaw University",
  },
  {
    year: "2019-20",
    title: "AICTE-Margadarshak & AICTE-INAE Distinguished Visiting Professorship",
  },
  {
    year: "2017",
    title: "Outstanding Teacher Award",
    description: "Indian National Academy of Engineering (INAE)",
  },
  {
    year: "2012",
    title: "Fellow of Institute of Engineering and Technology (UK)",
  },
  {
    year: "2012",
    title: "Biju Patnaik Award for Scientific Excellence",
    description: "Dept. of Science Technology, Govt. of Odisha",
  },
  {
    year: "2003-04",
    title: "J. C. Bose Memorial Gold Medals",
    description: "IETE, India for best research papers",
  },
  {
    year: "2003",
    title: "Fellow of Indian National Academy of Science (FNASc.)",
    description:
      "For distinguished contribution to Digital Signal Processing and Soft Computing to Communication",
  },
  {
    year: "2000",
    title: "Fellow of Indian National Academy of Engineering (FNAE)",
    description:
      "For distinguished contribution to Digital Signal Processing and Soft Computing to Communication",
  },
  {
    year: "1996-2000",
    title: "Sandeep Mohapatra Memorial Gold Medals",
    description:
      "Institute of Engineers, India for best research papers (1996, 1997, 1999 & 2000)",
  },
  {
    year: "1999-2000",
    title: "First Prize and State Gold Medals",
    description: "Orissa Engineering Congress for best research papers",
  },
  {
    year: "1993",
    title: "Samanta Chandra Sekhar Award",
    description:
      "Outstanding contribution to Engineering and Technology, Dept. of Science Technology, Govt. of Odisha",
  },
  {
    year: "1984-86",
    title: "Commonwealth Academic Fellowship",
    description:
      "Association of Common Wealth Universities, London for Post Doctoral Work at University of Edinburgh, UK (Adaptive Signal Processing)",
  },
];

const AwardsHonors = () => {
  return (
    <section className="w-full bg-gradient-to-b from-gray-50 to-white py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-12"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Awards & Honors
        </motion.h2>

        {/* Awards List */}
        <div className="relative border-l-4 border-blue-600 pl-6 space-y-10">
          {awards.map((award, index) => (
            <motion.div
              key={index}
              className="bg-white shadow-md rounded-xl p-6 hover:shadow-xl transition duration-300"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
            >
              <span className="text-sm font-semibold text-blue-600">
                {award.year}
              </span>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mt-1">
                {award.title}
              </h3>
              {award.description && (
                <p className="text-gray-600 mt-2 text-sm md:text-base leading-relaxed">
                  {award.description}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AwardsHonors;
