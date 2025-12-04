import React, { useState } from "react";
import { Link } from "react-router-dom";

const AdminNavbar = () => {
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/login"; // redirect to login
  };

  return (
    <nav className="bg-gray-800 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-blue-600">Filiflex</h1>

        {/* Desktop Logout Button */}
        <div className="hidden md:flex">
          <button
            onClick={handleLogout}
            className="px-4 py-2 border border-indigo-400 rounded hover:bg-indigo-400 hover:text-white transition"
          >
            Logout
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-gray-700 px-6 pb-4">
          <ul className="flex flex-col gap-4 text-lg">
            <li><Link to="/admin/dashboard">Dashboard</Link></li>
            <li><Link to="/admin/users">Manage Users</Link></li>
            <li><Link to="/admin/conversions">Conversions</Link></li>
          </ul>

          <button
            onClick={handleLogout}
            className="mt-4 px-5 py-2 rounded-full bg-indigo-400 hover:bg-indigo-300 transition"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default AdminNavbar;
