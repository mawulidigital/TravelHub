"use client";

import { useState } from "react";

export default function Hero() {
  const [activeTab, setActiveTab] = useState("Flights");

  return (
    <section className="relative flex min-h-[650px] items-center justify-center px-5 py-20">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=2000&q=85')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-5xl text-center text-white">

        <p className="mb-4 text-sm font-semibold uppercase tracking-[4px] text-teal-300">
          Your Journey Starts Here
        </p>

        <h1 className="text-4xl font-bold leading-tight md:text-6xl">
          Explore the World.
          <br />
          Plan Your Next Adventure.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base text-gray-200 md:text-lg">
          Discover flights, find exceptional places to stay, explore
          restaurants and organise your next trip — all in one place.
        </p>

        {/* Search Panel */}
        <div className="mx-auto mt-12 max-w-4xl rounded-2xl bg-white p-5 text-left shadow-2xl md:p-7">

          {/* Tabs */}
          <div className="mb-6 flex flex-wrap gap-3">

            {["Flights", "Hotels", "Restaurants"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-6 py-3 text-sm font-semibold transition ${
                  activeTab === tab
                    ? "bg-teal-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {tab}
              </button>
            ))}

          </div>

          {/* Search Fields */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                {activeTab === "Flights"
                  ? "Destination"
                  : activeTab === "Hotels"
                    ? "Where are you staying?"
                    : "Find restaurants"}
              </label>

              <input
                type="text"
                placeholder="Enter a destination"
                className="w-full rounded-lg border border-gray-300 px-4 py-4 text-gray-800 outline-none focus:border-teal-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                {activeTab === "Flights" ? "Departure Date" : "Date"}
              </label>

              <input
                type="date"
                className="w-full rounded-lg border border-gray-300 px-4 py-4 text-gray-700 outline-none focus:border-teal-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                {activeTab === "Flights" ? "Travellers" : "Guests"}
              </label>

              <select className="w-full rounded-lg border border-gray-300 px-4 py-4 text-gray-700 outline-none focus:border-teal-600">
                <option>1 Person</option>
                <option>2 People</option>
                <option>3 People</option>
                <option>4 People</option>
                <option>5+ People</option>
              </select>
            </div>

          </div>

          {/* Search Button */}
          <button
            className="mt-6 w-full rounded-lg bg-teal-600 py-4 font-bold text-white transition hover:bg-teal-700"
          >
            Search {activeTab}
          </button>

        </div>

      </div>

    </section>
  );
}