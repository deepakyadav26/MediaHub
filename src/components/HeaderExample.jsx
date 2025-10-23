import React, { useState } from "react";
import { Menu, User } from "lucide-react";

export default function HeaderExample() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <header className="flex items-center justify-between p-4 bg-gray-900 text-white sticky top-0 z-50">
      
      {/* Left: Hamburger + Logo */}
      <div className="flex items-center space-x-4">
        {/* Hamburger for mobile */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg hover:bg-gray-800 md:hidden"
          aria-label="Toggle menu"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Logo */}
        <div className="text-2xl font-bold">WatchHub</div>
      </div>

      {/* Center: Search bar */}
      <div className="flex-1 mx-4 hidden sm:flex">
        <input
          type="text"
          placeholder="Search"
          className="w-full px-4 py-2 rounded-l-full rounded-r-full border-none outline-none text-black"
        />
        <button className="bg-red-600 px-4 py-2 rounded-r-full hover:bg-red-700">
          Search
        </button>
      </div>

      {/* Right: Profile / User */}
      <div className="flex items-center space-x-4">
        <User className="w-6 h-6 cursor-pointer hover:text-gray-300" />
      </div>

      {/* Optional: Mobile search bar */}
      <div className={`sm:hidden mt-2 ${sidebarOpen ? "block" : "hidden"}`}>
        <input
          type="text"
          placeholder="Search"
          className="w-full px-4 py-2 rounded-full text-black"
        />
      </div>
    </header>
  );
}
