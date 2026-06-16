import React from "react";
import imgcha from "./assets/Container (4).png";
import imgcha2 from "./assets/Container (5).png";
import imgcha3 from "./assets/Container (6).png";
export default function Section6() {
  return (
    <div>
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-4xl font-bold">News, Tips & Guides</h2>
            <p className="text-gray-500 mt-2">
              Favorite destinations based on customer reviews
            </p>
          </div>

          <button className="bg-black text-white px-6 py-3 rounded-full flex items-center gap-2 hover:opacity-90">
            View More →
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white border rounded-3xl overflow-hidden shadow-sm">
            <img
              src={imgcha}
              className="w-full h-56 object-cover"
              alt="travel"
            />

            <div className="p-6">
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                Cultural
              </span>

              <h3 className="font-bold text-xl mt-4">
                Ultimate Travel Planning Guide: 10 Tips for a Seamless Journey
              </h3>

              <div className="flex justify-between items-center mt-6">
                <span className="text-sm text-gray-500">Jimmy Dave</span>

                <button className="border px-4 py-2 rounded-full text-sm">
                  Keep Reading
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white border rounded-3xl overflow-hidden shadow-sm">
            <img
              src={imgcha2}
              className="w-full h-56 object-cover"
              alt="travel"
            />

            <div className="p-6">
              <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                Travel
              </span>

              <h3 className="font-bold text-xl mt-4">
                Top 10 Travel Hacks for Budget-Conscious Adventurers
              </h3>

              <div className="flex justify-between items-center mt-6">
                <span className="text-sm text-gray-500">Jimmy Dave</span>

                <button className="border px-4 py-2 rounded-full text-sm">
                  Keep Reading
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white border rounded-3xl p-6 shadow-sm">
            <img
              src={imgcha3}
              className="w-full h-56 object-cover"
              alt="travel"
            />
            <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
              Discovery
            </span>

            <h3 className="font-bold text-xl mt-6">
              Discovering Hidden Gems: 10 Off-the-Beaten-Path Travel Tips
            </h3>

            <div className="flex justify-between items-center mt-20">
              <span className="text-sm text-gray-500">Jimmy Dave</span>

              <button className="border px-4 py-2 rounded-full text-sm">
                Keep Reading
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-blue-50 rounded-[32px] p-10 md:p-16">
          <span className="bg-yellow-300 px-4 py-2 rounded-full text-sm font-medium">
            Join our newsletter
          </span>

          <h3 className="text-3xl font-bold mt-6 max-w-xl">
            Subscribe to see secret deals prices drop the moment you sign up!
          </h3>

          <div className="flex flex-col md:flex-row gap-4 mt-8 max-w-md">
            <input
              type="email"
              placeholder="Your Email"
              className="flex-1 px-5 py-4 rounded-full border outline-none"
            />

            <button className="bg-black text-white px-8 py-4 rounded-full">
              Subscribe
            </button>
          </div>

          <p className="text-sm text-gray-400 mt-4">
            No ads. No trials. No commitments.
          </p>
        </div>
      </section>
    </div>
  );
}
