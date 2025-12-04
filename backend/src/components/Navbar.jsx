import React, { useState } from "react";
import { Link } from "react-router-dom";


const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="bg-[#e3e6eb] shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">

          {/* Logo */}
          <h1 className="text-3xl font-bold text-blue-600">Filiflex</h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-14 text-[20px] items-center">
  <li className="cursor-pointer hover:text-blue-600">
    <Link to="/">Home</Link>
  </li>
  <li className="cursor-pointer hover:text-blue-600">
    <Link to="/services">Services</Link>
  </li>
  <li className="cursor-pointer hover:text-blue-600">
    <Link to="/contact">Contact</Link>
  </li>
  <li className="cursor-pointer hover:text-blue-600">
    <Link to="/about">About</Link>
  </li>
</ul>

          {/* Desktop Buttons */}
          <div className="flex gap-4">
        <Link
          to="/login"
          className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-600 hover:text-white transition"
        >
          Login
        </Link>

        <Link
          to="/signup"
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        >
          Signup
        </Link>
      </div>

          {/* Mobile Hamburger Menu */}
          <button
            className="md:hidden text-3xl"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {open && (
          <div className="md:hidden bg-[#e3e6eb] px-6 pb-4 animate-fadeIn">
            <ul className="flex flex-col gap-4 text-[18px]">
              <li className="cursor-pointer hover:text-blue-600">Home</li>
              <li className="cursor-pointer hover:text-blue-600">Services</li>
              <li className="cursor-pointer hover:text-blue-600">Contact</li>
              <li className="cursor-pointer hover:text-blue-600">About</li>
            </ul>

            <div className="mt-4 flex flex-col gap-3">
              <button className="text-[18px] px-5 py-2 rounded-full bg-[#a0cbf9] hover:bg-blue-300 transition">
                Login
              </button>
              <button className="text-[18px] px-5 py-2 rounded-full bg-[#a0cbf9] hover:bg-blue-300 transition">
                Signup
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
