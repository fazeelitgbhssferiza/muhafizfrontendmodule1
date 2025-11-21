"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FaHome,
  FaBook,
  FaUsers,
  FaGraduationCap,
  FaExclamationTriangle,
  FaCalendarCheck,
  FaMapMarkerAlt,
  FaHeartbeat,
  FaNewspaper,
  FaPhoneAlt,
} from "react-icons/fa";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const menuItems = [
    { label: "Home", href: "/", icon: <FaHome /> },
    { label: "Learn & Stay Aware", href: "/LearningHub", icon: <FaGraduationCap /> },
    { label: "Connect & Support", href: "/ConnectSupport", icon: <FaUsers /> },
    { label: "Build Your Skills", href: "/eLearning", icon: <FaBook /> },
    { label: "Report a Concern", href: "/ReportIncident", icon: <FaExclamationTriangle /> },
    { label: "Book Our Services", href: "/BookOurServices", icon: <FaCalendarCheck /> },
    { label: "Find Services Near You", href: "/FindServices", icon: <FaMapMarkerAlt /> },
    { label: "Mentalal Welbeing Support", href: "/MentalSupport", icon: <FaHeartbeat /> },
    { label: "News Updates", href: "/NewsUpdates", icon: <FaNewspaper /> },
    { label: "Helpline", href: "/Helpline", icon: <FaPhoneAlt /> },
  ];

  if (!mounted) return null;

  const row1 = menuItems.slice(0, 5);
  const row2 = menuItems.slice(5, 10);

  return (
    <nav className="sticky top-0 z-50 bg-blue-900 text-white shadow-md w-full">

      {/* TOP BAR: Logo + Title + Desktop Menu */}
      <div className="max-w-7xl mx-auto px-4 py-1 flex items-center justify-between">

        {/* LEFT: Logo + Title */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="Logo"
            width={60}
            height={60}
            className="object-contain"
          />
          <h1 className="text-lg sm:text-xl font-bold leading-tight">
            I Am for Every Child/Muhafiz
          </h1>
        </Link>

        {/* RIGHT: Menu (Desktop) */}
        <div className="hidden md:flex flex-col">

          {/* Row 1 */}
          <div className="grid grid-cols-5 gap-2">
            {row1.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center justify-center h-9 px-4 text-white rounded hover:bg-blue-700 transition no-underline text-sm font-medium"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-5 gap-2 mt-1">
            {row2.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center justify-center h-9 px-4 text-white rounded hover:bg-blue-700 transition no-underline text-sm font-medium"
              >
                {item.label}
              </Link>
            ))}
          </div>

        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden focus:outline-none"
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <ul className="md:hidden bg-white px-4 pb-3 space-y-1 text-sm font-medium">
          {menuItems.map((item) => (
            <li key={item.label} className="flex items-center gap-2">
              <span className="text-blue-700 text-base">{item.icon}</span>
              <Link
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 px-3 rounded text-blue-700 hover:bg-blue-100 transition-colors duration-200 no-underline w-full"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
