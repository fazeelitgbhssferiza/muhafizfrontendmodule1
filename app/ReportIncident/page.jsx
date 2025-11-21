"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Upload,
  User,
  Phone,
  Mail,
  FileText,
  MapPin,
  File,
  FileWarning,
  ShieldCheck,
  Send,
} from "lucide-react";

export default function ReportIncident() {
  const [anonymous, setAnonymous] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 pb-16">

      {/* Header Section */}
      <div className="bg-red-700 text-white py-8 sm:py-10 text-center flex flex-col items-center px-4">
        <div className="flex items-center gap-2">
          <FileWarning className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
          <h1 className="text-2xl sm:text-3xl font-bold">Report a Concern</h1>
        </div>
        <p className="mt-2 text-gray-200 text-sm sm:text-base">
          Your report will be handled confidentially
        </p>
      </div>

      {/* Description */}
      <div className="max-w-3xl mx-auto mt-5 px-4 text-gray-700 flex items-start gap-2">
        <ShieldCheck className="w-5 h-5 text-red-700 mt-0.5 shrink-0" />
        <p className="text-sm leading-relaxed">
          All information provided will be kept confidential. You can choose to remain anonymous.
          For emergencies, please call <strong>1121</strong> immediately.
        </p>
      </div>

      {/* CENTERED FORM CONTAINER */}
      <div className="flex justify-center px-4">
        <div className="w-full max-w-3xl bg-white mt-6 sm:mt-8 p-5 sm:p-6 rounded-xl shadow-md">

          <h2 className="text-lg sm:text-xl font-semibold mb-4">Complaint Details</h2>

          <form className="space-y-5">

            {/* Complaint Type */}
            <div>
              <label className="font-medium text-sm sm:text-base">Type of Complaint *</label>
              <select className="w-full mt-1 border border-gray-200 px-3 py-2 rounded-lg bg-white text-sm sm:text-base">
                <option>Select complaint type</option>
              </select>
            </div>

            {/* Anonymous Check */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={anonymous}
                onChange={() => setAnonymous(!anonymous)}
                className="w-5 h-5"
              />
              <label className="font-medium text-sm sm:text-base">
                Submit complaint anonymously
              </label>
            </div>

            {/* Your Name / Phone / Email */}
            {!anonymous && (
              <>
                <div>
                  <label className="font-medium text-sm sm:text-base">Your Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full mt-1 border border-gray-200 px-3 py-2 rounded-lg text-sm sm:text-base"
                  />
                </div>

                <div>
                  <label className="font-medium text-sm sm:text-base">Your Phone</label>
                  <input
                    type="text"
                    placeholder="Enter phone number"
                    className="w-full mt-1 border border-gray-200 px-3 py-2 rounded-lg text-sm sm:text-base"
                  />
                </div>

                <div>
                  <label className="font-medium text-sm sm:text-base">Your Email</label>
                  <input
                    type="email"
                    placeholder="Enter email address"
                    className="w-full mt-1 border border-gray-200 px-3 py-2 rounded-lg text-sm sm:text-base"
                  />
                </div>
              </>
            )}

            {/* Victim Name */}
            <div>
              <label className="font-medium text-sm sm:text-base">
                Victim Name (if applicable)
              </label>
              <input
                type="text"
                placeholder="Enter victim name"
                className="w-full mt-1 border border-gray-200 px-3 py-2 rounded-lg text-sm sm:text-base"
              />
            </div>

            {/* Victim Age */}
            <div>
              <label className="font-medium text-sm sm:text-base">Victim Age</label>
              <input
                type="number"
                placeholder="Enter age"
                className="w-full mt-1 border border-gray-200 px-3 py-2 rounded-lg text-sm sm:text-base"
              />
            </div>

            {/* Location */}
            <div>
              <label className="font-medium text-sm sm:text-base">Location/Address *</label>
              <input
                type="text"
                placeholder="Enter location"
                className="w-full mt-1 border border-gray-200 px-3 py-2 rounded-lg text-sm sm:text-base"
              />
            </div>

            {/* District */}
            <div>
              <label className="font-medium text-sm sm:text-base">District *</label>
              <input
                type="text"
                placeholder="Enter district name"
                className="w-full mt-1 border border-gray-200 px-3 py-2 rounded-lg text-sm sm:text-base"
              />
            </div>

            {/* Detailed Description */}
            <div>
              <label className="font-medium text-sm sm:text-base">
                Detailed Description *
              </label>
              <textarea
                rows="5"
                className="w-full mt-1 border border-gray-200 px-3 py-2 rounded-lg text-sm sm:text-base"
                placeholder="Please provide detailed information about the incident..."
              ></textarea>
            </div>

            {/* Evidence Upload */}
            <div>
              <label className="font-medium text-sm sm:text-base">
                Evidence/Supporting Documents (Optional)
              </label>
              <div className="mt-1 border border-gray-200 px-4 py-3 rounded-lg bg-gray-50">
                <input type="file" multiple className="w-full text-sm sm:text-base" />
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  Upload photos, documents, or other evidence (Max 5 files)
                </p>
              </div>
            </div>

            {/* Submit Button */}
            <button className="w-full bg-red-700 text-white py-3 rounded-lg font-semibold hover:bg-red-800 transition flex items-center justify-center gap-2 text-sm sm:text-base">
              <Send className="w-5 h-5" />
              Submit Complaint
            </button>

          </form>
        </div>
      </div>

      {/* Back to Home */}
      <div className="text-center mt-6">
        <Link href="/" className="text-red-700 font-medium hover:underline text-sm sm:text-base">
          ← Back to Home
        </Link>
      </div>

    </div>
  );
}
