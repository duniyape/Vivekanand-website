import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const App = () => {
  const quotes = [
    { text: "The only true education is that which makes one self-reliant and fearless.", author: "Swami Vivekananda" },
    { text: "Arise, awake, and stop not till the goal is reached.", author: "Swami Vivekananda" },
    { text: "Fill the brain with high thoughts, highest ideals, place them day and night before you, and out of that will come great work.", author: "Swami Vivekananda" }
  ];

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-6 md:p-12 font-sans selection:bg-amber-200"
          style={{ background: 'radial-gradient(circle, #fdf4e3 0%, #e8cc9d 100%)' }}>
      
      {/* Header with Slide-Down Animation */}
      <motion.div 
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-10 max-w-xl"
      >
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-800 mb-3 tracking-tight">
          Timeless Wisdom
        </h1>
        <div className="w-12 h-1 bg-amber-400 mx-auto mb-5 rounded-full"></div>
        <p className="text-slate-600 text-base md:text-lg font-light leading-relaxed px-4">
          Journey through a profound ocean of curated knowledge and insightful enlightenment.
        </p>
      </motion.div>

      {/* Main Content Grid */}
      <div className="max-w-5xl w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
          {/* Stats Card with Slide-Up */}
          <GlowCard delay={0.1}>
            <span className="text-5xl font-bold text-amber-500 mb-3">36</span>
            <div className="text-slate-500 uppercase tracking-widest text-[10px] font-semibold space-y-0.5">
              <p>Wisdom Hours</p>
              <p>Live Sessions</p>
              <p>Delivered</p>
            </div>
          </GlowCard>

          <GlowCard delay={0.2} quote={quotes[0]} />
          <GlowCard delay={0.3} quote={quotes[1]} />
        </div>

        {/* Bottom Row Slide-Up */}
        <div className="flex justify-center">
          <div className="w-full md:w-1/3">
            <GlowCard delay={0.4} quote={quotes[2]} />
          </div>
        </div>
      </div>
      
      <footer className="mt-12 text-slate-400 text-xs italic">
        Curated for the seeker of truth
      </footer>
    </div>
  );
};

// Reusable Card with Mouse-Tracking Light Effect and Slide Animation
const GlowCard = ({ children, quote, delay }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth out the mouse movement
  const shadowX = useSpring(mouseX, { stiffness: 150, damping: 20 });
  const shadowY = useSpring(mouseY, { stiffness: 150, damping: 20 });

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }} // Move up effect
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: delay, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      whileHover={{ y: -8 }} // Floating slide effect
      className="group relative bg-[#fdfbf7]/90 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-white/50 flex flex-col justify-between min-h-[180px] overflow-hidden"
    >
      {/* Background Light Effect (The Glow) */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useTransform(
            [shadowX, shadowY],
            ([x, y]) => `radial-gradient(250px circle at ${x}px ${y}px, rgba(245, 158, 11, 0.15), transparent 80%)`
          ),
        }}
      />

      {quote ? (
        <>
          <div className="flex-grow flex items-center justify-center relative z-10">
            <p className="text-slate-700 text-center italic text-base leading-relaxed">
              "{quote.text}"
            </p>
          </div>
          <div className="mt-4 text-center relative z-10">
            <span className="text-slate-500 text-xs font-medium">— {quote.author}</span>
          </div>
        </>
      ) : (
        <div className="relative z-10 flex flex-col items-center justify-center h-full">
          {children}
        </div>
      )}
    </motion.div>
  );
};

export default App;