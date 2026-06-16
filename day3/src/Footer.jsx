import React from "react";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between border-b border-gray-800 pb-8">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center text-black font-bold">
              ✈
            </div>

            <span className="text-white text-2xl font-bold">Travila</span>
          </div>

          <div className="mt-6 lg:mt-0 text-sm">
            <span>Need help? Call us</span>

            <span className="text-yellow-400 text-2xl font-bold ml-3">
              1-800-222-8888
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 py-12">
          <div>
            <h4 className="text-white font-semibold mb-5">Contact Us</h4>

            <ul className="space-y-4 text-sm">
              <li>4517 Washington Ave. Manchester, Kentucky 39495</li>
              <li>Hours: 08:00 - 17:00, Mon - Sat</li>
              <li>support@travila.com</li>
            </ul>

            <div className="mt-8">
              <h5 className="text-white font-medium mb-4">Follow us</h5>

              <div className="flex gap-3">
                {["f", "in", "x", "▶"].map((icon) => (
                  <div
                    key={icon}
                    className="w-9 h-9 border border-gray-700 rounded-full flex items-center justify-center hover:border-yellow-400 cursor-pointer"
                  >
                    {icon}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5">Support</h4>

            <ul className="space-y-3 text-sm">
              <li>Forum support</li>
              <li>Help Center</li>
              <li>Live chat</li>
              <li>How it works</li>
              <li>Security</li>
              <li>Privacy</li>
              <li>Changelog</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5">Company</h4>

            <ul className="space-y-3 text-sm">
              <li>About Us</li>
              <li>Community Blog</li>
              <li>Jobs and Careers</li>
              <li>Contact Us</li>
              <li>Our Awards</li>
              <li>Agencies</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5">Services</h4>

            <ul className="space-y-3 text-sm">
              <li>Tour Guide</li>
              <li>Tour Booking</li>
              <li>Hotel Booking</li>
              <li>Ticket Booking</li>
              <li>Rental Services</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5">Legal</h4>

            <ul className="space-y-3 text-sm">
              <li>Terms of Service</li>
              <li>Privacy Policy</li>
              <li>Cookies Policy</li>
              <li>Data Processing</li>
              <li>Data Policy</li>
              <li>Refund Policy</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between text-sm">
          <p>© 2024 Travila Inc. All rights reserved.</p>

          <div className="flex flex-wrap gap-6 mt-4 md:mt-0">
            <span>Terms</span>
            <span>Privacy policy</span>
            <span>Legal notice</span>
            <span>Accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
