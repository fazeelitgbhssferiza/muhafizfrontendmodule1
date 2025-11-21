"use client";

import React, { useState } from "react";
import { Megaphone, Calendar, FileText, Flag, CheckCircle, Users, Bell, Star, BookOpen } from "lucide-react";
import Link from "next/link";

const newsCategories = [
  { title: "All News", icon: FileText, key: "all" },
  { title: "Announcements", icon: Flag, key: "announcements" },
  { title: "Events", icon: Calendar, key: "events" },
  { title: "Campaigns", icon: Megaphone, key: "campaigns" },
  { title: "Policies", icon: CheckCircle, key: "policies" },
  { title: "Success Stories", icon: Users, key: "success" },
  { title: "Workshops", icon: BookOpen, key: "workshops" }, // ✅ New category
];

const newsItems = [
  {
    title: "Child Protection Workshop Launched",
    category: "events",
    date: "2025-11-01",
    description: "A workshop focused on child protection and safety for teachers and parents.",
    icon: Calendar,
    color: "text-indigo-600",
  },
  {
    title: "New Policy on Child Safety Published",
    category: "policies",
    date: "2025-10-25",
    description: "Government releases a new policy emphasizing child protection in schools.",
    icon: CheckCircle,
    color: "text-green-600",
  },
  {
    title: "Annual Awareness Campaign Starts",
    category: "campaigns",
    date: "2025-10-20",
    description: "Join our awareness campaign promoting child safety and empowerment.",
    icon: Megaphone,
    color: "text-orange-500",
  },
  {
    title: "Success Story: Safe School Initiative",
    category: "success",
    date: "2025-10-15",
    description: "Our initiative helped over 500 children in local schools.",
    icon: Users,
    color: "text-pink-600",
  },
  {
    title: "Important Announcement for Teachers",
    category: "announcements",
    date: "2025-10-10",
    description: "Updates on child protection protocols in schools.",
    icon: Flag,
    color: "text-yellow-600",
  },
  {
    title: "Monthly Newsletter Released",
    category: "announcements",
    date: "2025-11-05",
    description: "Check out our monthly newsletter covering key updates and events.",
    icon: Bell,
    color: "text-blue-600",
  },
  {
    title: "Award for Outstanding Initiative",
    category: "success",
    date: "2025-11-08",
    description: "Our organization received recognition for outstanding child protection initiatives.",
    icon: Star,
    color: "text-purple-600",
  },
  {
    title: "Child Protection Workshop Series",
    category: "workshops",
    date: "2025-11-12",
    description: "Interactive workshops for educators and parents on child safety.",
    icon: BookOpen,
    color: "text-red-500",
  },
];

export default function NewsUpdatesPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredNews =
    activeCategory === "all"
      ? newsItems
      : newsItems.filter((item) => item.category === activeCategory);

  return (
    <div className="font-sans bg-gray-50 min-h-screen text-gray-800">
      {/* Hero Section */}
      <section className="bg-blue-900 py-12 sm:py-16 text-center px-4 sm:px-6">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">
          News & Updates
        </h1>
        <p className="text-white text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
          Stay informed about our latest initiatives, events, and success stories
        </p>
      </section>

      {/* Categories */}
      <section className="py-6 sm:py-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap justify-center gap-3">
          {newsCategories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-colors duration-300 ${
                activeCategory === cat.key
                  ? "bg-blue-700 text-white border-blue-700"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-blue-100"
              }`}
            >
              <cat.icon className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-xs sm:text-sm">{cat.title}</span>
            </button>
          ))}
        </div>
      </section>

      {/* News Cards */}
      <section className="py-6 sm:py-10 max-w-7xl mx-auto px-4 sm:px-6">
        {filteredNews.length === 0 ? (
          <div className="text-center text-gray-500 py-20 text-sm sm:text-base">
            No news items found in this category
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredNews.map((item, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 flex flex-col gap-3 bg-white text-center"
              >
                <item.icon className={`w-10 h-10 mx-auto ${item.color}`} />
                <h3 className="text-lg sm:text-xl font-bold">{item.title}</h3>
                <p className="text-gray-500 text-xs sm:text-sm">{item.date}</p>
                <p className="text-gray-700 text-sm sm:text-base">{item.description}</p>
                <Link
                  href="#"
                  className="mt-3 inline-block text-blue-600 font-semibold text-sm sm:text-base underline hover:text-blue-500"
                >
                  Read More
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
