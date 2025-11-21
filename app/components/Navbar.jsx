"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, LogIn, LogOut, Menu, X } from "lucide-react";
import EmergencyPopup from "./EmergencyPopup";

export default function Navbar({ initialLoginState }) {
  const [mounted, setMounted] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(initialLoginState || false);
  const [openPopup, setOpenPopup] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const token = localStorage.getItem("authToken");
    setIsLoggedIn(!!token);

    const handleStorageChange = () => {
      const updatedToken = localStorage.getItem("authToken");
      setIsLoggedIn(!!updatedToken);
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  if (!mounted) return null;

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("loginAs");
    setIsLoggedIn(false);
  };

  return (
    <>
      {/* NAVBAR */}
      <header className="w-full sticky top-0 z-50 bg-blue-500 shadow-md">
        <div className="text-white text-xs sm:text-sm py-2 px-4 flex flex-col sm:flex-row justify-between items-center gap-2">

          <div className="text-center sm:text-left w-full sm:w-auto">
            📞 Helpline: 1121 | 📧 pm.swdfata@gmail.com
          </div>

          {/* Mobile Menu Button */}
          <button
            className="sm:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Menu Items */}
          <div
            className={`flex flex-col sm:flex-row gap-2 w-full sm:w-auto mt-2 sm:mt-0 ${
              mobileMenuOpen ? "flex" : "hidden sm:flex"
            }`}
          >
            <Link
              href="#"
              className="hover:underline px-3 py-1 text-white text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              Track Your Complaint
            </Link>

            {/* Emergency Button */}
            <button
              onClick={() => {
                setOpenPopup(true);
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-1 font-bold bg-red-700 text-white px-3 py-1 rounded hover:bg-red-800 transition w-full sm:w-auto"
            >
              <AlertTriangle className="w-4 h-4" />
              EMERGENCY
            </button>

            {/* Login / Logout */}
            {!isLoggedIn ? (
              <Link
                href="/auth/login"
                className="flex items-center justify-center gap-1 font-bold bg-white text-blue-700 px-3 py-1 rounded hover:bg-gray-100 transition w-full sm:w-auto"
                onClick={() => setMobileMenuOpen(false)}
              >
                <LogIn className="w-4 h-4" />
                Login
              </Link>
            ) : (
              <button
                onClick={() => {
                  handleLogout();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-1 font-bold bg-red-700 text-white px-3 py-1 rounded hover:bg-red-800 transition w-full sm:w-auto"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            )}
          </div>
        </div>
      </header>

      {/* EMERGENCY POPUP NOW OUTSIDE HEADER AND ALWAYS ON TOP */}
      <EmergencyPopup open={openPopup} onClose={() => setOpenPopup(false)} />
    </>
  );
}
