import React from "react";
export default function Section() {
  return (
    <div className="w-full max-w-6xl mx-auto p-4 bg-white font-sans">
      {/* Сатри боло: Ҷустуҷӯ ва Категорияҳо */}
      <div className="flex flex-col md:flex-row items-center justify-between border border-gray-200 rounded-full p-2 shadow-sm bg-gray-50/50">
        {/* Ҷустуҷӯ */}
        <div className="flex items-center flex-1 px-4 w-full">
          <svg
            className="w-5 h-5 text-gray-400 mr-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="What are you looking for?"
            className="w-full bg-transparent border-none outline-none text-gray-700 placeholder-gray-400 text-sm"
          />
        </div>

        {/* Категорияҳои асосӣ */}
        <div className="flex items-center space-x-1 md:space-x-2 mt-2 md:mt-0 overflow-x-auto w-full md:w-auto px-2 justify-end text-sm">
          <button className="bg-black text-white px-5 py-2 rounded-full font-medium whitespace-nowrap">
            Tours
          </button>
          <button className="text-gray-600 hover:bg-gray-100 px-4 py-2 rounded-full font-medium whitespace-nowrap">
            Hotels
          </button>
          <button className="text-gray-600 hover:bg-gray-100 px-4 py-2 rounded-full font-medium whitespace-nowrap">
            Tickets
          </button>
          <button className="text-gray-600 hover:bg-gray-100 px-4 py-2 rounded-full font-medium whitespace-nowrap">
            Rental
          </button>
          <button className="text-gray-600 hover:bg-gray-100 px-4 py-2 rounded-full font-medium whitespace-nowrap">
            Activities
          </button>
        </div>
      </div>

      {/* Сатри поён: Филтрҳо ва Батартибдарорӣ */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-4 gap-4">
        {/* Филтрҳо */}
        <div className="flex flex-wrap gap-2 text-xs md:text-sm">
          {/* Намунаи як тугмаи филтр */}
          <button className="flex items-center bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-full border border-gray-200">
            Categories <span className="ml-2">▼</span>
          </button>
          <button className="flex items-center bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-full border border-gray-200">
            Duration <span className="ml-2">▼</span>
          </button>
          <button className="flex items-center bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-full border border-gray-200">
            Review / Rating <span className="ml-2">▼</span>
          </button>
          <button className="flex items-center bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-full border border-gray-200">
            Price range <span className="ml-2">▼</span>
          </button>
          <button className="flex items-center bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-full border border-gray-200">
            Language <span className="ml-2">▼</span>
          </button>
        </div>

        {/* Батартибдарорӣ (Sort) */}
        <div className="w-full sm:w-auto flex justify-end">
          <button className="flex items-center text-xs md:text-sm text-gray-700 border border-gray-300 px-4 py-2 rounded-full hover:bg-gray-50">
            Sort from High to Low <span className="ml-2">⇅</span>
          </button>
        </div>
      </div>
    </div>
  );
}
