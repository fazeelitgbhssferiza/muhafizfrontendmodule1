"use client";

import { useState } from "react";
import {
  FaPhoneAlt,
  FaCalendarCheck,
  FaUserAlt,
  FaMapMarkerAlt,
  FaClipboardList,
} from "react-icons/fa";

export default function BookOurServices() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    location: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your service booking request has been submitted!");
  };

  // Services with colored circles
  const services = [
    {
      title: "Child Counseling",
      icon: (
        <div className="bg-blue-600 p-4 rounded-full inline-flex items-center justify-center">
          <FaUserAlt className="text-white text-2xl" />
        </div>
      ),
      desc: "Professional emotional and mental support for children.",
    },
    {
      title: "Emergency Helpline",
      icon: (
        <div className="bg-red-600 p-4 rounded-full inline-flex items-center justify-center">
          <FaPhoneAlt className="text-white text-2xl" />
        </div>
      ),
      desc: "Get immediate assistance for emergencies.",
    },
    {
      title: "Awareness Workshops",
      icon: (
        <div className="bg-yellow-500 p-4 rounded-full inline-flex items-center justify-center">
          <FaClipboardList className="text-white text-2xl" />
        </div>
      ),
      desc: "Book training sessions and awareness talks.",
    },
    {
      title: "On-Site Support",
      icon: (
        <div className="bg-green-600 p-4 rounded-full inline-flex items-center justify-center">
          <FaMapMarkerAlt className="text-white text-2xl" />
        </div>
      ),
      desc: "Our team visits your location to assist.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      {/* FULL WIDTH TITLE CARD */}
      <div className="bg-sky-500 text-white rounded-xl p-6 w-full text-center shadow-lg mb-10">
        <h1 className="text-3xl font-bold">Book Our Services</h1>
        <p className="text-white/90 mt-2 text-sm sm:text-base">
          Choose a service below or submit a booking request form.
        </p>
      </div>

      {/* SERVICES GRID */}
      <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-6 mb-16">
        {services.map((service, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-xl border shadow-md hover:shadow-xl transition text-center"
          >
            <div className="flex justify-center mb-4">{service.icon}</div>
            <h3 className="text-blue-700 font-semibold text-lg">
              {service.title}
            </h3>
            <p className="text-gray-600 text-sm mt-1">{service.desc}</p>
          </div>
        ))}
      </div>

      {/* BOOKING FORM */}
      <div className="bg-white shadow-lg p-8 rounded-xl border max-w-xl mx-auto">
        <h2 className="text-xl font-bold text-blue-800 mb-4 text-center">
          Request a Service
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name Field */}
          <div>
            <label className="block mb-1 font-medium">Full Name</label>
            <div className="flex items-center gap-2 border p-2 rounded">
              <FaUserAlt className="text-gray-500" />
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full outline-none"
                placeholder="Enter your full name"
              />
            </div>
          </div>

          {/* Phone Field */}
          <div>
            <label className="block mb-1 font-medium">Phone Number</label>
            <div className="flex items-center gap-2 border p-2 rounded">
              <FaPhoneAlt className="text-gray-500" />
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                className="w-full outline-none"
                placeholder="03XX-XXXXXXX"
              />
            </div>
          </div>

          {/* Service Dropdown */}
          <div>
            <label className="block mb-1 font-medium">Select Service</label>
            <div className="flex items-center gap-2 border p-2 rounded">
              <FaClipboardList className="text-gray-500" />
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                required
                className="w-full outline-none bg-transparent"
              >
                <option value="">Choose…</option>
                <option value="Child Counseling">Child Counseling</option>
                <option value="Emergency Helpline">Emergency Helpline</option>
                <option value="Awareness Workshop">Awareness Workshop</option>
                <option value="On-Site Support">On-Site Support</option>
              </select>
            </div>
          </div>

          {/* Location Field */}
          <div>
            <label className="block mb-1 font-medium">Location</label>
            <div className="flex items-center gap-2 border p-2 rounded">
              <FaMapMarkerAlt className="text-gray-500" />
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                required
                className="w-full outline-none"
                placeholder="City / Area"
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-700 text-white font-semibold py-3 rounded hover:bg-blue-600 transition flex items-center justify-center gap-2"
          >
            <FaCalendarCheck />
            Submit Booking Request
          </button>
        </form>
      </div>
    </div>
  );
}
