import { motion } from "framer-motion";

export default function CraftsmanshipProcess() {
  const collections = [
    {
      id: 1,
      header: "The Vision",
      process: "Concept born from heritage designs.",
    },
    {
      id: 2,
      header: "Raw Splendor",
      process: "Pure gold, shaped by tradition.",
    },
    {
      id: 3,
      header: "Heirloom Crafted",
      process: "Hand-finished, timeless treasures.",
    },
  ];

  return (
    <div className="relative overflow-hidden py-12 min-h-screen">
      {/* Header Section */}
      <div className="text-center z-20">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row gap-6 items-center justify-center mb-6"
        >
          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className=" mx-auto w-48 sm:w-64 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white tracking-widest px-4 z-10"
          >
            LUXURY CRAFTSMANSHIP JOURNEY
          </motion.p>
          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mx-auto w-48 sm:w-64 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
          />
        </motion.div>
      </div>
      {/* Process Cards */}
      <div className="max-w-7xl mx-auto relative px-6 z-10">
        {/* Background Pattern - Only visible on larger screens behind center image */}
        <div className="hidden md:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 opacity-20 pointer-events-none z-0">
          <img
            src="/images/bg2.svg"
            alt=""
            className="w-full h-full object-contain"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          {collections.map((item, index) => {
            // Different animations based on position
            const slideDirection = index === 0 ? -100 : index === 2 ? 100 : 0;
            const delay = index * 0.2;

            return (
              <motion.div
                key={item.id}
                initial={{
                  opacity: 0,
                  x: slideDirection,
                  y: index === 1 ? -50 : 0,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                  y: 0,
                }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{
                  duration: 0.8,
                  delay: delay,
                  ease: "easeOut",
                }}
                className={`relative group cursor-pointer overflow-hidden rounded-lg
                  ${index === 1 ? "md:mt-0" : ""} 
                  ${index === 2 ? "md:col-start-3 col-start-1" : ""}`}
              >
                {/* Image Container */}
                <div className="relative  overflow-hidden">
                  <motion.img
                    src={`/images/craftsmanshipProcess/${item.id}.png`}
                    alt={item.header}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                  />

                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/50" />
                </div>

                {/* Text Overlay */}
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: delay + 0.3, duration: 0.6 }}
                  className="absolute top-0 left-0 right-0 p-6 text-center"
                >
                  <h3 className="text-white text-xl md:text-2xl font-bold mb-2 tracking-wide">
                    {item.header}
                  </h3>
                  <p className="text-white/90 text-sm md:text-base tracking-wide">
                    {item.process}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Background Pattern - Shows on small screens */}
       
      </div>
       <div className="  absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full  opacity-70 pointer-events-none z-0">
          <img
            src="/images/craftsmanshipProcess/bg.svg"
            alt=""
            className="w-full h-full object-contain"
          />
        </div>
              {/* Mobile Background Pattern - Vertical (Rotated 90deg) */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-64 w-[300vh] opacity-70 pointer-events-none z-0">
          <img
            src="/images/craftsmanshipProcess/bg.svg"
            alt=""
            className="w-full h-full object-contain rotate-90"
          />
        </div>
    </div>
  );
}
