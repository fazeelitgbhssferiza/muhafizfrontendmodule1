"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaBell,
  FaUsers,
  FaFileAlt,
  FaNewspaper,
  FaBook,
  FaVideo,
  FaEnvelope,
  FaUserShield,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { useState } from "react";

export default function AdminSidebar({ activeMenu, setActiveMenu }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const menuItems = [
    { name: "Emergency Alerts", icon: FaBell, href: "/AdminDashboard/Emergency-Alerts" },
    { name: "Users", icon: FaUsers, href: "/AdminDashboard/User-Management" },
    { name: "Complaints", icon: FaFileAlt, href: "/AdminDashboard/Complaints-Management" },
    { name: "News", icon: FaNewspaper, href: "/AdminDashboard/News-Management" },
    { name: "E-Books", icon: FaBook, href: "/AdminDashboard/Ebooks-Management" },
    { name: "Videos", icon: FaVideo, href: "/AdminDashboard/Video-Lectures-Management" },
    { name: "Messages", icon: FaEnvelope, href: "/AdminDashboard/Message-Management" },
    { name: "Staff", icon: FaUserShield, href: "/AdminDashboard/Staff-Management" },
  ];

  return (
    <aside className="bg-white shadow-md border-r md:w-64 w-full md:flex-shrink-0">
      {/* HEADER */}
      <div className="flex justify-between items-center p-3 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <FaUserShield className="text-blue-700 w-6 h-6" />
          <h1 className="font-bold text-black text-lg md:text-xl">Admin Dashboard</h1>
        </div>

        {/* MOBILE TOGGLE */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden bg-blue-600 text-white p-2 rounded-lg"
        >
          {open ? <FaTimes className="w-5 h-5" /> : <FaBars className="w-5 h-5" />}
        </button>
      </div>

      {/* MENU ITEMS */}
      <ul
        className={`md:flex md:flex-col flex flex-row overflow-x-auto md:overflow-visible gap-1 p-2
          transition-all duration-300 ease-in-out
          ${open ? "max-h-96" : "max-h-0 md:max-h-full"} md:max-h-full`}
      >
        {menuItems.map((item, idx) => {
          const isActive = pathname === item.href || activeMenu === item.name;
          return (
            <li key={idx} className="flex-shrink-0 md:flex-shrink md:mb-2">
              <Link
                href={item.href}
                onClick={() => setActiveMenu(item.name)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition
                  ${isActive ? "bg-sky-500 text-white" : "hover:bg-sky-100 text-gray-700"}`}
              >
                <item.icon
                  className={`w-4 h-4 ${isActive ? "text-white" : "text-blue-700"}`}
                />
                <span className="whitespace-nowrap">{item.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
