"use client";

import React from "react";
import { motion } from "framer-motion";

interface TimelineItem {
  period: string;
  role: string;
  institution: string;
}

const administrativeExperience: TimelineItem[] = [
  { period: "2018 - Present", role: "Research Advisor", institution: "CV Raman Global University, Bhubaneswar" },
  { period: "2013 - 2018", role: "Professor (On Re-employment)", institution: "IIT Bhubaneswar" },
  { period: "2010 - 2013", role: "Deputy Director", institution: "IIT Bhubaneswar" },
  { period: "2009 - 2011", role: "Dean (Academic Affairs)", institution: "IIT Bhubaneswar" },
  { period: "2009 - 2011", role: "Member, Board of Governors", institution: "IIT Bhubaneswar" },
  { period: "2009 - Present", role: "Member, Senate", institution: "IIT Bhubaneswar" },
  { period: "2009 - 2010, 2012 - 2013", role: "Head, School of Electrical Sciences", institution: "IIT Bhubaneswar" },
  { period: "2008 - 2009, 2003 - 2005", role: "Dean (Administration)", institution: "NIT Rourkela" },
  { period: "2004 - 2009", role: "Coordinator, TEQIP-World Bank Project", institution: "NIT Rourkela" },
  { period: "2005 - 2006, 2006 - 2008", role: "Director", institution: "NIT Jamshedpur" },
  { period: "2003 - 2005", role: "Head, ECE Department", institution: "NIT Rourkela" },
  { period: "2006 - 2009, 2002 - 2005", role: "Member, Board of Governors", institution: "NIT Rourkela" },
  { period: "2001 - 2003, 1997 - 1999, 1993 - 1995, 1988 - 1991", role: "Member, Senate", institution: "NIT Rourkela" },
];

const academicPositions: TimelineItem[] = [
  { period: "2018 - Present", role: "Professorial Fellow", institution: "IIT Bhubaneswar" },
  { period: "2018 - Present", role: "Visiting Professor", institution: "IIIT Vadodara, IIIT Kanchipuram, NIT Meghalaya" },
  { period: "2019 - 2020", role: "AICTE-INAE Distinguished Visiting Professor", institution: "AICTE" },
  { period: "2019 - Present", role: "Margadarshak", institution: "AICTE" },
  { period: "2013 - 2018", role: "Professor (On Re-employment)", institution: "IIT Bhubaneswar" },
  { period: "2009 - 2013", role: "Professor, School of Electrical Sciences", institution: "IIT Bhubaneswar" },
  { period: "2006 - 2009, 1988 - 2005", role: "Professor, ECE Department", institution: "NIT Rourkela" },
  { period: "1979 - 1988", role: "Reader", institution: "UCE Burla (Sambalpur University)" },
  { period: "1972 - 1979", role: "Lecturer", institution: "UCE Burla (Sambalpur University)" },
];

const teachingPhilosophy = `
Teaching, for me, has always been more than the transmission of knowledge—it is a sacred responsibility to ignite minds, shape character, and inspire a sense of purpose. I believe that a true teacher must be both a guide and a fellow learner: someone who nurtures curiosity, encourages questioning, and creates an environment where students feel empowered to explore and evolve.

My teaching style has been shaped by simplicity, clarity, and a deep respect for every learner's potential. I have always emphasized conceptual understanding over rote learning, and real-world applications over abstract repetition. Whether teaching undergraduate fundamentals or guiding doctoral research, I strive to relate principles to practice—connecting theory with relevance.

I view every classroom as a dialogue, not a monologue. Encouraging open discussion, listening actively, and mentoring beyond the syllabus have been central to my approach. Many of my former students are now educators and researchers across IITs, NITs, and global institutions. Their success is not just a reflection of what was taught—but of how they were trusted, challenged, and believed in.

To teach is to touch the future—and it has been the most fulfilling part of my journey.
`;

const AcademicJourney = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto space-y-20">
        {/* Header */}
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 tracking-tight"
        >
          Academic Journey
        </motion.h1>

        {/* Administrative Experience */}
        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 border-l-4 border-blue-600 pl-3">
            Administrative Experience
          </h2>
          <div className="space-y-6">
            {administrativeExperience.map((item, idx) => (
              <motion.div
                key={idx}
                className="bg-white rounded-xl shadow-md border border-gray-200 p-5 hover:shadow-lg transition"
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                viewport={{ once: true }}
              >
                <p className="text-sm font-medium text-blue-600">{item.period}</p>
                <h3 className="text-lg font-semibold text-gray-900">{item.role}</h3>
                <p className="text-gray-700">{item.institution}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Academic Positions */}
        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 border-l-4 border-green-600 pl-3">
            Academic Positions Held
          </h2>
          <div className="space-y-6">
            {academicPositions.map((item, idx) => (
              <motion.div
                key={idx}
                className="bg-white rounded-xl shadow-md border border-gray-200 p-5 hover:shadow-lg transition"
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                viewport={{ once: true }}
              >
                <p className="text-sm font-medium text-green-600">{item.period}</p>
                <h3 className="text-lg font-semibold text-gray-900">{item.role}</h3>
                <p className="text-gray-700">{item.institution}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Teaching Philosophy */}
        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 border-l-4 border-purple-600 pl-3">
            Teaching Philosophy
          </h2>
          <motion.p
            className="bg-white p-8 rounded-xl shadow-md border border-gray-200 text-gray-700 leading-relaxed whitespace-pre-line"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            {teachingPhilosophy}
          </motion.p>
        </section>

        {/* Contributions */}
        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 border-l-4 border-indigo-600 pl-3">
            Contributions to Academic Growth
          </h2>
          <motion.div
            className="bg-white p-8 rounded-xl shadow-md border border-gray-200 text-gray-700"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Infrastructure developed (labs, centers, programs)
          </motion.div>
        </section>
      </div>
    </div>
  );
};

export default AcademicJourney;
