import React, { useState, useEffect } from "react";
import kingMo from "../assets/KingMo5.jpg";
import KingMo6 from "../assets/KingMo6.jpg";
import KingMo12 from "../assets/KingMo12.jpg";
import KingMo15 from "../assets/KingMo15.jpg";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const titles = [
    "The Egyptian King",
    "Liverpool Legend",
    "Goal Machine",
    "One of the Greatest Forwards",
  ];

  const images = [kingMo, KingMo6, KingMo12, KingMo15];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % titles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const navigate = useNavigate();
  return (
    <div>
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-20 grid md:grid-cols-2 gap-10 items-center">
        {/* Text Content */}
        <div className="space-y-6 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight transition-all duration-500">
            The Rise of <span className="text-red-500">{titles[index]}</span>
          </h1>

          <p className="text-gray-800 text-base md:text-lg">
            Explore the incredible journey of one of football’s greatest
            forwards — from humble beginnings to global dominance.
          </p>

          <div className="flex gap-4 justify-center md:justify-start">
            <button
              onClick={() => navigate("/career")}
              className="bg-red-500 px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition cursor-pointer"
            >
              View Career
            </button>
          </div>
        </div>

        {/* Image Slider */}
        <div className="relative flex justify-center w-full h-[280px] sm:h-[320px] md:h-[420px] overflow-hidden">
          {images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt="Mohamed Salah"
              className={`absolute w-72 sm:w-80 md:w-[400px] rounded-xl shadow-2xl transition-all duration-700 ${
                i === index
                  ? "opacity-100 translate-x-0 scale-100"
                  : "opacity-0 translate-x-10 scale-95"
              }`}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Hero;
