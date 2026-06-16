import React from "react";
import Headers from "./Headers.jsx";
import Section from "./Section.jsx";
import Section2 from "./Section2.jsx";
import GetUsers from "./GetUsers.jsx";
import Section3 from "./Section3.jsx";
import Section4 from "./Section4.jsx";
import imgjon from "./assets/Section.png";
import pley from "./assets/pay1.png.png";
import pley2 from "./assets/pay2.png.png";
import pley3 from "./assets/pay3.png.png";
import pay from "./assets/12.png";
import pay2 from "./assets/12 (2).png";
import pay3 from "./assets/12 (3).png";
import pay4 from "./assets/12 (4).png";
import Section6 from "./Section6.jsx";
import Footer from "./Footer.jsx";
export default function App() {
  return (
    <>
      <Headers />
      <Section />
      <div className="w-full max-w-6xl mx-auto p-4 bg-white font-sans mt-10">
        <h1 className="text-4xl font-bold text-gray-800">
          Your Journey, Your Way
        </h1>
        <p className="text-gray-600 mt-2">
          Discover the World's Treasures with Travila
        </p>
      </div>
      <Section2 />
      <GetUsers />
      <Section3 />
      <Section4 />
      <img src={imgjon} alt="Section" />
      <section className="lg:flex justify-between w-[80%] mb-5 m-auto items-center">
        <div className="hidden lg:flex gap-5">
          <img src={pley} alt="Pay" />
          <div>
            <img className="mb-5" src={pley2} alt="Pay" />
            <img src={pley3} alt="Pay" />
          </div>
        </div>
        <div>
          <h1 className="text-5xl font-bold text-gray-800">
            Discover Dream <br /> Destinations with Ease
          </h1>
          <p className="text-gray-600 mt-5 w-[400px]">
            Discover how you can offset your adventure's carbon emissions and
            support the sustainable initiatives practiced by our operators
            worldwide.
          </p>
          <div className="flex items-center gap-3 mt-2">
            <img src={pay} alt="Pay" />
            <img src={pay2} alt="Pay" />
            <img src={pay3} alt="Pay" />
            <img src={pay4} alt="" />
          </div>
        </div>
      </section>
      <Section6 />
      <Footer />
    </>
  );
}
