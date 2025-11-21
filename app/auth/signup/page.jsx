"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FaUser, FaUserCog } from "react-icons/fa";
import { apiRequest } from "@/app/authservice/page";

export default function SignupPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    secret: "", // secret key field
  });
  const [role, setRole] = useState("user");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const SECRET_KEY = "key2025"; // Admin secret key

  const handleSignup = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setMessage("");

    // Password validation
    if (form.password !== form.confirmPassword) {
      setMessage("❌ Passwords do not match!");
      setLoading(false);
      return;
    }

    // Secret key validation for admin
    if (role === "admin" && form.secret !== SECRET_KEY) {
      setMessage("❌ Wrong Secret Key!");
      setLoading(false);
      return;
    }

    try {
      let response;

      if (role === "admin") {
        // Admin signup
        response = await apiRequest("/admins/signupAdmin", {
          method: "POST",
          data: { 
            username: form.username,
            email: form.email, 
            password: form.password 
          },
          includeAuth: false,
        });
      } else {
        // User signup
        response = await apiRequest("/users/signup", {
          method: "POST",
          data: { 
            username: form.username,
            email: form.email, 
            password: form.password 
          },
          includeAuth: false,
        });
      }

      // ✅ Navigate to login after successful signup
      setMessage(response.data?.message || "Account created successfully!");
      router.push("/auth/login");

    } catch (err) {
      console.log("Signup Error:", err.response?.data);
      setMessage("❌ " + (err.response?.data?.message || "Signup failed!"));
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-6">
      <div className="bg-white w-full max-w-sm p-5 sm:p-6 rounded-xl shadow-lg space-y-4 sm:space-y-5">

        {/* Dynamic Icon */}
        <div className="flex justify-center mb-3 text-3xl sm:text-4xl">
          {role === "admin" ? <FaUserCog className="text-blue-700" /> : <FaUser className="text-green-600" />}
        </div>

        {/* Title */}
        <h2 className="text-xl sm:text-2xl font-bold text-center">Create Account</h2>

        {/* Form */}
        <form className="space-y-3 sm:space-y-4" onSubmit={handleSignup}>
          
          {/* Username */}
          <input
            type="text"
            placeholder="Username"
            className="w-full border px-3 py-2 sm:py-2.5 rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-blue-400 focus:outline-none"
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            required
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            className="w-full border px-3 py-2 sm:py-2.5 rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-blue-400 focus:outline-none"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            className="w-full border px-3 py-2 sm:py-2.5 rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-blue-400 focus:outline-none"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />

          {/* Confirm Password */}
          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full border px-3 py-2 sm:py-2.5 rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-blue-400 focus:outline-none"
            onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
            required
          />

          {/* Secret Key - only for admin */}
          {role === "admin" && (
            <input
              type="text"
              placeholder="Enter Secret Key"
              className="w-full border px-3 py-2 sm:py-2.5 rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-blue-400 focus:outline-none"
              onChange={(e) => setForm({ ...form, secret: e.target.value })}
              required
            />
          )}

          {/* Role Select */}
          <select
            className="w-full border px-3 py-2 sm:py-2.5 rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-blue-400 focus:outline-none"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="user">Sign Up as User</option>
            <option value="admin">Sign Up as Admin</option>
          </select>

          {/* Signup Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-blue-700 text-white py-2 sm:py-2.5 rounded-lg hover:bg-blue-800 transition text-sm sm:text-base 
              ${loading && "opacity-50 cursor-not-allowed"}`}
          >
            {loading ? "Creating..." : "Sign Up"}
          </button>
        </form>

        {/* Status Message */}
        {message && (
          <p className="text-center text-red-600 font-medium text-sm sm:text-base">
            {message}
          </p>
        )}

        {/* Login Link */}
        <p className="text-center text-sm sm:text-base">
          Already have an account?{" "}
          <Link href="/auth/login" className="text-blue-700 font-semibold hover:underline">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}
