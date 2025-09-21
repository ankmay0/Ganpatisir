"use client";
import React from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import {
  FaUniversity,
  FaUsers,
  FaSitemap,
  FaProjectDiagram,
} from "react-icons/fa";

import "swiper/css";
import "swiper/css/pagination";

interface Role {
  title: string;
  institution: string;
  year: string;
  icon: React.ReactNode;
}

const governanceRoles: Role[] = [
  {
    title: "Board of Governors",
    institution: "IIT Bhubaneswar",
    year: "2009 - 2011",
    icon: <FaUniversity className="text-blue-600 text-4xl" />,
  },
  {
    title: "Board of Governors",
    institution: "NIT Rourkela",
    year: "2002 - 2005, 2006 - 2009",
    icon: <FaUsers className="text-green-600 text-4xl" />,
  },
  {
    title: "Senate Member",
    institution: "IIT Bhubaneswar",
    year: "2009 - Present",
    icon: <FaSitemap className="text-purple-600 text-4xl" />,
  },
  {
    title: "TEQIP Coordinator",
    institution: "World Bank Project",
    year: "2004 - 2009",
    icon: <FaProjectDiagram className="text-orange-600 text-4xl" />,
  },
];

const LeadershipJourney: React.FC = () => {
  return (
    <section className="w-full bg-gradient-to-b from-gray-50 to-white py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Leadership Journey – <span className="text-blue-600">Governance Roles</span>
        </motion.h2>

        {/* Swiper Carousel */}
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          className="pb-12"
        >
          {governanceRoles.map((role, idx) => (
            <SwiperSlide key={idx}>
              <motion.div
                className="bg-white border border-gray-200 rounded-2xl shadow-md p-8 flex flex-col items-center text-center hover:shadow-xl transition duration-300"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                {/* Icon */}
                <div className="mb-4">{role.icon}</div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-gray-800">
                  {role.title}
                </h3>

                {/* Institution */}
                <p className="text-sm text-gray-500">{role.institution}</p>

                {/* Year */}
                <span className="mt-2 text-sm font-medium text-blue-600">
                  {role.year}
                </span>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default LeadershipJourney;
