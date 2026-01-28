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

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50 z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-4xl px-6 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-serif leading-tight">
          Transform Your Space <br /> Into Your Dream Home
        </h1>

        <p className="mt-4 text-sm md:text-lg text-gray-200 max-w-2xl mx-auto">
          Expert interior design tailored to your style, comfort, and lifestyle.
        </p>

        <button className="mt-6 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-3 px-8 rounded-md transition">
          Get Free Consultation
        </button>
      </div>
    </section>
  );
}
