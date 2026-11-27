import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const Background3D: React.FC = () => {
  // Mouse parallax motion values (spring-smoothed)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 120 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      // Normalized between -1 and 1
      mouseX.set((e.clientX - centerX) / centerX);
      mouseY.set((e.clientY - centerY) / centerY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 pointer-events-none select-none overflow-hidden z-0" aria-hidden="true">
      {/* 4D Volumetric Breathing Aurora Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.25, 1],
          x: [0, 45, 0],
          y: [0, -35, 0],
          rotate: [0, 90, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 -left-32 w-96 sm:w-[500px] h-96 sm:h-[500px] rounded-full bg-gradient-to-br from-pink-300/40 via-rose-200/35 to-amber-100/20 blur-[90px] sm:blur-[120px]"
      />

      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -50, 0],
          y: [0, 40, 0],
          rotate: [0, -120, 0],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute -bottom-40 -right-40 w-96 sm:w-[550px] h-96 sm:h-[550px] rounded-full bg-gradient-to-tl from-rose-300/35 via-pink-200/30 to-purple-200/25 blur-[100px] sm:blur-[130px]"
      />

      <motion.div
        animate={{
          scale: [0.9, 1.15, 0.9],
          x: [0, 30, -30, 0],
          y: [0, -40, 30, 0],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        className="absolute top-1/3 right-1/4 w-80 sm:w-[420px] h-80 sm:h-[420px] rounded-full bg-gradient-to-r from-peach-200/30 via-pink-100/35 to-rose-200/20 blur-[85px] sm:blur-[110px]"
      />

      <motion.div
        animate={{
          scale: [1.1, 0.95, 1.1],
          x: [0, -35, 25, 0],
          y: [0, 35, -25, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-1/4 left-1/4 w-72 sm:w-[380px] h-72 sm:h-[380px] rounded-full bg-gradient-to-tr from-purple-100/25 via-rose-100/30 to-amber-100/25 blur-[80px] sm:blur-[100px]"
      />

      {/* Plane 1: Distant 3D Bokeh Soft Bubbles (Depth Layer - Slow Parallax) */}
      <motion.div
        style={{
          x: smoothX ? smoothX.get() * -20 : 0,
          y: smoothY ? smoothY.get() * -20 : 0,
        }}
        className="absolute inset-0"
      >
        {[
          { x: '15%', y: '20%', size: 70, delay: 0 },
          { x: '82%', y: '18%', size: 90, delay: 1.5 },
          { x: '75%', y: '75%', size: 85, delay: 3 },
          { x: '18%', y: '80%', size: 65, delay: 4.5 },
          { x: '48%', y: '10%', size: 60, delay: 2 },
        ].map((item, idx) => (
          <motion.div
            key={`bokeh-${idx}`}
            style={{ left: item.x, top: item.y, width: item.size, height: item.size }}
            animate={{
              y: [0, -25, 0],
              scale: [1, 1.12, 1],
              opacity: [0.18, 0.35, 0.18],
            }}
            transition={{
              duration: 7 + idx * 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: item.delay,
            }}
            className="absolute rounded-full bg-gradient-to-br from-pink-300/30 to-rose-200/10 blur-[12px] border border-pink-200/40"
          />
        ))}
      </motion.div>

      {/* Plane 2: 3D Floating Love Sparks & Hearts (Midground Depth - Moderate Parallax) */}
      <motion.div
        style={{
          x: smoothX ? smoothX.get() * -45 : 0,
          y: smoothY ? smoothY.get() * -45 : 0,
        }}
        className="absolute inset-0"
      >
        {[
          { left: '10%', bottom: '15%', emoji: '💖', size: 'text-2xl', dur: 12, delay: 0 },
          { left: '22%', bottom: '35%', emoji: '✨', size: 'text-xl', dur: 14, delay: 2 },
          { left: '88%', bottom: '25%', emoji: '🌸', size: 'text-2xl', dur: 16, delay: 1 },
          { left: '78%', bottom: '55%', emoji: '💕', size: 'text-xl', dur: 13, delay: 3 },
          { left: '32%', bottom: '70%', emoji: '🧸', size: 'text-2xl', dur: 18, delay: 0.5 },
          { left: '65%', bottom: '82%', emoji: '✨', size: 'text-lg', dur: 11, delay: 4 },
          { left: '8%', bottom: '65%', emoji: '💖', size: 'text-xl', dur: 15, delay: 2.5 },
          { left: '92%', bottom: '78%', emoji: '🥰', size: 'text-2xl', dur: 17, delay: 1.8 },
          { left: '42%', bottom: '20%', emoji: '🌸', size: 'text-xl', dur: 14, delay: 3.5 },
          { left: '58%', bottom: '12%', emoji: '✨', size: 'text-2xl', dur: 13, delay: 0.8 },
        ].map((item, idx) => (
          <motion.div
            key={`mid-${idx}`}
            className={`absolute ${item.size} drop-shadow-sm select-none`}
            style={{
              left: item.left,
              bottom: item.bottom,
            }}
            animate={{
              y: [0, -350],
              x: [0, idx % 2 === 0 ? 35 : -35, 0],
              rotate: [0, idx % 2 === 0 ? 180 : -180, 360],
              opacity: [0, 0.45, 0.5, 0],
              scale: [0.7, 1.05, 0.9],
            }}
            transition={{
              duration: item.dur,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: item.delay,
            }}
          >
            {item.emoji}
          </motion.div>
        ))}
      </motion.div>

      {/* Plane 3: Foreground 3D Floating Hearts with Tilt & Shimmer (Near Depth) */}
      <motion.div
        style={{
          x: smoothX ? smoothX.get() * -80 : 0,
          y: smoothY ? smoothY.get() * -80 : 0,
        }}
        className="absolute inset-0"
      >
        {[
          { left: '6%', bottom: '5%', emoji: '✨', dur: 9, delay: 0 },
          { left: '90%', bottom: '10%', emoji: '💖', dur: 10, delay: 1.2 },
          { left: '84%', bottom: '45%', emoji: '✨', dur: 8, delay: 2.4 },
          { left: '14%', bottom: '50%', emoji: '🌸', dur: 11, delay: 3.1 },
        ].map((item, idx) => (
          <motion.div
            key={`fg-${idx}`}
            className="absolute text-3xl select-none filter drop-shadow-md"
            style={{ left: item.left, bottom: item.bottom }}
            animate={{
              y: [0, -500],
              rotateX: [0, 45, 0],
              rotateY: [0, 90, 0],
              rotateZ: [0, 180, 360],
              opacity: [0, 0.6, 0.7, 0],
              scale: [0.8, 1.25, 0.8],
            }}
            transition={{
              duration: item.dur,
              repeat: Infinity,
              ease: 'linear',
              delay: item.delay,
            }}
          >
            {item.emoji}
          </motion.div>
        ))}
      </motion.div>

      {/* 3D Vignette & Glass Gradient Border Accent */}
      <div className="absolute inset-0 bg-radial-[ellipse_at_center,_transparent_60%,_rgba(255,228,230,0.45)_100%]" />
    </div>
  );
};
