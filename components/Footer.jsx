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
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-black py-8 px-4 md:px-8 lg:px-16 0">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-4"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className=" mx-auto w-48 sm:w-64 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
          />
          {/* Logo */}
          <motion.div transition={{ duration: 0.3 }} className="">
            <Image
              src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/logo.webp`}
              alt="Dagim Jewelry Logo"
              width={200}
              height={60}
              className="mx-auto filter brightness-110"
              priority
            />
          </motion.div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className=" mx-auto w-48 sm:w-64 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
          />

          {/* Social Icons */}
          <div className="flex gap-6 mb-8">
            {[
              { icon: Instagram, href: "#" },
              { icon: MessageCircle, href: "#" },
              { icon: Facebook, href: "#" },
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 bg-gradient-to-l from-gold to-light-gold  bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-40 transition-all"
              >
                <social.icon className="w-6 h-6 text-black" />
              </motion.a>
            ))}
          </div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className=" mx-auto w-full sm:w-full h-px bg-gradient-to-r from-transparent via-gold to-transparent"
          />
          {/* Copyright */}
          <p className="text-gray-400 text-sm">
            © 2025 DagimJewel. All rights reserved.
          </p>
           {/* Company Attribution Section */}
        <div className="pt-2 ">
             <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className=" mx-auto w-full sm:w-full h-px bg-gradient-to-r from-transparent via-gold to-transparent"
          />
          <div className="text-center">
            <p className="text-xs tracking-widest text-gray-600">
              Made by{" "}
              <a
                href="https://selihom.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#6e6e6e] transition-colors duration-200 font-medium"
              >
                Selihom Kidane
              </a>
            </p>
          </div>
        </div>
        </motion.div>
      </div>
    </footer>
  );
}
