import React from 'react';
import { motion } from 'framer-motion';

const GoldenThread = () => {
  return (
    <div style={{ 
      position: 'fixed', inset: 0, zIndex: 3, 
      pointerEvents: 'none',
      opacity: 0.6, overflow: 'hidden' 
    }}>
      <svg width="100%" height="100%" viewBox="0 0 1440 800" fill="none" xmlns="http://www.w3.org/2000/svg">
        <motion.path
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.15 }}
          transition={{ duration: 4, ease: "easeInOut" }}
          d="M-100 600C200 500 400 700 720 600C1040 500 1240 700 1540 600"
          stroke="url(#paint0_linear)"
          strokeWidth="80"
        />
        <motion.path
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.1 }}
          transition={{ duration: 5, ease: "easeInOut", delay: 1 }}
          d="M-100 750C300 650 500 850 820 750C1140 650 1340 850 1640 750"
          stroke="url(#paint1_linear)"
          strokeWidth="120"
        />
        <defs>
          <linearGradient id="paint0_linear" x1="720" y1="500" x2="720" y2="700" gradientUnits="userSpaceOnUse">
            <stop stopColor="#000" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="paint1_linear" x1="820" y1="650" x2="820" y2="850" gradientUnits="userSpaceOnUse">
            <stop stopColor="#000" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export default GoldenThread;
