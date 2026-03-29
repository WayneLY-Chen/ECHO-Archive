import React from 'react';
import { motion } from 'framer-motion';
import { useGallery } from '../context/GalleryContext';

const Timeline = () => {
  const { activeYear, setActiveYear } = useGallery();
  const years = [1920, 1950, 1965, 1980, 2000, 2024];

  return (
    <div className="timeline-bar">
      {years.map(year => (
        <motion.button
          key={year}
          onClick={() => setActiveYear(year)}
          style={{
            background: 'transparent', border: 'none',
            fontFamily: 'Outfit', fontSize: '0.75rem', 
            letterSpacing: '0.15em', cursor: 'pointer',
            color: activeYear === year ? 'var(--text-main)' : 'var(--text-muted)',
            opacity: activeYear === year ? 1 : 0.4,
            transition: 'all 0.4s'
          }}
          whileHover={{ scale: 1.1, opacity: 1 }}
        >
          {year}
          {activeYear === year && (
            <motion.div 
              layoutId="timeline-dot"
              style={{ 
                height: '4px', width: '4px', background: 'var(--gold-accent)', 
                borderRadius: '50%', margin: '4px auto 0' 
              }}
            />
          )}
        </motion.button>
      ))}
    </div>
  );
};

export default Timeline;
