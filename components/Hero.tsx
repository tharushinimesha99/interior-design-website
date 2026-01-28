'use client';

import { useState, useEffect } from 'react';

const images = [
  '/images/interior1.png',
  '/images/interior2.png',
  '/images/interior3.png',
  '/images/interior4.png',
];

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 25000); // 25 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      
      {/* Background Images */}
      {images.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-[2000ms] ease-in-out ${
            index === currentImageIndex ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url(${image})` }}
        />
      ))}

      {/* Gradient Overlay - White Calm with Blue Tint */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-800/50 to-slate-900/60 z-10" />
      
      {/* Subtle Blue Glow Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-blue-500/5 to-slate-700/10 z-10 mix-blend-overlay" />

      {/* Content */}
      <div className="relative z-20 max-w-4xl px-6 text-center">
        <h1 className="text-4xl md:text-7xl font-serif leading-tight text-white drop-shadow-2xl">
          Transform Your Space <br /> Into Your Dream Home
        </h1>

        <p className="mt-6 text-base md:text-xl text-slate-100 max-w-2xl mx-auto drop-shadow-lg font-light tracking-wide">
          Expert interior design tailored to your style, comfort, and lifestyle.
        </p>

        <button className="mt-8 relative px-8 py-4 font-bold text-[16px] text-white bg-gradient-to-r from-cyan-500 via-blue-500 to-slate-700 rounded-full overflow-hidden group shadow-xl shadow-cyan-500/40 hover:shadow-cyan-400/60 transition-all duration-300">
          <span className="relative z-10 tracking-wide">Get Free Consultation</span>
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-blue-600 to-slate-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12" />
        </button>

        {/* Decorative Elements */}
        <div className="mt-16 flex justify-center gap-4">
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full opacity-60"></div>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-slate-600 rounded-full opacity-60"></div>
        </div>
      </div>
    </section>
  );
}