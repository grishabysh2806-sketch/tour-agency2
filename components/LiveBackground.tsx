import React from 'react';
import { motion } from 'framer-motion';

const LiveBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-white">
      {/* Base warm layer - much lighter now */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-sky-50 opacity-60" />
      
      {/* Animated Orbs with MULTIPLY blend mode for watercolor effect on white */}
      <motion.div 
        animate={{ 
          x: [0, 100, -100, 0], 
          y: [0, -100, 100, 0],
          scale: [1, 1.2, 0.8, 1]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-20%] left-[-10%] w-[80vw] h-[80vw] rounded-full bg-yellow-200 blur-[100px] opacity-60 mix-blend-multiply"
      />

      <motion.div 
        animate={{ 
          x: [0, -150, 150, 0], 
          y: [0, 150, -150, 0],
          scale: [1, 1.5, 0.9, 1]
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-[-20%] right-[-10%] w-[70vw] h-[70vw] rounded-full bg-orange-200 blur-[120px] opacity-50 mix-blend-multiply"
      />

      <motion.div 
        animate={{ 
          x: [0, 50, -50, 0], 
          y: [0, 50, -50, 0],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-[40%] left-[30%] w-[50vw] h-[50vw] rounded-full bg-rose-200 blur-[100px] opacity-40 mix-blend-multiply"
      />

      {/* Noise Texture for Film Grain effect */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none mix-blend-multiply" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}></div>
      
      {/* Floating particles - Gold/Orange now to be visible on white */}
      {[...Array(25)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute bg-orange-400 rounded-full opacity-40"
          style={{
            width: Math.random() * 6 + 2 + 'px',
            height: Math.random() * 6 + 2 + 'px',
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%'
          }}
          animate={{
            y: [0, -150, 0],
            opacity: [0, 0.6, 0]
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 5
          }}
        />
      ))}
    </div>
  );
};

export default LiveBackground;