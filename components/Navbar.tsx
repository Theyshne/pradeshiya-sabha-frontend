"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center">
              <span className="text-blue-900 font-bold text-xs">PS</span>
            </div>
            <div>
              <p className="font-bold text-blue-900 text-sm leading-tight">Pradeshiya Sabha</p>
              <p className="text-gray-500 text-xs">ADALACHCHENAI</p>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-blue-700 font-semibold text-sm border-b-2 border-blue-700 pb-0.5">
              Home
            </Link>
            <Link href="/service" className="text-gray-600 hover:text-blue-700 text-sm transition-colors">
              Service
            </Link>
            <Link href="/complaint" className="text-gray-600 hover:text-blue-700 text-sm transition-colors">
              Complaint
            </Link>
            <Link href="/contact" className="text-gray-600 hover:text-blue-700 text-sm transition-colors">
              Contact
            </Link>
          </div>

          {/* Sign Up Button */}
          <div className="hidden md:block">
            <Link
              href="/signup"
              className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold px-5 py-2 rounded-md text-sm transition-colors"
            >
              Sign up
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 rounded-md text-gray-600"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <div className="w-5 h-0.5 bg-gray-600 mb-1"></div>
            <div className="w-5 h-0.5 bg-gray-600 mb-1"></div>
            <div className="w-5 h-0.5 bg-gray-600"></div>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-3">
            <Link href="/" className="text-blue-700 font-semibold text-sm">Home</Link>
            <Link href="/service" className="text-gray-600 text-sm">Service</Link>
            <Link href="/complaint" className="text-gray-600 text-sm">Complaint</Link>
            <Link href="/contact" className="text-gray-600 text-sm">Contact</Link>
            <Link href="/signup" className="bg-yellow-400 text-blue-900 font-bold px-4 py-2 rounded-md text-sm w-fit">
              Sign up
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
