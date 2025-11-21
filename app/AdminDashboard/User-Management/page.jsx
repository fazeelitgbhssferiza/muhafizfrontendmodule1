"use client";

import {
  AiOutlineUserAdd,
  AiOutlineUser,
  AiOutlineTeam,
  AiOutlineDelete,
  AiOutlineEdit,
} from "react-icons/ai";
import { FaUserShield } from "react-icons/fa";

export default function UserManagement() {
  const regularUsers = [
    { name: "John Doe", email: "john@example.com" },
    { name: "Jane Smith", email: "jane@example.com" },
  ];

  const adminUsers = [
    { name: "Admin One", email: "admin1@example.com" },
    { name: "Admin Two", email: "admin2@example.com" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 md:p-10">
      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold">User Management</h1>
        <p className="text-gray-600">
          Manage users, invite new members, and assign permissions
        </p>
      </div>

      {/* INVITE BUTTONS */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <button className="flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg shadow">
          <AiOutlineUserAdd className="w-5 h-5" />
          Invite User
        </button>

        <button className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg shadow">
          <FaUserShield className="w-5 h-5" />
          Invite Admin
        </button>
      </div>

      {/* USERS LIST */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {/* Regular Users */}
        <div className="p-4 border rounded-lg bg-white">
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <AiOutlineUser className="w-5 h-5 text-sky-600" />
            Regular Users
          </h3>
          <p className="text-gray-600 text-sm mt-1 mb-2">
            Can submit complaints, access resources, and track their submissions
          </p>
          {regularUsers.map((user, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between py-2 border-b last:border-b-0"
            >
              <div>
                <p className="text-gray-700 font-medium">{user.name}</p>
                <p className="text-gray-500 text-sm">{user.email}</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="text-green-600 hover:text-green-800" title="Edit">
                  <AiOutlineEdit />
                </button>
                <button className="text-red-600 hover:text-red-800" title="Delete">
                  <AiOutlineDelete />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Admin Users */}
        <div className="p-4 border rounded-lg bg-white">
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <FaUserShield className="w-5 h-5 text-purple-600" />
            Admin Users
          </h3>
          <p className="text-gray-600 text-sm mt-1 mb-2">
            Full system access, can manage content, users, and handle complaints
          </p>
          {adminUsers.map((admin, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between py-2 border-b last:border-b-0"
            >
              <div>
                <p className="text-gray-700 font-medium">{admin.name}</p>
                <p className="text-gray-500 text-sm">{admin.email}</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="text-green-600 hover:text-green-800" title="Edit">
                  <AiOutlineEdit />
                </button>
                <button className="text-red-600 hover:text-red-800" title="Delete">
                  <AiOutlineDelete />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* HOW TO INVITE */}
      <div className="bg-white rounded-lg p-4 shadow-md">
        <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
          <AiOutlineTeam className="w-6 h-6 text-green-600" />
          How to Invite Users:
        </h3>

        <ol className="list-decimal pl-5 text-gray-700 space-y-2">
          <li>Click "Invite User" or "Invite Admin" button above</li>
          <li>Enter the user's email address and full name</li>
          <li>Select the appropriate role (User or Admin)</li>
          <li>The user will receive an email invitation to create their account</li>
          <li>They can then log in with the credentials they create</li>
        </ol>
      </div>
    </div>
  );
}
