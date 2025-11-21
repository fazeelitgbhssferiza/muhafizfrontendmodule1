"use client";

import React from "react";
import Link from "next/link";
import {
  Megaphone,
  TrendingUp,
  Award,
  Users,
  BookOpen,
  Clock,
  Activity,
  GraduationCap,
} from "lucide-react";

const whyChoose = [
  {
    icon: Megaphone,
    title: "Awareness Campaigns",
    desc: "Participate in campaigns promoting child safety and empowerment",
    bg: "bg-gradient-to-br from-orange-400 to-red-500",
    color: "text-white",
    link: "/eLearning/AwarenessCampaigns",
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    desc: "Advance your professional journey with certified learning programs",
    bg: "bg-gradient-to-br from-teal-400 to-green-500",
    color: "text-white",
    link: "/eLearning/CareerGrowth",
  },
  {
    icon: Award,
    title: "Certificates",
    desc: "Earn certificates upon course completion",
    bg: "bg-gradient-to-br from-blue-400 to-indigo-500",
    color: "text-white",
    link: "/eLearning/Certificates",
  },
  {
    icon: Users,
    title: "Community Support",
    desc: "Connect with fellow learners and mentors",
    bg: "bg-gradient-to-br from-green-400 to-emerald-600",
    color: "text-white",
    link: "/eLearning/CommunitySupport",
  },
];

const courses = [
  {
    title: "Child Protection Fundamentals",
    desc: "Learn the basics of child protection and safety",
    duration: "4 weeks",
    level: "Beginner",
    modules: 12,
    link: "/eLearning/child-protection-fundamentals",
  },
  {
    title: "Good Touch Bad Touch Training",
    desc: "Essential child safety education for parents and teachers",
    duration: "2 weeks",
    level: "All Levels",
    modules: 8,
    link: "/courses/good-touch-bad-touch",
  },
  {
    title: "Women Empowerment & Rights",
    desc: "Understanding legal rights and support systems",
    duration: "3 weeks",
    level: "Intermediate",
    modules: 10,
    link: "/courses/women-empowerment-rights",
  },
  {
    title: "Child Psychology & Development",
    desc: "Understanding child behavior and development stages",
    duration: "5 weeks",
    level: "Advanced",
    modules: 15,
    link: "/courses/child-psychology-development",
  },
];

export default function ElearningPage() {
  return (
    <div className="font-sans bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 py-12 sm:py-16 md:py-20 text-center px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4">
          <GraduationCap className="w-12 h-12 sm:w-14 sm:h-14 text-white" />
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2 sm:mt-0">
            Build Your Skills
          </h1>
        </div>
        <p className="text-white text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
          Online courses and training programs for child protection professionals
        </p>
      </section>

      {/* Why Choose Section */}
      <section className="py-12 sm:py-16 md:py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-10 text-center text-gray-800">
          Why Choose Our e-Learning Platform?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {whyChoose.map((item, idx) => (
            <Link
              key={idx}
              href={item.link}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center gap-4"
            >
              <div
                className={`${item.bg} rounded-full w-16 h-16 flex items-center justify-center shadow-md transition-transform duration-300 hover:scale-110`}
              >
                <item.icon className={`w-8 h-8 ${item.color}`} />
              </div>
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Available Courses Section */}
      <section className="py-12 sm:py-16 md:py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-10 text-center text-gray-800">
          Available Courses
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, idx) => {
            const bgColor =
              idx === 0
                ? "bg-gradient-to-br from-blue-100 to-blue-300"
                : idx === 1
                ? "bg-gradient-to-br from-green-100 to-green-300"
                : idx === 2
                ? "bg-gradient-to-br from-purple-100 to-purple-300"
                : "bg-gradient-to-br from-yellow-100 to-orange-300";

            return (
              <div
                key={idx}
                className={`${bgColor} p-6 rounded-2xl shadow-md flex flex-col gap-3`}
              >
                <h3 className="font-bold text-lg sm:text-xl text-gray-800">{course.title}</h3>
                <p className="text-gray-700 text-sm sm:text-base">{course.desc}</p>

                <div className="flex flex-col gap-1 mt-2 text-gray-700 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" /> Duration: {course.duration}
                  </div>
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4" /> Level: {course.level}
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4" /> Modules: {course.modules}
                  </div>
                </div>

                <Link
                  href={course.link}
                  className="mt-4 bg-green-700 hover:bg-green-600 text-white py-2 px-4 rounded-lg font-semibold text-sm text-center transition-all duration-300"
                >
                  Enroll Now
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Call To Action Section */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-green-800 to-green-600 text-center px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 text-white">
          Start Learning Today
        </h2>
        <p className="text-white max-w-xl mx-auto mb-6 text-sm sm:text-base">
          Access our comprehensive library of educational resources
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/LearningHub/EbookLibrary"
            className="px-6 py-3 bg-white text-green-800 rounded-lg font-semibold hover:bg-green-700 hover:text-white transition flex items-center gap-2 justify-center"
          >
            <BookOpen className="w-5 h-5" />
            Browse E-Books
          </Link>
          <Link
            href="/LearningHub/VideoLectures"
            className="px-6 py-3 bg-white text-green-800 rounded-lg font-semibold hover:bg-green-700 hover:text-white transition flex items-center gap-2 justify-center"
          >
            <Activity className="w-5 h-5" />
            Watch Videos
          </Link>
        </div>
      </section>
    </div>
  );
}
