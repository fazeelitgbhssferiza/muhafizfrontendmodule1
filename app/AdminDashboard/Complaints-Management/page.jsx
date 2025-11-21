"use client";

import { FaEdit, FaTrash } from "react-icons/fa";

export default function ComplaintsPage() {
  const complaints = [
    {
      id: "CMP001",
      type: "Child Abuse",
      location: "Model Town",
      status: "Pending",
      priority: "High",
      date: "2025-11-09",
    },
    {
      id: "CMP002",
      type: "Neglect",
      location: "Stadium Road",
      status: "Active",
      priority: "Medium",
      date: "2025-11-08",
    },
    {
      id: "CMP003",
      type: "Medical Emergency",
      location: "City Center",
      status: "Resolved",
      priority: "Low",
      date: "2025-11-07",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* HEADER */}
      <header className="bg-white shadow-md p-4">
        <h1 className="text-xl sm:text-2xl font-bold text-blue-700">
          Complaints Management
        </h1>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        {/* Table container */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 border border-gray-200 rounded-lg">
            <thead className="bg-gray-100">
              <tr>
                {[
                  "Tracking ID",
                  "Type",
                  "Location",
                  "Status",
                  "Priority",
                  "Date",
                  "Actions",
                ].map((head) => (
                  <th
                    key={head}
                    className="px-4 py-2 text-left text-sm sm:text-base font-medium text-gray-700 whitespace-nowrap"
                  >
                    {head}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {complaints.map((complaint, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-2 text-sm sm:text-base text-gray-600">
                    {complaint.id}
                  </td>
                  <td className="px-4 py-2 text-sm sm:text-base text-gray-600">
                    {complaint.type}
                  </td>
                  <td className="px-4 py-2 text-sm sm:text-base text-gray-600">
                    {complaint.location}
                  </td>
                  <td className="px-4 py-2 text-sm sm:text-base text-gray-600">
                    {complaint.status}
                  </td>
                  <td className="px-4 py-2 text-sm sm:text-base text-gray-600">
                    {complaint.priority}
                  </td>
                  <td className="px-4 py-2 text-sm sm:text-base text-gray-600">
                    {complaint.date}
                  </td>

                  {/* ACTIONS */}
                  <td className="px-4 py-2 flex items-center gap-3">
                    {/* Edit */}
                    <button
                      className="text-green-600 hover:text-green-800 text-lg"
                      title="Edit"
                    >
                      <FaEdit />
                    </button>

                    {/* Delete */}
                    <button
                      className="text-red-600 hover:text-red-800 text-lg"
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile hint */}
        <p className="mt-2 text-gray-500 text-sm sm:text-base">
          Swipe horizontally on small screens to see all columns.
        </p>
      </main>
    </div>
  );
}
