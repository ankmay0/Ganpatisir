"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaBars, FaTimes } from "react-icons/fa";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Personal Details", path: "/personal-details" },
  { name: "Academic Journey", path: "/academic-journey" },
  { name: "Awards & Honors", path: "/awards-honors" },
  { name: "Leadership Roles", path: "/leadership-roles" },
  { name: "Publications", path: "/publications" },
  { name: "Research Projects", path: "/research-projects" },
  { name: "Mentorship & Teaching", path: "/mentorship-teaching" },
  { name: "Gallery", path: "/gallery" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-900 text-white px-6 py-4 shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                href={link.path}
                className={`hover:text-yellow-400 transition ${
                  pathname === link.path ? "text-yellow-400 font-bold" : ""
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <ul className="md:hidden mt-4 flex flex-col gap-4 bg-gray-800 rounded-lg p-4">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                href={link.path}
                onClick={() => setIsOpen(false)} // Close menu on click
                className={`block py-2 px-3 rounded-md hover:bg-gray-700 transition ${
                  pathname === link.path ? "text-yellow-400 font-bold" : ""
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
