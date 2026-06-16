import React from 'react'
import contenerimage from "./assets/Container (1).png"
import contenerimage2 from "./assets/Container (2).png"
import contenerimage3 from "./assets/Container (3).png"
export default function Card() {
  return (
    <div className="w-[90%] mx-auto py-10">
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col justify-between relative">
          <div className="relative h-48 w-full bg-gray-50">
            <img
              src={contenerimage}
              alt="California Sunset"
              className="w-full h-full object-cover"
            />
            <button className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm p-1.5 rounded-full text-gray-700 hover:text-red-500 transition">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
            <span className="absolute bottom-3 right-3 bg-white text-black text-[10px] font-bold px-2 py-1 rounded-full shadow-sm">
              ★ 4.96 <span className="text-gray-400 font-normal">(672)</span>
            </span>
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between bg-white">
            <div>
              <h3 className="text-sm font-bold text-gray-900 leading-snug min-h-[40px] line-clamp-2">
                California Sunset/Twilight Boat Cruise
              </h3>
              <div className="flex items-center gap-1 text-xs text-gray-400 mt-2">
                <span>📍</span> Manchester, England
              </div>
            </div>
            <div className="mt-5 pt-3 border-t border-gray-50 flex items-center justify-between">
              <div>
                <span className="text-base font-bold text-gray-900">$48.25</span>
                <span className="text-[10px] text-gray-400"> / person</span>
              </div>
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold px-4 py-2 rounded-full transition">
                Book Now
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col justify-between relative">
          <div className="relative h-48 w-full bg-gray-50">
            <img
              src={contenerimage3}
              alt="California Sunset"
              className="w-full h-full object-cover"
            />
            <button className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm p-1.5 rounded-full text-gray-700 hover:text-red-500 transition">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
            <span className="absolute bottom-3 right-3 bg-white text-black text-[10px] font-bold px-2 py-1 rounded-full shadow-sm">
              ★ 4.96 <span className="text-gray-400 font-normal">(672)</span>
            </span>
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between bg-white">
            <div>
              <h3 className="text-sm font-bold text-gray-900 leading-snug min-h-[40px] line-clamp-2">
                California Sunset/Twilight Boat Cruise
              </h3>
              <div className="flex items-center gap-1 text-xs text-gray-400 mt-2">
                <span>📍</span> Manchester, England
              </div>
            </div>
            <div className="mt-5 pt-3 border-t border-gray-50 flex items-center justify-between">
              <div>
                <span className="text-base font-bold text-gray-900">$48.25</span>
                <span className="text-[10px] text-gray-400"> / person</span>
              </div>
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold px-4 py-2 rounded-full transition">
                Book Now
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col justify-between relative">
          <div className="relative h-48 w-full bg-gray-50">
            <img
              src={contenerimage2}
              alt="California Sunset"
              className="w-full h-full object-cover"
            />
            <button className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm p-1.5 rounded-full text-gray-700 hover:text-red-500 transition">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
            <span className="absolute bottom-3 right-3 bg-white text-black text-[10px] font-bold px-2 py-1 rounded-full shadow-sm">
              ★ 4.96 <span className="text-gray-400 font-normal">(672)</span>
            </span>
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between bg-white">
            <div>
              <h3 className="text-sm font-bold text-gray-900 leading-snug min-h-[40px] line-clamp-2">
                California Sunset/Twilight Boat Cruise
              </h3>
              <div className="flex items-center gap-1 text-xs text-gray-400 mt-2">
                <span>📍</span> Manchester, England
              </div>
            </div>
            <div className="mt-5 pt-3 border-t border-gray-50 flex items-center justify-between">
              <div>
                <span className="text-base font-bold text-gray-900">$48.25</span>
                <span className="text-[10px] text-gray-400"> / person</span>
              </div>
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold px-4 py-2 rounded-full transition">
                Book Now
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col justify-between relative">
          <div className="relative h-48 w-full bg-gray-50">
            <img
              src={contenerimage}
              alt="California Sunset"
              className="w-full h-full object-cover"
            />
            <button className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm p-1.5 rounded-full text-gray-700 hover:text-red-500 transition">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
            <span className="absolute bottom-3 right-3 bg-white text-black text-[10px] font-bold px-2 py-1 rounded-full shadow-sm">
              ★ 4.96 <span className="text-gray-400 font-normal">(672)</span>
            </span>
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between bg-white">
            <div>
              <h3 className="text-sm font-bold text-gray-900 leading-snug min-h-[40px] line-clamp-2">
                California Sunset/Twilight Boat Cruise
              </h3>
              <div className="flex items-center gap-1 text-xs text-gray-400 mt-2">
                <span>📍</span> Manchester, England
              </div>
            </div>
            <div className="mt-5 pt-3 border-t border-gray-50 flex items-center justify-between">
              <div>
                <span className="text-base font-bold text-gray-900">$48.25</span>
                <span className="text-[10px] text-gray-400"> / person</span>
              </div>
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold px-4 py-2 rounded-full transition">
                Book Now
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}