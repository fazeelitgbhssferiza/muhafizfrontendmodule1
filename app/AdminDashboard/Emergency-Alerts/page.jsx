"use client";

import { useEffect, useState } from "react";
import {
  FaBell,
  FaFileAlt,
  FaUsers,
  FaBook,
  FaNewspaper,
  FaEdit,
  FaTrash,
} from "react-icons/fa";
import { apiRequest } from "@/app/authservice/page";

export default function EmergencyAlertsPage() {
  // Hardcoded stats
  const [stats] = useState([
    { title: "Emergency Alerts", value: 12, sub: "3 active", color: "red", icon: "emergency" },
    { title: "Total Complaints", value: 45, sub: "10 pending", color: "blue", icon: "complaints" },
    { title: "Cases Resolved", value: 30, sub: "66% success rate", color: "green", icon: "resolved" },
    { title: "Active Programs", value: 5, sub: "3 books, 2 videos", color: "purple", icon: "programs" },
    { title: "News Articles", value: 8, sub: "5 published", color: "yellow", icon: "news" },
  ]);

  // Alerts fetched from API
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const colorMap = {
    red: { bg: "bg-red-600", icon: "text-red-600" },
    blue: { bg: "bg-blue-600", icon: "text-blue-600" },
    green: { bg: "bg-green-600", icon: "text-green-600" },
    purple: { bg: "bg-purple-600", icon: "text-purple-600" },
    yellow: { bg: "bg-yellow-500", icon: "text-yellow-500" },
  };

  const iconMap = {
    emergency: FaBell,
    complaints: FaFileAlt,
    resolved: FaUsers,
    programs: FaBook,
    news: FaNewspaper,
  };

  // Fetch alerts table data
  useEffect(() => {
    const fetchAlerts = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await apiRequest("/emergencies", {
          method: "GET",
          includeAuth: true,
        });
        setAlerts(res.data || []);
      } catch (err) {
        console.error("Error fetching alerts:", err);
        setError("Failed to load alerts. Please try again later.");
      }
      setLoading(false);
    };

    fetchAlerts();
  }, []);

  return (
    <div className="flex flex-col w-full min-h-screen bg-gray-50 p-2 sm:p-4 md:p-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 w-full">
        <h1 className="text-2xl sm:text-3xl font-bold mb-1">Emergency Alerts</h1>
        <p className="text-gray-600">Overview of alerts and complaints in the system</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-8 w-full max-w-[1900px] mx-auto px-2">
        {stats.map((stat, idx) => {
          const colors = colorMap[stat.color] || colorMap.blue;
          const Icon = iconMap[stat.icon] || FaBell;
          return (
            <div
              key={idx}
              className={`flex flex-col sm:flex-row items-center sm:items-start gap-3 p-3 rounded-xl shadow-md ${colors.bg} w-full max-w-[330px]`}
            >
              <div className="p-2 rounded-full bg-white">
                <Icon className={`w-5 h-5 ${colors.icon}`} />
              </div>
              <div className="text-center sm:text-left">
                <h3 className="font-semibold text-base text-white">{stat.title}</h3>
                <p className="text-white text-base">{stat.value}</p>
                <p className="text-white text-xs">{stat.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Alerts Table */}
      {loading ? (
        <div className="flex items-center justify-center min-h-[200px]">
          <p className="text-gray-600 text-lg">Loading alerts...</p>
        </div>
      ) : error ? (
        <div className="flex items-center justify-center min-h-[200px]">
          <p className="text-red-600 text-lg">{error}</p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-xl shadow-md w-full max-w-[1900px] mx-auto px-2">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                {["User", "Type", "Location", "Time", "Priority", "Status", "Actions"].map((head) => (
                  <th
                    key={head}
                    className="px-4 py-2 text-left text-sm font-medium text-gray-700 whitespace-nowrap"
                  >
                    {head}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {alerts.map((alert, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-2 text-sm text-gray-600">{alert.user}</td>
                  <td className="px-4 py-2 text-sm text-gray-600">{alert.type}</td>
                  <td className="px-4 py-2 text-sm text-gray-600">{alert.location}</td>
                  <td className="px-4 py-2 text-sm text-gray-600">{alert.time}</td>
                  <td className="px-4 py-2 text-sm text-gray-600">{alert.priority}</td>
                  <td className="px-4 py-2 text-sm text-gray-600">{alert.status}</td>
                  <td className="px-4 py-2 flex items-center gap-3">
                    <button className="text-green-600 hover:text-green-800 text-lg" title="Edit">
                      <FaEdit />
                    </button>
                    <button className="text-red-600 hover:text-red-800 text-lg" title="Delete">
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
