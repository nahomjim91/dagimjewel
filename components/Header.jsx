"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  
  // Transform scroll position to padding values
  const headerPadding = useTransform(scrollY, [0, 100], [16, 8]);
  const logoScale = useTransform(scrollY, [0, 100], [1, 0.85]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header 
      className="w-full fixed top-0 left-0 right-0 z-50 overflow-hidden transition-colors duration-300"
      style={{
        backgroundColor: isScrolled ? "rgba(0, 0, 0, 0.9)" : "transparent",
        paddingTop: headerPadding,
        paddingBottom: headerPadding,
      }}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Main content container */}
      <div className="relative px-4">
        {/* Decorative elements container */}
        <div className="flex items-center justify-center space-x-6">
          {/* Logo container */}
          <motion.div
            className="relative"
            style={{ scale: logoScale }}
            // whileHover={{ scale: 1.05 }}
            // whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <motion.div
              // whileHover={{ 
              //   filter: "brightness(1.2) saturate(1.1)",
              //   textShadow: "0 0 20px rgba(251, 191, 36, 0.5)"
              // }}
              transition={{ duration: 0.3 }}
            >
              <Image
              src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/logo.webp`}
                alt="Dagim Jewelry Logo"
                width={200}
                height={60}
                className="mx-auto filter brightness-110"
                priority
              />
            </motion.div>
            
            {/* Subtle glow effect on hover */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/10 to-transparent rounded-lg blur-xl"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
        </div>
      </div>

      {/* Animated bottom border line */}
      <div className={` ${isScrolled ? "hidden" : "block"} relative h-px bg-gradient-to-r from-transparent via-amber-400/30 to-transparent mt-4 `}>
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-gold to-transparent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
          style={{ transformOrigin: "center" }}
        />
        
        {/* Glowing dot that travels along the line */}
        <motion.div
          className="absolute top-0 w-2 h-px bg-amber-400 shadow-lg shadow-amber-400/50"
          animate={{ 
            x: ["-100%", "calc(100vw + 100%)"],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatDelay: 2,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Optional: Subtle background pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(251,191,36,0.15) 1px, transparent 0)`,
            backgroundSize: '20px 20px'
          }}
        />
      </div>

      {/* Shadow effect when scrolled */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-4 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.3))",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: isScrolled ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
    </motion.header>
  );
}