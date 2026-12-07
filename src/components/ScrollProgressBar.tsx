import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.8,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: smoothProgress }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#63c6e4] via-[#2a5f92] to-[#63c6e4] origin-left z-50 pointer-events-none"
    />
  );
};
