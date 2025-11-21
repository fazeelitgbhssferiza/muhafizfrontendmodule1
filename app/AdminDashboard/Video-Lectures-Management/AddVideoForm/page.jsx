'use client';

import { useState } from "react";
import { apiRequest } from "@/app/authservice/page";
import { toast } from "react-hot-toast";
import {
  FaPlus,
  FaRegFileAlt,
  FaUser,
  FaTags,
  FaClock,
  FaCheck,
  FaUpload,
} from "react-icons/fa";

export default function AddVideoForm({ onVideoAdded }) {
  const [form, setForm] = useState({
    title: "",
    instructor: "",
    category: "",
    duration: "",
    status: "Draft",
  });

  const [videoFile, setVideoFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleFileChange = (e) => {
    setVideoFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!videoFile) {
      toast.error("Please select a video file.");
      return;
    }

    setLoading(true);

    try {
      // ⚡ Create multipart form data
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("instructor", form.instructor);
      formData.append("category", form.category);
      formData.append("duration", form.duration);
      formData.append("status", form.status);
      formData.append("video", videoFile); // The actual video file

      // ⚡ Send using apiRequest
      const response = await apiRequest(
        "/videos/uploadVideo",
        "POST",
        formData,
        true // tell apiRequest this is multipart
      );

      toast.success("Video uploaded successfully!");

      setForm({
        title: "",
        instructor: "",
        category: "",
        duration: "",
        status: "Draft",
      });
      setVideoFile(null);

      if (onVideoAdded) onVideoAdded(response.data);
    } catch (error) {
      console.error("Error uploading video:", error);
      toast.error("Failed to upload video.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Add New Video</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">

        {/* Title */}
        <div className="flex items-center gap-2 border p-2 rounded">
          <FaRegFileAlt className="text-gray-500" />
          <input
            type="text"
            name="title"
            placeholder="Video Title"
            value={form.title}
            onChange={handleChange}
            required
            className="flex-1 outline-none"
          />
        </div>

        {/* Instructor */}
        <div className="flex items-center gap-2 border p-2 rounded">
          <FaUser className="text-gray-500" />
          <input
            type="text"
            name="instructor"
            placeholder="Instructor Name"
            value={form.instructor}
            onChange={handleChange}
            required
            className="flex-1 outline-none"
          />
        </div>

        {/* Category */}
        <div className="flex items-center gap-2 border p-2 rounded">
          <FaTags className="text-gray-500" />
          <input
            type="text"
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            required
            className="flex-1 outline-none"
          />
        </div>

        {/* Duration */}
        <div className="flex items-center gap-2 border p-2 rounded">
          <FaClock className="text-gray-500" />
          <input
            type="text"
            name="duration"
            placeholder="Duration (e.g., 12:45)"
            value={form.duration}
            onChange={handleChange}
            required
            className="flex-1 outline-none"
          />
        </div>

        {/* Status */}
        <div className="flex items-center gap-2 border p-2 rounded">
          <FaCheck className="text-gray-500" />
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="flex-1 outline-none bg-transparent"
          >
            <option value="Draft">Draft</option>
            <option value="Published">Published</option>
          </select>
        </div>

        {/* Upload Video File */}
        <div className="flex items-center gap-2 border p-2 rounded">
          <FaUpload className="text-gray-500" />
          <input
            type="file"
            accept="video/*"
            onChange={handleFileChange}
            required
            className="flex-1 outline-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          <FaPlus />
          {loading ? "Uploading..." : "Upload Video"}
        </button>
      </form>
    </div>
  );
}
