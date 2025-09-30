"use client";
import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const images = [
    "/images/hero/1.png",
    "/images/hero/2.png",
    "/images/hero/3.png",
    "/images/hero/4.png",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentImage((prev) => (prev + 1) % images.length);
        setIsAnimating(false);
      }, 500);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index) => {
    if (index !== currentImage) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentImage(index);
        setIsAnimating(false);
      }, 500);
    }
  };

  return (
    <div className=" relative">
      {/* header */}
      <div className="text-center py-4">
        <h1
          className="text-5xl md:text-6xl font-bold mb-2 
               bg-gradient-to-r from-gold via-light-gold to-gold-dark 
               bg-clip-text text-transparent"
        >
          Heritage in Gold
        </h1>

        <p className="text-lg md:text-xl text-gold-secondary bg-clip-text tracking-normal">
          Crafted with passion, inspired by tradition
        </p>
      </div>

      {/* content */}
     <div 
        className="relative  w-full bg-cover bg-center overflow-hidden"
        // style={{ backgroundImage: "url('/images/hero/bg.png')" }}
      >
        <img
          src="/images/hero/bg.png"
          alt="Heritage jewelry collection"
          className=""
        />
        {/* Image Carousel Container */}
        <div className="absolute inset-0 flex items-center justify-center">
          {images.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ease-in-out ${
                currentImage === index && !isAnimating
                  ? "opacity-100"
                  : "opacity-0"
              }`}
            >
              <img
                src={img}
                alt={`Heritage jewelry collection ${index + 1}`}
                className=""
              />
            </div>
          ))}
        </div>

               {/* Carousel Indicators - Right Side */}
        <div className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-20">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className="group relative w-3 h-3 transition-all duration-300"
              aria-label={`Go to slide ${index + 1}`}
            >
              {/* Circle indicator */}
              <div
                className={`w-full h-full rounded-full transition-all duration-300 border-2 ${
                  currentImage === index
                    ? "bg-gold-primary border-gold-primary"
                    : "bg-transparent border-gold-secondary group-hover:border-gold-primary"
                }`}
              />

              {/* Active indicator glow */}
              {currentImage === index && (
                <div className="absolute inset-0 bg-yellow-400/30 blur-sm rounded-full" />
              )}
            </button>
          ))}
        </div>

      </div>
      
        {/* Scroll Indicator */}
        {/* <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gold-secondary">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </div> */}
    </div>
  );
}
