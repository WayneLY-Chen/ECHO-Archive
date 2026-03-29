import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGallery } from '../context/GalleryContext';
import { X } from 'lucide-react';

const Lightbox = () => {
  const { selectedPhoto, setSelectedPhoto, lang } = useGallery();

  if (!selectedPhoto) return null;

  return (
    <AnimatePresence>
      <motion.div 
        className="lightbox-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setSelectedPhoto(null)}
      >
        <motion.div 
          className="lightbox-content"
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div style={{ position: 'relative', overflow: 'hidden', background: '#000' }}>
            <img 
              src={selectedPhoto.image} 
              alt={selectedPhoto.tag}
              style={{
                width: '100%', height: '100%', objectFit: 'cover',
                filter: selectedPhoto.filters ? `grayscale(${selectedPhoto.filters.grayscale}%) sepia(${selectedPhoto.filters.sepia}%) brightness(${selectedPhoto.filters.brightness}%)` : 'none'
              }}
            />
            <div style={{ position: 'absolute', top: '2rem', left: '2rem', color: '#fff', fontSize: '0.7rem', letterSpacing: '0.4em' }}>
              SOURCE / {selectedPhoto.tag}
            </div>
          </div>

          <div className="narrative-side">
            <h2 className="narrative-title">{selectedPhoto.title[lang]}</h2>
            <div style={{ width: '40px', height: '1px', background: 'var(--gold-accent)' }}></div>
            <p className="narrative-text">{selectedPhoto.story[lang]}</p>
            
            <motion.button 
              onClick={() => setSelectedPhoto(null)}
              whileHover={{ x: 10 }}
              style={{ 
                background: 'transparent', border: 'none', 
                display: 'flex', alignItems: 'center', gap: '1rem',
                cursor: 'pointer', marginTop: '2rem', color: 'var(--text-muted)',
                fontSize: '0.8rem', letterSpacing: '0.2em'
              }}
            >
              <X size={20} strokeWidth={1} /> CLOSE ARCHIVE
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Lightbox;
