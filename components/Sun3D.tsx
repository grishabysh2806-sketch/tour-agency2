import React from 'react';
import { motion } from 'framer-motion';

const Sun3D: React.FC = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none" style={{ perspective: '1000px' }}>
      {/* 3D Container */}
      <div className="relative w-[400px] h-[400px] md:w-[600px] md:h-[600px]" style={{ transformStyle: 'preserve-3d' }}>
        
        {/* Central Core (The Sun) */}
        <motion.div 
          className="absolute inset-0 rounded-full bg-gradient-to-tr from-orange-400 via-yellow-400 to-orange-100 blur-[60px] opacity-60"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Inner Solid Core */}
        <motion.div 
           className="absolute inset-[20%] rounded-full bg-gradient-to-br from-orange-500 to-red-500 opacity-20 mix-blend-multiply blur-xl"
           animate={{ scale: [0.9, 1.1, 0.9] }}
           transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />

        {/* Rotating 3D Rings - Orbital 1 */}
        <motion.div
          className="absolute inset-[-10%] border border-orange-500/30 rounded-full"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateX: 360, rotateY: 180 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />

        {/* Orbital 2 */}
        <motion.div
          className="absolute inset-[-20%] border border-yellow-500/30 rounded-full"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateY: 360, rotateZ: 45 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
             <div className="absolute top-0 left-1/2 w-4 h-4 bg-orange-500 rounded-full blur-sm -translate-x-1/2 -translate-y-1/2" />
        </motion.div>

        {/* Orbital 3 (Tilted) */}
        <motion.div
          className="absolute inset-[-5%] border border-rose-400/20 rounded-full"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateX: -360, rotateZ: -45 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />

        {/* Floating Particles in 3D Space */}
        {[...Array(8)].map((_, i) => (
            <motion.div
                key={i}
                className="absolute w-2 h-2 bg-yellow-500 rounded-full blur-[1px]"
                style={{
                    top: '50%',
                    left: '50%',
                    transformStyle: 'preserve-3d',
                }}
                animate={{
                    x: [Math.sin(i) * 200, Math.cos(i) * 200, Math.sin(i) * 200],
                    y: [Math.cos(i) * 200, Math.sin(i) * 200, Math.cos(i) * 200],
                    z: [Math.sin(i * 2) * 200, Math.cos(i * 2) * 200, Math.sin(i * 2) * 200],
                    opacity: [0.4, 1, 0.4],
                    scale: [0.5, 1.5, 0.5]
                }}
                transition={{
                    duration: 10 + i,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />
        ))}
      </div>
    </div>
  );
};

export default Sun3D;