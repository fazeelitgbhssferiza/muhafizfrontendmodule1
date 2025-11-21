"use client";

import { useState } from "react";
import { useRouter } from "next/navigation"; // ✅ Correct hook
import { FaBook, FaUser, FaTags, FaLanguage, FaUpload, FaCheck } from "react-icons/fa";
import { apiRequest } from "@/app/authservice/page";

export default function UploadBookForm() {
  const router = useRouter(); // ✅ Initialize router
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "Computer Sc.",
    language: "English",
    status: "available",
  });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const languages = ["English", "Urdu", "Arabic", "Pashto"];
  const categories = ["Computer Sc.", "AI", "Fiction", "Stories"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      setMessage("Only PDF files are allowed");
      setFile(null);
      return;
    }

    setFile(selectedFile);
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      setMessage("Please select a PDF file to upload");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("author", form.author);
      formData.append("category", form.category);
      formData.append("language", form.language);
      formData.append("status", form.status.toLowerCase());
      formData.append("file", file);

      const res = await apiRequest("/books/uploadBook", {
        method: "POST",
        data: formData,
        formData: true,
      });

      setMessage(res?.message || "Book uploaded successfully!");

      // Reset form
      setForm({
        title: "",
        author: "",
        category: "Computer Sc.",
        language: "English",
        status: "available",
      });
      setFile(null);

      router.push("/AdminDashboard/Ebooks-Management"); // ✅ Correct navigation
    } catch (err) {
      console.error(err);
      setMessage(err?.response?.data?.message || err.message || "Error uploading book");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md w-full mx-auto bg-white p-4 sm:p-6 md:p-8 rounded-lg shadow-md">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 flex items-center gap-2">
        <FaBook /> Upload New Book
      </h2>

      {message && (
        <p className="mb-4 text-sm sm:text-base text-blue-600 break-words">{message}</p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6" encType="multipart/form-data">
        {[{ icon: FaBook, name: "title", placeholder: "Title" },
          { icon: FaUser, name: "author", placeholder: "Author" }
        ].map((field) => (
          <div key={field.name} className="flex flex-col sm:flex-row items-center gap-2 w-full">
            <field.icon className="text-gray-500 flex-shrink-0" />
            <input
              type="text"
              name={field.name}
              placeholder={field.placeholder}
              value={form[field.name]}
              onChange={handleChange}
              required
              className="w-full border p-2 sm:p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        ))}

        {/* Category Dropdown */}
        <div className="flex flex-col sm:flex-row items-center gap-2 w-full">
          <FaTags className="text-gray-500 flex-shrink-0" />
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full border p-2 sm:p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Language Dropdown */}
        <div className="flex flex-col sm:flex-row items-center gap-2 w-full">
          <FaLanguage className="text-gray-500 flex-shrink-0" />
          <select
            name="language"
            value={form.language}
            onChange={handleChange}
            className="w-full border p-2 sm:p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {languages.map((lang) => (
              <option key={lang} value={lang}>{lang}</option>
            ))}
          </select>
        </div>

        {/* Status */}
        <div className="flex flex-col sm:flex-row items-center gap-2 w-full">
          <FaCheck className="text-gray-500 flex-shrink-0" />
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full border p-2 sm:p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="available">Available</option>
            <option value="unavailable">Unavailable</option>
          </select>
        </div>

        {/* File Upload */}
        <div className="flex flex-col sm:flex-row items-center gap-2 w-full">
          <FaUpload className="text-gray-500 flex-shrink-0" />
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="w-full sm:w-auto"
            required
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full flex justify-center items-center gap-2 bg-blue-600 text-white p-2 sm:p-3 rounded hover:bg-blue-700 transition"
        >
          {loading ? "Uploading..." : <><FaUpload /> Upload Book</>}
        </button>
      </form>
    </div>
  );
}
