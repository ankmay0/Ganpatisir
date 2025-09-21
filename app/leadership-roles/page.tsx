"use client";
import React from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import {
  FaUserTie,
  FaUniversity,
  FaChalkboardTeacher,
  FaUsersCog,
  FaSitemap,
  FaBuilding,
} from "react-icons/fa";

import "swiper/css";
import "swiper/css/pagination";
import LeadershipJourney from "@/components/LeadershipJourney";
import LeadershipHistory from "@/components/LeadershipHistory";
import StatsCounter from "@/components/StatsCounter";

const leadershipData = [
  {
    title: "Deputy Director",
    institution: "IIT Bhubaneswar",
    year: "2010 - 2013",
    description: "Strategic leadership during formative years",
    icon: <FaUniversity className="text-blue-600 text-4xl" />,
  },
  {
    title: "Director",
    institution: "NIT Jamshedpur",
    year: "2005 - 2006",
    description: "Visionary institutional transformation",
    icon: <FaBuilding className="text-green-600 text-4xl" />,
  },
  {
    title: "Dean Academic Affairs",
    institution: "IIT Bhubaneswar",
    year: "2009 - 2011",
    description: "Academic program development",
    icon: <FaChalkboardTeacher className="text-indigo-600 text-4xl" />,
  },
  {
    title: "Dean Administration",
    institution: "NIT Rourkela",
    year: "2003 - 2005, 2008 - 2009",
    description: "Administrative excellence",
    icon: <FaUsersCog className="text-orange-600 text-4xl" />,
  },
  {
    title: "Head of Department",
    institution: "Multiple Institutions",
    year: "1988 - 2013",
    description: "Department leadership & growth",
    icon: <FaSitemap className="text-purple-600 text-4xl" />,
  },
  {
    title: "Founder Head",
    institution: "EIE Department",
    year: "1987",
    description: "Department foundation & R&D culture",
    icon: <FaUserTie className="text-red-600 text-4xl" />,
  },
];

const LeadershipRoles = () => {
  return (
    <section className="w-full bg-gradient-to-b from-gray-50 to-white py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Key Leadership Positions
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
          {leadershipData.map((role, index) => (
            <SwiperSlide key={index}>
              <motion.div
                className="bg-white border border-gray-200 rounded-2xl shadow-md p-8 flex flex-col items-center text-center hover:shadow-xl transition duration-300"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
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

                {/* Description */}
                <p className="mt-4 text-gray-600 text-sm leading-relaxed">
                  {role.description}
                </p>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      {/* Components */}
      <LeadershipJourney/>
      <StatsCounter />
      <LeadershipHistory />
    </section>
  );
};

export default LeadershipRoles;
