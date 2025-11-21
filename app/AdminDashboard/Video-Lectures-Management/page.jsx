"use client";

import { useEffect, useState } from "react";
import { FaTrash, FaExclamationTriangle, FaTimes } from "react-icons/fa";
import Link from "next/link";
import { apiRequest } from "@/app/authservice/page";
import { toast } from "react-hot-toast";

export default function VideoLecturesManagement() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal States
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleteName, setDeleteName] = useState("");

  // Fetch All Videos
  const fetchVideos = async () => {
    try {
      const res = await apiRequest("/videos/", {
        method: "GET",
        includeAuth: true,
      });

      setVideos(res.videos || []);
    } catch (error) {
      console.error("Fetch videos error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  // Open delete modal
  const openDeleteModal = (id, title) => {
    setDeleteId(id);
    setDeleteName(title);
    setShowModal(true);
  };

  // Confirm delete
  const confirmDelete = async () => {
    try {
      await apiRequest(`/videos/deleteVideo/${deleteId}`, {
        method: "DELETE",
      });

      toast.success(`${deleteName} is deleted successfully`);

      // Refresh videos list
      setVideos((prev) => prev.filter((video) => video._id !== deleteId));

      setShowModal(false);
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* HEADER */}
      <header className="bg-white shadow-md p-4 flex justify-between items-center">
        <h1 className="text-xl sm:text-2xl font-bold text-blue-700">
          Video Lectures Management
        </h1>

        <Link href="/AdminDashboard/Video-Lectures-Management/AddVideoForm">
          <button className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-700">
            Add Video Lecture
          </button>
        </Link>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        {loading ? (
          <p className="text-center text-gray-600">Loading videos...</p>
        ) : videos.length === 0 ? (
          <p className="text-center text-gray-600">No videos found</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 border border-gray-200 rounded-lg">
              <thead className="bg-gray-100">
                <tr>
                  {[
                    "Title",
                    "Instructor",
                    "Category",
                    "Duration",
                    "Status",
                    "Actions",
                  ].map((head) => (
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
                {videos.map((video) => (
                  <tr key={video._id} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-2">{video.title}</td>
                    <td className="px-4 py-2">{video.instructor}</td>
                    <td className="px-4 py-2">{video.category}</td>
                    <td className="px-4 py-2">{video.duration}</td>
                    <td className="px-4 py-2">{video.status}</td>

                    {/* ACTION */}
                    <td className="px-4 py-2">
                      <FaTrash
                        className="text-red-600 cursor-pointer hover:scale-110 transition"
                        onClick={() =>
                          openDeleteModal(video._id, video.title)
                        }
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <p className="mt-2 text-gray-500 text-sm">
          Swipe horizontally on small screens to see all columns.
        </p>
      </main>

      {/* DELETE CONFIRMATION MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-sm animate-fadeIn">
            <div className="flex items-center gap-3 mb-4">
              <FaExclamationTriangle className="text-red-500 text-2xl" />
              <h2 className="text-lg font-bold">Confirm Delete</h2>
            </div>

            <p className="text-gray-700 mb-6">
              Are you sure you want to delete <b>{deleteName}</b>?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-1"
              >
                <FaTrash /> Yes
              </button>

              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 flex items-center gap-1"
              >
                <FaTimes /> No
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal animation */}
      <style>{`
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        @keyframes fadeIn {
          from {opacity: 0; transform: scale(0.95);}
          to {opacity: 1; transform: scale(1);}
        }
      `}</style>
    </div>
  );
}
