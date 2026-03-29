import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const AtmosphericOverlay = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const p = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      size: Math.random() * 3 + 1,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: Math.random() * 20 + 20,
      delay: Math.random() * 10
    }));
    setParticles(p);
  }, []);

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 5 }}>
      {particles.map(p => (
        <motion.div
          key={p.id}
          className="particle"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0, 0.4, 0]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear"
          }}
        />
      ))}

      <div style={{
        position: 'fixed', top: '-10%', left: '-10%', width: '120%', height: '120%',
        background: 'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.05) 0%, transparent 50%)',
        filter: 'blur(60px)',
        mixBlendMode: 'overlay',
        pointerEvents: 'none'
      }} />
    </div>
  );
};

export default AtmosphericOverlay;
