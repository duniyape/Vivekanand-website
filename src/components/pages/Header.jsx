import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Lottie from 'lottie-react';

const VivekanandaHeader = () => {
  const [mandalaData, setMandalaData] = useState(null);

  useEffect(() => {
    fetch('/yoga mandala.json') 
      .then((res) => res.json())
      .then((data) => setMandalaData(data))
      .catch((err) => console.error("Lottie Load Error:", err));
  }, []);

  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;600&display=swap');
          .font-heritage { font-family: 'Playfair Display', serif; }
          .font-modern { font-family: 'Inter', sans-serif; }
          .text-shadow-glow { text-shadow: 0 0 15px rgba(184, 134, 11, 0.15); }
        `}
      </style>

      {/* Main Background - min-h-screen with extra vertical padding to prevent cropping */}
      <header className="relative min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-r from-[#FEF5D8] to-[#F4DDB2] overflow-hidden py-12 md:py-20">
        
        {/* 1. BACKGROUND MANDALA & CIRCLES - Simplified positioning */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
          <div className="relative flex items-center justify-center">
            <div className="absolute w-[210px] h-[210px] md:w-[300px] md:h-[300px] border-[2.5px] border-[#F3D697] rounded-full opacity-60" />
            <div className="absolute w-[160px] h-[160px] md:w-[230px] md:h-[230px] border-[2.5px] border-[#F3D697] rounded-full opacity-30" />

            {mandalaData && (
              <div className="absolute w-[240px] h-[240px] md:w-[340px] md:h-[340px] opacity-[0.12]">
                <Lottie animationData={mandalaData} loop={true} />
              </div>
            )}
          </div>
        </div>

        <div className="relative z-10 flex flex-col items-center text-center px-4 w-full max-w-5xl mx-auto">
          
          {/* 2. PROFILE SECTION - Removed negative translate to keep it within view */}
          <div className="relative mb-8 md:mb-12 flex items-center justify-center">
            <div className="absolute w-48 h-48 md:w-64 md:h-64 bg-orange-500/40 rounded-full blur-[50px] md:blur-[65px] z-0 animate-pulse" />
            <div className="absolute w-36 h-36 md:w-48 md:h-48 bg-orange-400/40 rounded-full blur-[30px] md:blur-[40px] z-0" />

            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              className="w-32 h-32 md:w-48 md:h-48 lg:w-56 lg:h-56 relative z-10 p-1.5"
            >
              <img 
                src="/chakra-Dbf52iGg.png" 
                alt="Chakra" 
                className="w-full h-full object-contain drop-shadow-[0_0_12px_rgba(251,146,60,0.6)]" 
              />
            </motion.div>

            <div className="absolute flex items-center justify-center z-20">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="w-24 h-24 md:w-36 md:h-36 lg:w-40 lg:h-40 rounded-full border-[3px] md:border-[4px] border-white/95 overflow-hidden shadow-2xl"
              >
                <img 
                  src="/vivek.png" 
                  alt="Swami Vivekananda" 
                  className="w-full h-full object-cover" 
                />
              </motion.div>
            </div>
          </div>

          {/* 3. TYPOGRAPHY - Adjusted margins */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="z-30"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heritage font-bold text-[#b8860b] tracking-tight leading-none mb-4 md:mb-6 text-shadow-glow">
              Vivekanand
            </h1>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-heritage font-semibold text-[#b8860b] opacity-90 text-shadow-glow">
              Institute
            </h2>
          </motion.div>

          {/* 4. QUOTES */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-6 md:mt-8 max-w-xl text-[#5d4037] z-30"
          >
            <p className="text-base md:text-xl font-heritage italic font-medium mb-2">
              "शिक्षा मनुष्य में पहले से विद्यमान पूर्णता की अभिव्यक्ति है"
            </p>
            <p className="text-[10px] md:text-xs font-modern uppercase tracking-[0.2em] opacity-80">
              Education is the manifestation of perfection already in man
            </p>
          </motion.div>

          {/* 5. CTA BUTTON */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-8 md:mt-12 px-8 md:px-10 py-3 rounded-full text-white font-bold text-base md:text-lg font-modern
                       bg-gradient-to-b from-[#f39c12] to-[#d35400] 
                       shadow-[0_8px_25px_rgba(211,84,0,0.3)] transition-all relative overflow-hidden group"
          >
            <span className="relative z-10">Discover Our Legacy</span>
            <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </motion.button>
        </div>

        {/* Bottom Decorative Line */}
        <div className="absolute bottom-0 w-full h-1 bg-gradient-to-r from-transparent via-[#DAA520]/30 to-transparent" />
      </header>
    </>
  );
};

export default VivekanandaHeader;