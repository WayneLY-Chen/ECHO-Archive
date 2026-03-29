import React, { useState } from 'react';
import { motion, useTransform } from 'framer-motion';
import { useGallery } from '../context/GalleryContext';

const MemoryPanel = ({ data, mouseX, mouseY, scale = 1, opacity = 1 }) => {
  const { setSelectedPhoto } = useGallery();
  const [hasError, setHasError] = useState(false);

  const x = useTransform(mouseX, [-0.5, 0.5], [-20, 20]);
  const y = useTransform(mouseY, [-0.5, 0.5], [-20, 20]);

  const filterStyle = data.filters ? {
    filter: `grayscale(${data.filters.grayscale}%) sepia(${data.filters.sepia}%) brightness(${data.filters.brightness}%)`
  } : {};

  return (
    <motion.div 
      className="memory-panel"
      style={{ 
        position: 'relative', overflow: 'hidden', 
        borderRadius: '2px', scale, opacity,
        aspectRatio: '10/12', cursor: 'zoom-in'
      }}
      whileHover={{ scale: scale * 1.02 }}
      onClick={() => setSelectedPhoto(data)}
    >
      <motion.div style={{ x, y, width: '110%', height: '110%', position: 'absolute', top: '-5%', left: '-5%' }}>
        {!hasError ? (
          <img 
            src={data.image} 
            alt={data.tag}
            onError={() => setHasError(true)}
            style={{ 
              width: '100%', height: '100%', objectFit: 'cover',
              ...filterStyle
            }}
          />
        ) : (
          <div style={{
            width: '100%', height: '100%', background: '#f5f5f5',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexDirection: 'column', gap: '1rem'
          }}>
             <span style={{ 
               fontFamily: 'var(--font-serif)', fontSize: '5rem', opacity: 0.1, fontStyle: 'italic',
               fontWeight: 600
             }}>
               {data.id.toString().padStart(2, '0')}
             </span>
             <span style={{ fontSize: '0.6rem', letterSpacing: '0.3em', opacity: 0.3 }}>IMAGE ARCHIVED</span>
          </div>
        )}
      </motion.div>
      
      <div style={{
        position: 'absolute', bottom: '2rem', left: '2rem',
        color: '#fff', mixBlendMode: 'difference'
      }}>
        <div style={{ fontSize: '0.7rem', letterSpacing: '0.2em' }}>{data.tag}</div>
      </div>
    </motion.div>
  );
};

export default MemoryPanel;
