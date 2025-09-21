// components/ScrollGallery.jsx
"use client";
import { motion } from "framer-motion";

const images = [
  "https://ganapatipanda.in/images/gallery/1.png",
  "https://ganapatipanda.in/images/gallery/2.png",
  "https://ganapatipanda.in/images/gallery/3.png",
  "https://ganapatipanda.in/images/gallery/4.png",
  "https://ganapatipanda.in/images/gallery/5.png",
  "https://ganapatipanda.in/images/gallery/6.png",
  "https://ganapatipanda.in/images/gallery/7.png",
  "https://ganapatipanda.in/images/gallery/8.png",
  "https://ganapatipanda.in/images/gallery/9.png",
  "https://ganapatipanda.in/images/gallery/10.png",
  "https://ganapatipanda.in/images/gallery/11.png",
  "https://ganapatipanda.in/images/gallery/12.png",
  "https://ganapatipanda.in/images/gallery/13.png",
  "https://ganapatipanda.in/images/gallery/14.png",
  "https://ganapatipanda.in/images/gallery/15.png",
  "https://ganapatipanda.in/images/gallery/16.png",
  "https://ganapatipanda.in/images/gallery/17.png",
  "https://ganapatipanda.in/images/gallery/18.png",
  "https://ganapatipanda.in/images/gallery/19.png",
  "https://ganapatipanda.in/images/gallery/20.png",
  "https://ganapatipanda.in/images/gallery/21.png",
  "https://ganapatipanda.in/images/gallery/22.png",
  "https://ganapatipanda.in/images/gallery/23.png",
  "https://ganapatipanda.in/images/gallery/24.png",
  "https://ganapatipanda.in/images/gallery/25.png",
  "https://ganapatipanda.in/images/gallery/26.png",
  "https://ganapatipanda.in/images/gallery/27.png",
  "https://ganapatipanda.in/images/gallery/28.png",
  "https://ganapatipanda.in/images/gallery/29.png",
  "https://ganapatipanda.in/images/gallery/30.png",
  "https://ganapatipanda.in/images/gallery/31.png",
  "https://ganapatipanda.in/images/gallery/32.png",
  "https://ganapatipanda.in/images/gallery/33.png",
  "https://ganapatipanda.in/images/gallery/34.png",
  "https://ganapatipanda.in/images/gallery/35.png",
  "https://ganapatipanda.in/images/gallery/36.png",
  "https://ganapatipanda.in/images/gallery/37.png",
  "https://ganapatipanda.in/images/gallery/38.png",
  "https://ganapatipanda.in/images/gallery/39.png",
  "https://ganapatipanda.in/images/gallery/40.png",
  "https://ganapatipanda.in/images/gallery/41.png",
  "https://ganapatipanda.in/images/gallery/42.png",
  "https://ganapatipanda.in/images/gallery/43.png",
  "https://ganapatipanda.in/images/gallery/44.png",
  "https://ganapatipanda.in/images/gallery/45.png",
  "https://ganapatipanda.in/images/gallery/46.png",
  "https://ganapatipanda.in/images/gallery/47.png",
  "https://ganapatipanda.in/images/gallery/48.png",
  "https://ganapatipanda.in/images/gallery/49.png",
  "https://ganapatipanda.in/images/gallery/50.png",
  "https://ganapatipanda.in/images/gallery/51.png",
  "https://ganapatipanda.in/images/gallery/52.png",
  "https://ganapatipanda.in/images/gallery/53.png",
  "https://ganapatipanda.in/images/gallery/54.png",
  "https://ganapatipanda.in/images/gallery/55.png",
  "https://ganapatipanda.in/images/gallery/56.png",
  "https://ganapatipanda.in/images/gallery/57.png",
  "https://ganapatipanda.in/images/gallery/58.png",
  "https://ganapatipanda.in/images/gallery/59.png",
  "https://ganapatipanda.in/images/gallery/60.png",
  "https://ganapatipanda.in/images/gallery/61.png",
  "https://ganapatipanda.in/images/gallery/62.png",
  "https://ganapatipanda.in/images/gallery/63.png",
  "https://ganapatipanda.in/images/gallery/64.png",
  "https://ganapatipanda.in/images/gallery/65.png",
  "https://ganapatipanda.in/images/gallery/66.png",
  "https://ganapatipanda.in/images/gallery/67.png",
  "https://ganapatipanda.in/images/gallery/68.png",
  "https://ganapatipanda.in/images/gallery/69.png",
  "https://ganapatipanda.in/images/gallery/70.png"
];

export default function ScrollGallery() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Smooth Scrolling Gallery
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: false, amount: 0.2 }}
              className="overflow-hidden rounded-xl shadow-lg group"
            >
              <motion.img
                src={src}
                alt={`Gallery ${index + 1}`}
                className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                whileHover={{ scale: 1.05 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
