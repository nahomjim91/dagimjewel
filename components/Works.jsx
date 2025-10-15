import { useState } from 'react';
import { motion } from "framer-motion";

export default function WorkCollection ()  {
  const [selectedItem, setSelectedItem] = useState(null);
  
  const collections = [
    { id: 1, name: "Meskel Cross Necklace", type: "24k Gold", edition: "Limited Edition" },
    { id: 2, name: "Ougceli Cross Choker", type: "24k Gold", edition: "Limited Edition" },
    { id: 3, name: "24k Gold Cross", type: "24k Gold", edition: "Limited Edition" },
    { id: 4, name: "24k Gold Cross Pendant", type: "24k Gold", edition: "Limited Edition" },
    { id: 5, name: "Queen Sheba Choker", type: "24k Gold", edition: "Limited Edition" },
    { id: 6, name: "Adwa Blossom Earrings", type: "24k Gold", edition: "Limited Edition" },
    { id: 7, name: "Axbperade Cross", type: "24k Gold", edition: "Limited Edition" },
    { id: 8, name: "Gulen Nile eDg Earrings", type: "24k Gold", edition: "Limited Edition" },
    { id: 9, name: "Adwa Sis Lettier", type: "24k Gold", edition: "Limited Edition" }
  ];

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Corner Backgrounds */}
      {/* Top Left Corner */}
      <div className="absolute top-0 left-0 w-64 h-64 pointer-events-none opacity-30">
        <img 
          src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/works/bgTL.svg`} 
          alt="" 
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Top Right Corner */}
      <div className="absolute top-0 right-0 w-64 h-64 pointer-events-none opacity-30 ">
        <img 
          src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/works/bgTR.svg`} 
          alt="" 
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Bottom Left Corner */}
      <div className="absolute bottom-0 left-0 w-64 h-64 pointer-events-none opacity-30 ">
        <img 
          src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/works/bgBL.svg`} 
          alt="" 
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Bottom Right Corner */}
      <div className="absolute bottom-0 right-0 w-64 h-64 pointer-events-none opacity-30 transform ">
        <img 
          src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/works/bgBR.svg`} 
          alt="" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Hero Section */}
      <div className="text-center relative z-10 mt-5">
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
            Heritage Collection
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-base md:text-lg text-white tracking-wide px-4"
          >
            Crafted with passion, inspired by tradition. Each piece tells a story of Ethiopia's rich cultural heritage.
          </motion.p>
        </motion.div>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-6 mx-auto w-48 sm:w-64 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
        />
      </div>

      {/* Collection Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 p-6 max-w-7xl mx-auto relative z-10">
        {collections.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="relative group cursor-pointer overflow-hidden rounded-lg border border-gold-primary"
            onClick={() => setSelectedItem(item)}
          >
            {/* Image Container */}
            <div className="relative aspect-square">
              <img
                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/works/${item.id}.webp`}
                alt={item.name}
                className="w-full h-full object-fill"
              />
            </div>

            {/* Text Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent text-center">
              <h3 className="text-white text-lg font-semibold mb-1">{item.name}</h3>
              <p className="text-white text-sm">{item.type}</p>
              <p className="text-gray-400 text-xs">{item.edition}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}