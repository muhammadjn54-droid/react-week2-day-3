import React from "react";
import img2 from "./assets/Container.png"

export default function Section2() {
  return (
    <div className="w-full max-w-8xl mx-auto p-4  font-sans">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col relative group">
          <div className="relative h-48 w-full bg-gray-200">
            <img
              src={img2}
              alt="California Sunset"
              className="w-full h-full object-cover"
            />

            <button className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm p-1.5 rounded-full shadow-sm hover:bg-white transition">
              <svg
                className="w-4 h-4 text-gray-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </button>

            <span className="absolute bottom-3 left-3 bg-yellow-400 text-black text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1 shadow-sm">
              ⚡ Exceptional
            </span>

            <span className="absolute bottom-3 right-3 bg-white text-black text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
              ★ 5.00
            </span>
          </div>

          <div className="p-4 flex flex-col flex-1 justify-between">
            <div>
              <h3 className="text-base font-bold text-gray-900 leading-tight">
                California Sunset/Twilight Boat Cruise
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                7 days 6 nights - Small group
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-gray-50 flex items-end justify-between">
              <div>
                <div className="flex items-baseline">
                  <span className="text-lg font-bold text-gray-900">
                    $35.62
                  </span>
                  <span className="text-[10px] text-gray-400 ml-1">
                    / person
                  </span>
                </div>
              </div>

              <div className="text-right">
                <p className="text-[9px] text-gray-400 mb-1">
                  Promotion will end in
                </p>
                <div className="flex gap-1">
                  <div className="text-center">
                    <span className="bg-gray-100 px-1 py-0.5 rounded font-bold text-xs">
                      228
                    </span>
                    <p className="text-[8px] text-gray-400">Days</p>
                  </div>
                  <div className="text-center">
                    <span className="bg-gray-100 px-1 py-0.5 rounded font-bold text-xs">
                      09
                    </span>
                    <p className="text-[8px] text-gray-400">Hours</p>
                  </div>
                  <div className="text-center">
                    <span className="bg-gray-100 px-1 py-0.5 rounded font-bold text-xs">
                      50
                    </span>
                    <p className="text-[8px] text-gray-400">Mins</p>
                  </div>
                  <div className="text-center">
                    <span className="bg-gray-100 px-1 py-0.5 rounded font-bold text-xs">
                      44
                    </span>
                    <p className="text-[8px] text-gray-400">Secs</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col justify-between p-4 relative">
          <div className="h-40 w-full rounded-2xl bg-gray-50/50 relative border border-dashed border-gray-200 flex items-center justify-center">
            <button className="absolute top-2 right-2 text-gray-400 hover:text-red-500">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </button>
            <span className="absolute bottom-2 right-2 bg-gray-100 text-gray-600 text-[10px] font-medium px-2 py-0.5 rounded-full">
              ★ 4.96 <span className="text-gray-400">(672 reviews)</span>
            </span>
          </div>

          <div className="mt-4 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold text-gray-900 leading-tight">
                California Sunset/Twilight Boat Cruise
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                2 days 3 nights - Family
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div>
                <span className="text-base font-bold text-gray-900">
                  $48.25
                </span>
                <span className="text-[10px] text-gray-400">/ person</span>
              </div>
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold px-4 py-2 rounded-full transition">
                Book Now
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col justify-between p-4 relative">
          <div className="h-40 w-full rounded-2xl bg-gray-50/50 relative border border-dashed border-gray-200">
            <button className="absolute top-2 right-2 text-gray-400">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </button>
            <span className="absolute bottom-2 right-2 bg-gray-100 text-gray-600 text-[10px] font-medium px-2 py-0.5 rounded-full">
              ★ 4.96 <span className="text-gray-400">(672 reviews)</span>
            </span>
          </div>
          <div className="mt-4 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold text-gray-900 leading-tight">
                NYC: Food Tastings and Culture Tour
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                3 days 3 nights - Company
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between">
              <div>
                <span className="text-base font-bold text-gray-900">
                  $17.32
                </span>
                <span className="text-[10px] text-gray-400">/ person</span>
              </div>
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold px-4 py-2 rounded-full transition">
                Book Now
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col justify-between p-4 relative">
          <div className="h-40 w-full rounded-2xl bg-gray-50/50 relative border border-dashed border-gray-200">
            <button className="absolute top-2 right-2 text-gray-400">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </button>
            <span className="absolute bottom-2 right-2 bg-gray-100 text-gray-600 text-[10px] font-medium px-2 py-0.5 rounded-full">
              ★ 4.96 <span className="text-gray-400">(672 reviews)</span>
            </span>
          </div>
          <div className="mt-4 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold text-gray-900 leading-tight">
                Grand Canyon Horseshoe Bend 2 days
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                7 days 6 nights - Small group
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between">
              <div>
                <span className="text-base font-bold text-gray-900">
                  $15.63
                </span>
                <span className="text-[10px] text-gray-400">/ person</span>
              </div>
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold px-4 py-2 rounded-full transition">
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
