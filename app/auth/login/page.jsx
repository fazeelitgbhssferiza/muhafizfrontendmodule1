"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiRequest } from "@/app/authservice/page";
import { FaUser, FaUserCog } from "react-icons/fa";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [role, setRole] = useState("user");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // ---------------------- HANDLE LOGIN ----------------------
  const handleLogin = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setMessage("");

    try {
      let response;

      // ------------------ ADMIN LOGIN ------------------
      if (role === "admin") {
        response = await apiRequest("/admins/loginAdmin", {
          method: "POST",
          data: form,
          includeAuth: false,
        });

        // If failed → stay on login page
        if (!response?.data?.token) {
          setMessage("❌ " + (response?.data?.message || "Invalid Email or Password!"));
          setLoading(false);
          return;
        }

        // Success
        localStorage.setItem("authToken", response.data.token);
        localStorage.setItem("loginAs", "admin");
        router.push("/AdminDashboard");
        return;
      }

      // ------------------ USER LOGIN ------------------
      response = await apiRequest("/users/login", {
        method: "POST",
        data: form,
        includeAuth: false,
      });

      if (!response?.data?.token) {
        setMessage("❌ " + (response?.data?.message || "Invalid Email or Password!"));
        setLoading(false);
        return;
      }

      localStorage.setItem("authToken", response.data.token);
      localStorage.setItem("loginAs", "user");
      router.push("/");
      return;

    } catch (err) {
      console.log("Login Error:", err.response?.data);
      setMessage("❌ " + (err.response?.data?.message || "Invalid Email or Password!"));
    }

    setLoading(false);
  };

  // ---------------------- RETURN UI ----------------------
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8">
      <div className="bg-white w-full max-w-sm p-6 rounded-xl shadow-lg space-y-5">

        {/* Role Icon */}
        <div className="flex justify-center text-4xl">
          {role === "admin" ? (
            <FaUserCog className="text-blue-700" />
          ) : (
            <FaUser className="text-green-600" />
          )}
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-center">Login</h2>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            className="w-full border px-3 py-3 rounded-lg text-base focus:ring-2 focus:ring-blue-400 focus:outline-none"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border px-3 py-3 rounded-lg text-base focus:ring-2 focus:ring-blue-400 focus:outline-none"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />

          <select
            className="w-full border px-3 py-3 rounded-lg text-base focus:ring-2 focus:ring-blue-400 focus:outline-none"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="user">Login As User</option>
            <option value="admin">Login As Admin</option>
          </select>

          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-blue-700 text-white py-3 rounded-lg text-base font-medium hover:bg-blue-800 transition 
            ${loading && "opacity-50 cursor-not-allowed"}`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Message */}
        {message && (
          <p className="text-center text-red-600 font-medium text-base">
            {message}
          </p>
        )}

        {/* Links */}
        <p className="text-center text-base">
          <Link href="/auth/resetPassword" className="text-blue-700 font-semibold hover:underline">
            Reset Password?
          </Link>
        </p>

        <p className="text-center text-base">
          Don’t have an account?{" "}
          <Link href="/auth/signup" className="text-blue-700 font-semibold hover:underline">
            Signup
          </Link>
        </p>

      </div>
    </div>
  );
}
