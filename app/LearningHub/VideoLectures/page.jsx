"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Video,
  UserCheck,
  ShieldCheck,
  GraduationCap,
  Heart,
  Book,
  FileText,
  Globe,
} from "lucide-react";

// Sample videos data
const videosData = [
  { title: "Child Rights Overview", category: "Child Rights" },
  { title: "Protecting Children", category: "Child Protection" },
  { title: "Education Methods", category: "Education" },
  { title: "Women Empowerment Guide", category: "Women Empowerment" },
  { title: "Parenting Tips", category: "Parenting" },
  { title: "Child Protection Laws", category: "Legal" },
  { title: "Health & Safety", category: "Health" },
  { title: "Training Session 1", category: "Training" },
];

// Categories with icons and colors
const categories = [
  { name: "All Videos", icon: Video, color: "text-sky-700" },
  { name: "Child Rights", icon: UserCheck, color: "text-purple-500" },
  { name: "Child Protection", icon: ShieldCheck, color: "text-red-500" },
  { name: "Education", icon: GraduationCap, color: "text-green-500" },
  { name: "Women Empowerment", icon: Heart, color: "text-pink-500" },
  { name: "Parenting", icon: Book, color: "text-yellow-500" },
  { name: "Legal", icon: FileText, color: "text-indigo-500" },
  { name: "Health", icon: Globe, color: "text-teal-500" },
  { name: "Training", icon: GraduationCap, color: "text-orange-500" },
];

export default function VideoLectures() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Videos");

  // Filter videos based on search and category
  const filteredVideos = videosData.filter((video) => {
    const matchesSearch = video.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All Videos" || video.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 font-sans">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2 flex items-center justify-center gap-2">
          <Video className="w-6 h-6 text-sky-700" /> Video Lectures
        </h1>
        <p className="text-gray-600 max-w-xl mx-auto">
          Watch educational videos and training sessions on child welfare
        </p>
      </div>

      {/* Sticky Search & Category Filter */}
      <div className="sticky top-0 bg-gray-50 z-10 py-4 mb-6 rounded-xl shadow-md px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4 justify-center">
          <input
            type="text"
            placeholder="Search videos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 border rounded-md w-full sm:w-1/3 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold transition ${
                selectedCategory === cat.name
                  ? "bg-sky-700 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-sky-100"
              }`}
            >
              <cat.icon className={`w-4 h-4 ${cat.color}`} />
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Videos Count */}
      <p className="text-gray-700 mb-4">{filteredVideos.length} videos available</p>

      {/* Videos Shelves by Category */}
      {categories
        .filter(
          (cat) =>
            cat.name === "All Videos" || filteredVideos.some((v) => v.category === cat.name)
        )
        .map((cat) => {
          const videosInCategory =
            cat.name === "All Videos"
              ? filteredVideos
              : filteredVideos.filter((v) => v.category === cat.name);

          if (videosInCategory.length === 0) return null;

          return (
            <div key={cat.name} className="mb-10">
              {/* Category Title */}
              <h2 className="flex items-center gap-2 text-xl font-bold mb-4 text-gray-800">
                <cat.icon className={`w-5 h-5 ${cat.color}`} /> {cat.name}
              </h2>

              {/* Videos Grid */}
              <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
                {videosInCategory.map((video, idx) => (
                  <div
                    key={idx}
                    className="bg-white p-4 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                  >
                    <h3 className="font-semibold text-lg mb-1">{video.title}</h3>
                    <p className="text-sm text-gray-500">{video.category}</p>
                    <Link
                      href="#"
                      className="mt-2 inline-block text-sky-700 font-semibold text-sm hover:underline"
                    >
                      Watch Video
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

      {/* No Videos Found */}
      {filteredVideos.length === 0 && (
        <p className="text-center text-gray-500">No videos found matching your criteria</p>
      )}
    </div>
  );
}
