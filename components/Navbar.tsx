"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <a href="/" className="text-2xl font-bold text-primary">
          TRAVEL<span className="text-secondary">HUB</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 text-sm font-medium text-gray-700 lg:flex">

          <a href="/" className="hover:text-secondary">Home</a>
          <a href="#explore" className="hover:text-secondary">Explore</a>
          <a href="/flights" className="hover:text-secondary">Flights</a>
          <a href="/hotels" className="hover:text-secondary">Hotels</a>
          <a href="/restaurants" className="hover:text-secondary">Restaurants</a>
          <a href="/destinations" className="hover:text-secondary">Destinations</a>
          <a href="/trips" className="hover:text-secondary">Trip Planner</a>

        </div>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-4 lg:flex">
          <a href="/login" className="font-medium text-primary hover:text-secondary">
            Log In
          </a>

          <a
            href="/signup"
            className="rounded-full bg-secondary px-6 py-3 font-semibold text-white transition hover:bg-teal-700"
          >
            Sign Up
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl text-primary lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="flex flex-col gap-5 border-t border-gray-100 bg-white px-6 py-6 lg:hidden">

          <a href="/" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#explore" onClick={() => setMenuOpen(false)}>Explore</a>
          <a href="/flights" onClick={() => setMenuOpen(false)}>Flights</a>
          <a href="/hotels" onClick={() => setMenuOpen(false)}>Hotels</a>
          <a href="/restaurants" onClick={() => setMenuOpen(false)}>Restaurants</a>
          <a href="/destinations" onClick={() => setMenuOpen(false)}>Destinations</a>
          <a href="/trips" onClick={() => setMenuOpen(false)}>Trip Planner</a>

          <hr />

          <a href="/login">Log In</a>

          <a
            href="/signup"
            className="rounded-full bg-secondary px-5 py-3 text-center font-semibold text-white"
          >
            Sign Up
          </a>

        </div>
      )}
    </header>
  );
}