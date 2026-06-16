import React from "react";

export default function LuxuryLayout() {
  return (
    <div
      className="w-full min-h-screen py-12 px-4  font-sans"
     
    >
      <div className="max-w-7xl mx-auto space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-6">
          <div className="flex flex-col gap-6 max-w-lg">
            <span className="bg-white/80 border border-gray-200 text-gray-800 text-xs font-bold px-4 py-1.5 rounded-full self-start shadow-sm">
              Why Choose Us
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight tracking-tight">
              Dare to live the lift you’ve always wanted
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed">
              Discover how you can offset your adventure's carbon emissions and
              support the sustainable initiatives practiced by our operators
              worldwide.
            </p>

            <div className="flex items-center gap-3 mt-2">
              <a
                href="#"
                className="bg-black text-white px-5 py-2.5 rounded-xl flex items-center gap-3 hover:bg-gray-950 transition shadow-sm"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M3.609 1.814L13.783 12 3.609 22.186A2.227 2.227 0 0 1 3 20.598V3.402c0-.623.22-1.192.609-1.588zm11.29 9.068l2.972-1.721L5.352 2.079l9.547 8.803zm1.124 1.118l3.411-1.974a1.862 1.862 0 0 0 0-3.21l-3.411-1.975L12.98 12l3.043 3.038zM5.352 21.921l12.519-7.082-2.972-1.721-9.547 8.803z" />
                </svg>
                <div className="text-left">
                  <p className="text-[8px] uppercase text-gray-400 leading-none">
                    Get it on
                  </p>
                  <p className="text-xs font-bold leading-tight mt-0.5">
                    Google Play
                  </p>
                </div>
              </a>
              <a
                href="#"
                className="bg-black text-white px-5 py-2.5 rounded-xl flex items-center gap-3 hover:bg-gray-950 transition shadow-sm"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.22.67-2.94 1.52-.64.74-1.2 1.88-1.05 2.99 1.11.09 2.24-.54 2.9-1.45z" />
                </svg>
                <div className="text-left">
                  <p className="text-[8px] uppercase text-gray-400 leading-none">
                    Download on the
                  </p>
                  <p className="text-xs font-bold leading-tight mt-0.5">
                    App Store
                  </p>
                </div>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 relative">
            <div className="bg-[#EAFF00] rounded-[2.5rem] p-7 flex flex-col justify-between min-h-[260px] shadow-sm relative overflow-hidden">
              <div className="w-32 h-32 self-center mt-2">
                <img
                  src="https://images.unsplash.com/photo-1568254183919-78a4f43a2877?w=300"
                  alt="Suitcase"
                  className="w-full h-full object-contain mix-blend-multiply"
                />
              </div>
              <div>
                <h4 className="text-xl font-black text-gray-900 tracking-tight">
                  4500+ Destination
                </h4>
                <p className="text-[11px] text-gray-700/80 mt-1 font-medium leading-snug">
                  Our expert team handpicked all destinations in this site.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-[2.5rem] p-7 flex flex-col justify-between min-h-[260px] shadow-sm border border-gray-100/60 relative overflow-hidden">
              <div className="w-full h-24 rounded-2xl overflow-hidden bg-gray-50">
                <img
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400"
                  alt="Operator"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-4">
                <h4 className="text-xl font-black text-gray-900 tracking-tight">
                  Great 24/7 Support
                </h4>
                <p className="text-[11px] text-gray-400 mt-1 leading-snug">
                  We are here to help, before, during, and even after your trip.
                </p>
              </div>
            </div>

            <div className="bg-[#E7E9ED] rounded-[2.5rem] p-7 flex flex-col justify-between min-h-[260px] shadow-sm relative overflow-hidden">
              <div>
                <h4 className="text-xl font-black text-gray-900 tracking-tight">
                  Fast Booking
                </h4>
                <p className="text-[11px] text-gray-500 mt-0.5 font-medium">
                  Secure payment
                </p>
              </div>
              <div className="absolute bottom-0 right-0 left-0 h-36 overflow-hidden flex justify-center">
                <img
                  src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=300"
                  alt="Traveler"
                  className="w-full h-full object-cover object-top rounded-t-2xl"
                />
              </div>
            </div>

            <div className="bg-[#F39C12] rounded-[2.5rem] p-7 flex flex-col justify-between min-h-[260px] shadow-sm text-white relative overflow-hidden">
              <div>
                <h4 className="text-xl font-black tracking-tight">
                  Best Price
                </h4>
                <p className="text-[11px] text-orange-100/80 mt-1 leading-snug">
                  Price match within 48 hours of order confirmation.
                </p>
              </div>
              <div className="w-full h-28 mt-4 flex justify-end items-end">
                <img
                  src="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=300"
                  alt="Piggy bank"
                  className="w-28 h-28 object-contain brightness-110"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
