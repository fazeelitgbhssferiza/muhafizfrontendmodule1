"use client";

import { FaEdit, FaTrash } from "react-icons/fa";

export default function NewsManagementPage() {
  const newsItems = [
    {
      title: "Child Safety Awareness",
      category: "Education",
      published: "Yes",
      featured: "No",
      date: "2025-11-09",
    },
    {
      title: "Medical Camp Update",
      category: "Health",
      published: "Yes",
      featured: "Yes",
      date: "2025-11-08",
    },
    {
      title: "Community Program Launch",
      category: "Community",
      published: "No",
      featured: "No",
      date: "2025-11-07",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* HEADER */}
      <header className="bg-white shadow-md p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0">
        <h1 className="text-xl sm:text-2xl font-bold text-blue-700">
          News & Updates Management
        </h1>
        <button className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm sm:text-base hover:bg-blue-700 self-start sm:self-auto">
          Add News
        </button>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 border border-gray-200 rounded-lg">
            <thead className="bg-gray-100">
              <tr>
                {["Title", "Category", "Published", "Featured", "Date", "Actions"].map(
                  (head) => (
                    <th
                      key={head}
                      className="px-4 py-2 text-left text-sm sm:text-base font-medium text-gray-700 whitespace-nowrap"
                    >
                      {head}
                    </th>
                  )
                )}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {newsItems.map((news, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-2 text-sm sm:text-base text-gray-600">
                    {news.title}
                  </td>
                  <td className="px-4 py-2 text-sm sm:text-base text-gray-600">
                    {news.category}
                  </td>
                  <td className="px-4 py-2 text-sm sm:text-base text-gray-600">
                    {news.published}
                  </td>
                  <td className="px-4 py-2 text-sm sm:text-base text-gray-600">
                    {news.featured}
                  </td>
                  <td className="px-4 py-2 text-sm sm:text-base text-gray-600">
                    {news.date}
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
