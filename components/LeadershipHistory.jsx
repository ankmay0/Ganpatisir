// components/LeadershipHistory.jsx
"use client";

import { motion } from "framer-motion";

const leadershipData = [
  {
    period: "2009-2013",
    role: "Head, School of Electrical Sciences",
    institute: "IIT Bhubaneswar",
  },
  {
    period: "2009-2010, 2012-2013",
    role: "Head, Electronics & Communication Engineering",
    institute: "NIT Rourkela",
  },
  {
    period: "2001-2003",
    role: "Head, Electronics & Communication Engineering",
    institute: "NIT Rourkela",
  },
  {
    period: "1997-1999",
    role: "Head, Electronics & Communication Engineering",
    institute: "NIT Rourkela",
  },
  {
    period: "1993-1995",
    role: "Head, Electronics & Communication Engineering",
    institute: "NIT Rourkela",
  },
  {
    period: "1988-1991",
    role: "Head, Electronics & Communication Engineering",
    institute: "NIT Rourkela",
  },
  {
    period: "1987",
    role: "Founder Head, Electronics & Instrumentation Engineering",
    institute: "REC Rourkela (now NIT Rourkela) Founder",
  },
];

export default function LeadershipHistory() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Department Leadership History
        </h2>
        <div className="relative border-l-2 border-gray-300 ml-4">
          {leadershipData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="mb-8 ml-6 relative"
            >
              <span className="absolute -left-5 top-1 bg-blue-500 w-3 h-3 rounded-full"></span>
              <p className="text-gray-600 font-semibold">{item.period}</p>
              <h3 className="text-lg font-bold text-gray-800">{item.role}</h3>
              <p className="text-gray-500">{item.institute}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
