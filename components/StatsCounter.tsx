"use client";
import { FaLightbulb, FaAward, FaUniversity, FaSitemap, FaUsers } from "react-icons/fa";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import CountUp from "react-countup";

type Stat = {
  id: number;
  value: number;
  suffix?: string;
  label: string;
  icon: React.ReactNode;
};

const stats: Stat[] = [
  {
    id: 1,
    value: 40,
    suffix: "+",
    label: "Years Leadership",
    icon: <FaAward size={36} className="text-blue-600" />,
  },
  {
    id: 2,
    value: 2,
    label: "Departments Founded",
    icon: <FaSitemap size={36} className="text-green-600" />,
  },
  {
    id: 3,
    value: 3,
    label: "Premier Institutions",
    icon: <FaUniversity size={36} className="text-purple-600" />,
  },
  {
    id: 4,
    value: 15,
    suffix: "+",
    label: "Key Positions",
    icon: <FaUsers size={36} className="text-red-600" />,
  },
];

const StatsCounter = () => {
  return (
    <section className="w-full py-16 bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800"
        >
          Leadership Impact
        </motion.h2>

        {/* ✅ Mobile: Swiper slider */}
        <div className="md:hidden">
          <Swiper
            spaceBetween={16}
            slidesPerView={1.1}
            centeredSlides
            loop
            autoplay={{ delay: 2500 }}
          >
            {stats.map((stat) => (
              <SwiperSlide key={stat.id}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white shadow-md rounded-2xl p-6 border border-gray-200 text-center"
                >
                  <div className="flex justify-center mb-4">{stat.icon}</div>
                  <CountUp
                    end={stat.value}
                    duration={2.5}
                    suffix={stat.suffix}
                    className="text-4xl font-extrabold text-blue-600"
                  />
                  <p className="mt-3 text-gray-600 font-medium">{stat.label}</p>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* ✅ Tablet & Desktop: Grid layout */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat) => (
            <motion.div
              key={stat.id}
              whileHover={{ scale: 1.05 }}
              className="bg-white shadow-md rounded-2xl p-6 border border-gray-200 text-center hover:shadow-xl transition"
            >
              <div className="flex justify-center mb-4">{stat.icon}</div>
              <CountUp
                end={stat.value}
                duration={2.5}
                suffix={stat.suffix}
                className="text-4xl md:text-5xl font-extrabold text-blue-600"
              />
              <p className="mt-3 text-gray-600 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* ✅ Extra Card (Lightbulb Section) */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
          className="bg-white shadow-md rounded-2xl p-6 border border-gray-200 max-w-lg mx-auto mt-12 hover:shadow-xl cursor-pointer"
        >
          <div className="flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 mb-4 mx-auto">
            <FaLightbulb className="text-blue-600 text-2xl" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-gray-800 text-center mb-4">
            Key Contributions
          </h3>
          <ul className="text-gray-600 text-sm sm:text-base space-y-2 text-center">
            <li>• Founded EIE Department at REC Rourkela</li>
            <li>• Established R&D culture in new departments</li>
            <li>• Led institutional transformation initiatives</li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default StatsCounter;
