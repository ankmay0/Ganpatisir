// components/LatestPublications.jsx
"use client";
import { motion } from "framer-motion";
import { CiShare1 } from "react-icons/ci";
import Link from "next/link";

const publications = [
  {
    title:
      "Sentiment analysis of Twitter data for predicting stock market movements",
    authors: "VS Pagolu, KN Reddy, G Panda, B Majhi",
    journal:
      "2016 international conference on signal processing, communication, power and …, 2016",
    year: 2016,
    citations: 689,
  },
  {
    title:
      "A survey on nature inspired metaheuristic algorithms for partitional clustering",
    authors: "SJ Nanda, G Panda",
    journal: "Swarm and Evolutionary computation 16, 1-18, 2014",
    year: 2014,
    citations: 664,
  },
  {
    title: "Power quality analysis using S-transform",
    authors: "PK Dash, BK Panigrahi, G Panda",
    journal: "IEEE transactions on power delivery 18 (2), 406-411, 2003",
    year: 2003,
    citations: 643,
  },
  {
    title:
      "Identification of nonlinear dynamic systems using functional link artificial neural networks",
    authors: "JC Patra, RN Pal, BN Chatterji, G Panda",
    journal:
      "IEEE transactions on systems, man, and cybernetics, part b (cybernetics) 29 …, 1999",
    year: 1999,
    citations: 506,
  },
  {
    title:
      "Fault classification and section identification of an advanced series-compensated transmission line using support vector machine",
    authors: "PK Dash, SR Samantaray, G Panda",
    journal: "IEEE transactions on power delivery 22 (1), 67-73, 2006",
    year: 2006,
    citations: 396,
  },
  {
    title:
      "Frequency estimation of distorted power system signals using extended complex Kalman filter",
    authors: "PK Dash, AK Pradhan, G Panda",
    journal: "IEEE Transactions on Power Delivery 14 (3), 761-766, 2002",
    year: 2002,
    citations: 395,
  },
  {
    title:
      "Active mitigation of nonlinear noise processes using a novel filtered-s LMS algorithm",
    authors: "DP Das, G Panda",
    journal:
      "IEEE Transactions on Speech and Audio Processing 12 (3), 313-322, 2004",
    year: 2004,
    citations: 318,
  },
  {
    title: "IIR system identification using cat swarm optimization",
    authors: "G Panda, PM Pradhan, B Majhi",
    journal: "Expert Systems with Applications 38 (10), 12671-12683, 2011",
    year: 2011,
    citations: 284,
  },
  {
    title:
      "Nonlinear channel equalization for QAM signal constellation using artificial neural networks",
    authors: "JC Patra, RN Pal, R Baliarsingh, G Panda",
    journal:
      "IEEE Transactions on Systems, Man, and Cybernetics, Part B (Cybernetics) 29 …, 1999",
    year: 1999,
    citations: 261,
  },
  {
    title:
      "An extended complex Kalman filter for frequency measurement of distorted signals",
    authors: "PK Dash, RK Jena, G Panda, A Routray",
    journal:
      "IEEE Transactions on instrumentation and measurement 49 (4), 746-753, 2002",
    year: 2002,
    citations: 259,
  },
];

export default function LatestPublicationsCompo() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-gray-800 mb-8 text-center"
        >
          Latest Publications
        </motion.h2>

        {/* Grid layout for publications */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {publications.map((pub, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {pub.title}
              </h3>
              <p className="text-gray-600 text-sm mb-1">{pub.authors}</p>
              <p className="text-gray-500 text-sm mb-2 italic">{pub.journal}</p>
              <div className="flex justify-between items-center mt-3">
                <span className="text-sm font-medium text-gray-700">
                  {pub.year}
                </span>
                <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">
                  {pub.citations} citations
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      {/* View More Button */}
        <div className="mt-4 flex justify-center">
          <Link
            href="https://scholar.google.com/citations?user=ooCsX-UAAAAJ&hl=en"
            target="_blank"
            rel="noopener noreferrer"
          >
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "#2563EB" }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md font-medium shadow-md hover:bg-blue-700 transition-all duration-300"
            >
              View all publications <CiShare1 className="text-lg" />
            </motion.button>
          </Link>
        </div>
    </section>
  );
}
