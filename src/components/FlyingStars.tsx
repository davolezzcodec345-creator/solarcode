'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

const FlyingStars = () => {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    const generateStars = () => {
      const newStars: Star[] = [];
      for (let i = 0; i < 15; i++) {
        newStars.push({
          id: i,
          x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1920),
          y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1080),
          size: Math.random() * 3 + 1,
          duration: Math.random() * 10 + 15,
          delay: Math.random() * 5,
        });
      }
      setStars(newStars);
    };

    generateStars();

    const interval = setInterval(() => {
      setStars(prevStars =>
        prevStars.map(star => ({
          ...star,
          x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1920),
          y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1080),
          delay: Math.random() * 5,
        }))
      );
    }, 20000); // Regenerate positions every 20 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 shadow-lg"
          style={{
            width: star.size,
            height: star.size,
            left: star.x,
            top: star.y,
          }}
          animate={{
            x: [0, Math.random() * 200 - 100, Math.random() * 200 - 100, 0],
            y: [0, Math.random() * 200 - 100, Math.random() * 200 - 100, 0],
            scale: [1, 1.5, 1, 0.8, 1],
            opacity: [0.3, 1, 0.7, 0.3, 1],
          }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Shooting stars */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`shooting-${i}`}
          className="absolute w-1 h-1 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"
          style={{
            left: Math.random() * window.innerWidth,
            top: Math.random() * window.innerHeight,
          }}
          animate={{
            x: [0, typeof window !== 'undefined' ? 300 : 200],
            y: [0, typeof window !== 'undefined' ? -200 : -150],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3,
            delay: i * 8 + Math.random() * 5,
            repeat: Infinity,
            ease: "easeOut",
          }}
        >
          <div className="w-8 h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent -translate-x-4 -translate-y-0.5" />
        </motion.div>
      ))}
    </div>
  );
};

export default FlyingStars;