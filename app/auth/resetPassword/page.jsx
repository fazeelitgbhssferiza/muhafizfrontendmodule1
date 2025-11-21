"use client"; // MUST be first

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AiOutlineMail, AiOutlineLock } from "react-icons/ai";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { apiRequest } from "@/app/authservice/page"; // Named import

export default function resetPassword() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
    role: "user",
  });

  const [showPassword, setShowPassword] = useState({
    oldPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const togglePassword = (field) => {
    setShowPassword({ ...showPassword, [field]: !showPassword[field] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (formData.newPassword !== formData.confirmPassword) {
      setMessage("New password and confirm password do not match");
      return;
    }

    try {
      const endpoint =
        formData.role.toLowerCase() === "admin"
          ? "/admins/resetPasswordAdmin"
          : "/users/resetPassword";

console.log("Submitting to endpoint:", endpoint);
      const response = await apiRequest(endpoint, {
        method: "PUT",
        data: formData,
        includeAuth: false,
      });
console.log("Response from server:", response);
      setMessage(response?.message || "Password reset successfully!");
      router.push("/auth/login");

      // Reset form
      setFormData({
        email: "",
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
        role: "user",
      });
    } catch (err) {
      const serverMessage =
        err?.response?.data?.message || err?.message || "An unexpected error occurred";
      setMessage(serverMessage);
      router.push("/auth/login");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md sm:max-w-lg bg-white rounded-lg shadow-md p-6 sm:p-8">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-6 text-center">
          Reset Password
        </h2>

        {message && (
          <p className="text-center mb-4 text-sm sm:text-base text-red-600 break-words">
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          {/* Email */}
          <div className="relative">
            <AiOutlineMail className="absolute left-3 top-3 text-gray-400 text-lg" />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-3 py-2 sm:py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm sm:text-base"
            />
          </div>

          {/* Role */}
          <div className="relative">
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full pl-3 pr-3 py-2 sm:py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm sm:text-base"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {/* Old Password */}
          <div className="relative">
            <AiOutlineLock className="absolute left-3 top-3 text-gray-400 text-lg" />
            <input
              type={showPassword.oldPassword ? "text" : "password"}
              name="oldPassword"
              placeholder="Old Password"
              value={formData.oldPassword}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-10 py-2 sm:py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm sm:text-base"
            />
            <span
              onClick={() => togglePassword("oldPassword")}
              className="absolute right-3 top-3 cursor-pointer text-gray-500 text-lg"
            >
              {showPassword.oldPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* New Password */}
          <div className="relative">
            <AiOutlineLock className="absolute left-3 top-3 text-gray-400 text-lg" />
            <input
              type={showPassword.newPassword ? "text" : "password"}
              name="newPassword"
              placeholder="New Password"
              value={formData.newPassword}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-10 py-2 sm:py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm sm:text-base"
            />
            <span
              onClick={() => togglePassword("newPassword")}
              className="absolute right-3 top-3 cursor-pointer text-gray-500 text-lg"
            >
              {showPassword.newPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <AiOutlineLock className="absolute left-3 top-3 text-gray-400 text-lg" />
            <input
              type={showPassword.confirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-10 py-2 sm:py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm sm:text-base"
            />
            <span
              onClick={() => togglePassword("confirmPassword")}
              className="absolute right-3 top-3 cursor-pointer text-gray-500 text-lg"
            >
              {showPassword.confirmPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 sm:py-3 rounded-md hover:bg-blue-600 transition text-sm sm:text-base"
          >
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
}
