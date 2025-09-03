import React from "react";

function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-4 bg-white shadow-md">
      <h1 className="text-2xl font-bold text-teal-600">PEDIA</h1>
      <ul className="flex gap-6">
        <li>Home</li>
        <li>Courses</li>
        <li>Careers</li>
        <li>Blog</li>
        <li>About Us</li>
      </ul>
      <button className="bg-teal-500 text-white px-4 py-2 rounded-md">
        Login
      </button>
    </nav>
  );
}

export default Navbar;
