
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Instagram,
  Facebook,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  X,
} from "lucide-react";

export default function Contact() {
  const [showModal, setShowModal] = useState(false);

  const handleChatNow = () => {
    setShowModal(true);
  };

  const handleEmailClick = () => {
    window.open("mailto:dagimjewel@gmail.com", "_blank");
    setShowModal(false);
  };

  const handlePhoneClick = () => {
    window.location.href = "tel:+251987654321";
    setShowModal(false);
  };

  return (
    <div
      className="min-h-screen bg-center text-white"
      style={{
        backgroundImage: `
      url('${process.env.NEXT_PUBLIC_IMAGE_URL}/jewelry.svg')
    `,
        backgroundBlendMode: "overlay", // or "multiply", "soft-light", "screen"
      }}
    >
      {/* Hero Section with Jewelry */}
      <section className="relative min-h-screen flex items-center justify-center px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12 items-center text-center md:text-left">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="z-10"
          >
            <motion.h1
              className="text-6xl md:text-7xl lg:text-8xl font-serif mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              COME
              <br />
              MEET US
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="space-y-2 mb-8 text-gray-300"
            >
              <p className="text-lg">4Kilo Street, Ambassador Building</p>
              <p className="text-lg">Addis Ababa, Ethiopia</p>
            </motion.div>
            <motion.button
              onClick={handleChatNow}
              className="group relative inline-flex items-center gap-3 text-xl font-light tracking-wider overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span
                className="relative z-10 bg-gradient-to-r from-white to-white 
               group-hover:from-gold group-hover:to-gold-dark 
               bg-clip-text text-transparent transition-all duration-300"
              >
                CHAT NOW
              </span>

              <motion.span
                className="relative z-10"
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>

              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-gold-dark to-gold"
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Chat Modal */}
      <AnimatePresence>
        {showModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-40"
              onClick={() => setShowModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 50 }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-[#251903] to-[#2A2318] p-8 rounded-2xl shadow-2xl z-50 w-full max-w-md mx-8"
            >
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 text-gray-300 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <motion.h3
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="text-3xl font-serif mb-6 text-center"
              >
                Let's Connect
              </motion.h3>

              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="space-y-4"
              >
                <p className="text-sm font-medium text-center mb-6">
                  How would you like to reach us?
                </p>
                <div className="flex flex-col gap-4">
                  <motion.button
                    type="button"
                    onClick={handleEmailClick}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center gap-3 py-4 px-6 rounded-lg border-2 border-gray-500 hover:border-gold-light hover:bg-gold hover:bg-opacity-20 transition-all"
                  >
                    <Mail className="w-5 h-5" />
                    <span className="font-medium">Email Us</span>
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={handlePhoneClick}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center gap-3 py-4 px-6 rounded-lg border-2 border-gray-500 hover:border-gold-light hover:bg-gold hover:bg-opacity-20 transition-all"
                  >
                    <Phone className="w-5 h-5" />
                    <span className="font-medium">Call Us</span>
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}