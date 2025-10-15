"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    id: 1,
    text: "DagimJewel creates exquisite pieces that truly tell a story. Their unparalleled craftsmanship and exceptional service make every purchase memorable.",
    author: "Selihom Kidane",
  },
  {
    id: 2,
    text: "The attention to detail and quality of their jewelry is outstanding. Each piece feels like a work of art that I'll treasure forever.",
    author: "Rahel Tesfa",
  },
  {
    id: 3,
    text: "From the moment I walked in, I felt welcomed and valued. The custom piece they created exceeded all my expectations.",
    author: "Michael Haile",
  },
  {
    id: 4,
    text: "DagimJewel transformed my vision into reality. Their expertise and dedication to perfection is truly remarkable.",
    author: "Sara Yohannes",
  },
];
export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000); // Change testimonial every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full  overflow-hidden mt-10">
      {/* Background Image */}
      <img
        src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/about/bg.webp`}
        alt="Heritage jewelry collection"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-2 md:mb-4 
              bg-gradient-to-r from-gold via-light-gold to-gold-dark 
               bg-clip-text text-transparent px-4"
            >
              What They Say
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-base md:text-lg text-white tracking-wide px-4"
            >
              Hear from our valued clients
            </motion.p>
          </motion.div>

          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-6 mx-auto w-48 sm:w-64 h-px bg-gradient-to-r from-transparent via-yellow-400 to-transparent"
          />
        </div>

        {/* Testimonial Card */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative bg-bg-card rounded-lg shadow-2xl overflow-hidden">
            {/* Decorative Border Pattern - Top Left */}
            <div className="absolute top-0 left-0 w-16 h-full opacity-60">
              <img
                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/line.svg`}
                alt=""
                className="w-full h-full object-contain"
              />
            </div>

            {/* Decorative Border Pattern - Bottom Right */}
            <div className="absolute bottom-0 right-0 w-16 h-full opacity-60 transform rotate-180">
              <img
                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/line.svg`}
                alt=""
                className="w-full h-full object-contain"
              />
            </div>

            {/* Card Content */}
            <div className="relative px-8 sm:px-12 md:px-16 lg:px-20 py-12 md:py-16">
              {/* Opening Quote */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute top-8 left-8 w-12 h-12 md:w-16 md:h-16 opacity-30"
              >
                <img
                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/quote.svg`}
                  alt="Quote"
                  className="w-full h-full object-contain text-yellow-600"
                />
              </motion.div>

              {/* Testimonial Text - Animated */}
              <div className="text-center mb-8 min-h-[120px] md:min-h-[150px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.blockquote
                    key={testimonials[currentIndex].id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                  >
                    <p className="text-lg sm:text-xl md:text-2xl text-gray-800 leading-relaxed font-light italic">
                      {testimonials[currentIndex].text}
                    </p>
                  </motion.blockquote>
                </AnimatePresence>
              </div>

              {/* Author Name - Animated */}
              <div className="text-center min-h-[40px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`author-${testimonials[currentIndex].id}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                  >
                    <p className="text-2xl md:text-3xl font-serif text-gray-700 italic">
                      {testimonials[currentIndex].author}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Closing Quote */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute bottom-8 right-8 w-12 h-12 md:w-16 md:h-16 opacity-30 transform rotate-180"
              >
                <img
                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/quote.svg`}
                  alt="Quote"
                  className="w-full h-full object-contain text-yellow-600"
                />
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Bottom decorative element */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.4 }}
          className="flex justify-center mt-8 md:mt-12"
        >
          <div className="w-24 sm:w-32 h-px bg-gradient-to-r from-transparent via-yellow-400 to-transparent" />
        </motion.div>
      </div>
    </div>
  );
}
