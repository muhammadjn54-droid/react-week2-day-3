import React from "react";
import Card from "./Card.jsx";
export default function TopHotels() {
  return (
    <div>
      <div
        className="w-full  py-16 px-8 bg-[#FFF1ED] bg-cover bg-center font-sans"
        style={{
          backgroundImage:
            "url('data:image/svg+xml,%3Csvg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'100\\' height=\\'100\\' viewBox=\\'0 0 100 100\\'%3E%3Cpath d=\\'M0 50 Q 25 25, 50 50 T 100 50\\' fill=\\'none\\' stroke=\\'%23FADCD5\\' stroke-width=\\'1\\'/%3E%3Cpath d=\\'M0 20 Q 25 45, 50 20 T 100 20\\' fill=\\'none\\' stroke=\\'%23FADCD5\\' stroke-width=\\'1\\'/%3E%3Cpath d=\\'M0 80 Q 25 55, 50 80 T 100 80\\' fill=\\'none\\' stroke=\\'%23FADCD5\\' stroke-width=\\'1\\'/%3E%3C/svg%3E')",
        }}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900">
              Top Rated Hotels
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Quality as judged by customers. Book at the ideal price!
            </p>
          </div>
          <button className="bg-black text-white text-xs font-medium px-5 py-2.5 rounded-full hover:bg-gray-800 transition">
            View More ➔
          </button>
        </div>

        <Card />
        
      </div>
    </div>
  );
}
