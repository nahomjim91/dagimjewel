"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div className="relative w-full h-[130vh] overflow-hidden mt-10">
      {/* Background Image */}
      <img
        src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/about/bg.webp`}
        alt="Heritage jewelry collection"
        className="absolute inset-0"
      />

      {/* Dark Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="absolute inset-0 ">
        {/* Header */}
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-2 md:mb-4 
               bg-gradient-to-r from-gold via-light-gold to-gold-dark 
               bg-clip-text text-transparent px-4"
            >
              The Artisan
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-base sm:text-lg md:text-xl lg:text-2xl text-white tracking-wide px-4"
            >
              DAGIM T.HAILU
            </motion.p>
          </motion.div>

          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-3 mx-auto w-48 sm:w-64 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
          />
        </div>

        {/* Main Content */}
        <div
          ref={ref}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-12 lg:py-16"
        >
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
            {/* Image Section */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="relative order-2 md:order-1"
            >
              <div className="relative group">
                {/* Image with golden border */}
                <div className="relative rounded-lg overflow-hidden shadow-2xl">
                  <img
                    src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/about/man.webp`}
                    alt="Dagim T.Hailu - Artisan"
                    className="w-full h-auto "
                  />
                </div>

                {/* Corner decorations */}
                <div className="absolute -top-2 -left-2 w-6 h-6 sm:w-8 sm:h-8 border-t-2 border-l-2 border-gold opacity-50" />
                <div className="absolute -top-2 -right-2 w-6 h-6 sm:w-8 sm:h-8 border-t-2 border-r-2 border-gold opacity-50" />
                <div className="absolute -bottom-2 -left-2 w-6 h-6 sm:w-8 sm:h-8 border-b-2 border-l-2 border-gold opacity-50" />
                <div className="absolute -bottom-2 -right-2 w-6 h-6 sm:w-8 sm:h-8 border-b-2 border-r-2 border-gold opacity-50" />
              </div>
            </motion.div>

            {/* Text Section */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="order-1 md:order-2 "
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                 <h2 className="text-3xl md:text-4xl font-bold text-center md:text-left mb-6  bg-gradient-to-r from-gold via-light-gold to-gold-dark bg-clip-text text-transparent">
                  Heritage & Craftsmanship
                </h2>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="space-y-4 md:space-y-6"
              >
                <p className="relative pl-4 sm:pl-6 border-l-2 border-yellow-500/30 text-gray-200 text-sm sm:text-base md:text-lg leading-relaxed">
                  Born into a family of Ethiopian goldsmiths, Dagim T.Hailu
                  carries forward a legacy that spans generations. His journey
                  began in the ancient workshops of Addis Ababa, where he
                  learned the sacred art of gold craftsmanship from master
                  artisans.
                </p>

                <p className="relative pl-4 sm:pl-6 border-l-2 border-yellow-500/30 text-gray-200 text-sm sm:text-base md:text-lg leading-relaxed">
                  With over two decades of experience, Dagim has mastered the
                  intricate techniques of traditional Ethiopian jewelry making,
                  blending time-honored methods with contemporary design
                  sensibilities. Each piece he creates tells a story of
                  Ethiopia's rich cultural heritage.
                </p>

                <p className="relative pl-4 sm:pl-6 border-l-2 border-yellow-500/30 text-gray-200 text-sm sm:text-base md:text-lg leading-relaxed">
                  His work is a testament to patience, precision, and
                  passion—every curve, every detail meticulously crafted by
                  hand. From the selection of the finest gold to the final
                  polish, Dagim's dedication to excellence ensures that each
                  creation is not just jewelry, but a timeless work of art.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom decorative element */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1 }}
          className="flex justify-center pb-12 md:pb-16 lg:pb-20"
        >
          <div className="w-24 sm:w-32 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
        </motion.div>
      </div>
    </div>
  );
}
