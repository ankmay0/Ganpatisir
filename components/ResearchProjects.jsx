"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

// ✅ Full dataset
const projects = [
  { title: "Digital Adaptive Systems", years: "1984-86", agency: "Sc. & Engg. Res. Council, UK", type: "International" },
  { title: "Development of Adaptive Algorithms in Telematics", years: "1990-92", agency: "MHRD", type: "National" },
  { title: "Use of ANN based Compression & reconstruction Technique in LAN for Efficient Data Transmission", years: "1993-94", agency: "MHRD", type: "National" },
  { title: "Development of ANN based technique for pronunciation and recognition of Oriya character", years: "1993-94", agency: "MHRD", type: "National" },
  { title: "Application on Intelligent Algorithms for Industrial Sensors", years: "1994-96", agency: "AICTE", type: "National" },
  { title: "Signal Compression using Discrete Wavelet Transform", years: "1996-97", agency: "AICTE", type: "National" },
  { title: "Intelligent Techniques for Telecommunication", years: "1996-97", agency: "AICTE", type: "National" },
  { title: "Development of Adaptive Neural Filter for Image Enhancement", years: "1997-98", agency: "UGC", type: "National" },
  { title: "Development of Intelligent Pressure Sensors for Dynamic Environment", years: "2001-03", agency: "ISRO", type: "National" },
  { title: "Development of Efficient Algorithm for Blind Source Separation and Its application to Sound Signals", years: "2003-04", agency: "MHRD", type: "National" },
  { title: "Development of ANN based Propagation Models for Mobile Communication", years: "2004-05", agency: "DRDO", type: "National" },
  { title: "Development of Smart Sensors for Accurate Pressure Measurement using Soft Computing Techniques", years: "2005-06", agency: "MHRD", type: "National" },
  { title: "A biologically Inspired Approach to Distributed Sensor Signal Processing", years: "2007-11", agency: "British Council, UK", type: "International" },
  { title: "Robust nonlinear channel equalization and identification using Bio-inspired techniques", years: "2009-11", agency: "DST, Govt. of India", type: "National" },
  { title: "Aeronautic Telemetry Channel Estimation and Equalization", years: "2016-2017", agency: "Integrated Test Range, DRDO", type: "National" },
  { title: "Real Time Implementation of Image Fusion Algorithms for IR and CCD video", years: "2016-2018", agency: "Integrated Test Range, DRDO", type: "National" },
  { title: "Modeling and simulation using ML and DL Techniques", years: "2018-2020", agency: "PXE, DRDO", type: "National" },
  { title: "NEP-2020, Implementation using AL-ML Techniques", years: "2023", agency: "Indian Council of Social Science Research, Ministry of Education, Govt. of India", type: "National" },
  { title: "Development and Implementation of Dynamic Spectrum Allocation Technique in Cognitive Radio Network for IoT Applications", years: "2021-2023", agency: "Science and Engineering Research Board (SERB)", type: "National" },
  { title: "Artificial Intelligence based Smart Impact Assessment Scheme of Vigyan Jyoti Program for the state of Odisha and Jharkhand", years: "2024 (Under Review)", agency: "Department of Science & Technology", type: "National" },
];

export default function ResearchProjects() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filteredProjects = projects.filter((p) => {
    const matchesFilter = filter === "All" || p.type === filter;
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.agency.toLowerCase().includes(search.toLowerCase()) ||
      p.years.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-white text-gray-900 px-6 py-10">
      {/* Header */}
      <h1 className="text-3xl font-bold text-center mb-8">Research Projects</h1>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8">
        {/* Search */}
        <div className="relative w-full md:w-1/2">
          <input
            type="text"
            placeholder="Search projects by title, agency or year..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {["All", "National", "International"].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                filter === tab
                  ? "bg-blue-600 text-white shadow"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredProjects.map((p, idx) => (
          <motion.div
            key={idx}
            layout
            whileHover={{ scale: 1.03 }}
            className="bg-white border border-gray-200 rounded-xl shadow hover:shadow-lg transition p-5 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-lg font-semibold text-blue-700 mb-2">
                {p.title}
              </h3>
              <p className="text-sm text-gray-500">{p.years}</p>
              <p className="text-sm text-gray-700 font-medium">{p.agency}</p>
            </div>
            <span
              className={`mt-4 inline-block px-3 py-1 text-xs font-semibold rounded-full ${
                p.type === "International"
                  ? "bg-green-100 text-green-700"
                  : "bg-blue-100 text-blue-700"
              }`}
            >
              {p.type}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
