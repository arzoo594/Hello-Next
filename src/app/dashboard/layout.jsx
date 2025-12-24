"use client";
import React, { useState } from "react";
import Link from "next/link";

const DashBoardLayout = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Dashboard", path: "/dashboard" },

    { name: "Add Story", path: "/dashboard/add-story" },
    { name: "My Profile", path: "/dashboard/my-profile" },
    { name: "Home", path: "/" },
  ];

  return (
    <div className="flex h-screen bg-linear-60 from-sky-300 to-sky-600">
      {/* Sidebar / Drawer */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-linear-60 from-sky-300 to-sky-600 text-white transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0`}
      >
        <div className="p-6 text-2xl font-bold border-b border-slate-700">
          Dev Story
        </div>
        <nav className="mt-6">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              href={item.path}
              className="block px-6 py-3 hover:bg-slate-700 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="flex items-center justify-between px-6 py-4 bg-white shadow-sm lg:hidden">
          <button
            onClick={() => setIsOpen(true)}
            className="text-gray-500 focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              ></path>
            </svg>
          </button>
          <span className="text-xl font-bold text-slate-800">Dashboard</span>
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
          {children}
        </main>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black opacity-50 lg:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default DashBoardLayout;
