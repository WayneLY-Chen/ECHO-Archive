import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGallery } from '../context/GalleryContext';
import { X, ImageIcon, Sliders, ChevronRight } from 'lucide-react';

const HeritageVault = () => {
  const { isVaultOpen, setIsVaultOpen, data, updatePhoto, lang, ui } = useGallery();
  const scrollRef = useRef(null);

  if (!isVaultOpen) return null;

  const years = [1920, 1950, 1965, 1980, 2000, 2024];

  const handleWheel = (e) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: e.deltaY * 2.5,
        behavior: 'smooth'
      });
    }
  };

  return (
    <AnimatePresence>
      <motion.div 
        key="vault-premium-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onWheel={handleWheel}
        style={{
          position: 'fixed', inset: 0, 
          background: 'rgba(5, 5, 5, 0.99)', 
          backdropFilter: 'blur(80px)',
          zIndex: 6000, 
          display: 'flex', flexDirection: 'column',
          padding: '4rem 0',
          overflow: 'hidden',
          color: '#ffffff'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', padding: '0 8vw' }}>
          <div>
            <h1 style={{ fontSize: '3rem', fontWeight: 300, fontFamily: 'var(--font-serif)', color: '#fff' }}>{ui.letters_title}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', opacity: 0.2 }}>
              <span style={{ letterSpacing: '0.4em', fontSize: '0.6rem' }}>CHRONO-DATABASE</span>
              <ChevronRight size={10} />
              <span style={{ letterSpacing: '0.4em', fontSize: '0.6rem' }}>INTERACTIVE EDITOR</span>
            </div>
          </div>
          <motion.button 
            whileHover={{ rotate: 90, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsVaultOpen(false)}
            style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer' }}
          >
            <X size={48} strokeWidth={1} />
          </motion.button>
        </div>

        <div 
          ref={scrollRef}
          style={{ 
            display: 'flex', gap: '5rem', padding: '0 15vw 0 10vw',
            overflowX: 'auto', 
            scrollSnapType: 'none',
            flex: 1, alignItems: 'center',
            scrollbarWidth: 'none', 
            msOverflowStyle: 'none'
          }}
        >
          {years.map((year) => {
            const item = data[year];
            if (!item) return null;
            return (
              <motion.div
                key={year}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                style={{
                  minWidth: '500px', background: 'rgba(255,255,255,0.02)', 
                  border: '1px solid rgba(255,255,255,0.08)', borderRadius: '2px',
                  padding: '4rem',
                  boxShadow: '0 40px 100px rgba(0,0,0,0.6)',
                  maxHeight: '75vh', overflowY: 'auto'
                }}
              >
                <div style={{ fontSize: '3rem', marginBottom: '2.5rem', fontFamily: 'var(--font-serif)', color: 'var(--gold-accent)' }}>
                  {year} <span style={{ fontSize: '0.9rem', opacity: 0.3, color: '#fff', letterSpacing: '0.2em' }}>{item.tag}</span>
                </div>

                <div style={{ marginBottom: '3rem' }}>
                  <label style={{ fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.2em', display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem', opacity: 0.5 }}>
                    <ImageIcon size={14} /> {ui.edit_img}
                  </label>
                  <input 
                    type="text" 
                    value={item.image}
                    onChange={(e) => updatePhoto(year, { image: e.target.value })}
                    placeholder="URL://"
                    style={{ 
                      width: '100%', padding: '1rem 0', background: 'transparent', 
                      border: 'none', borderBottom: '1px solid rgba(255,255,255,0.05)', 
                      fontSize: '1rem', color: '#fff', outline: 'none', fontFamily: 'var(--font-ui)'
                    }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                   <label style={{ fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.2em', display: 'flex', alignItems: 'center', gap: '0.8rem', opacity: 0.5 }}>
                    <Sliders size={14} /> {ui.details}
                  </label>
                  
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '1rem', opacity: 0.5 }}>
                      <span>{ui.edit_grayscale}</span>
                      <span>{item.filters.grayscale}%</span>
                    </div>
                    <input 
                      type="range" min="0" max="100" 
                      value={item.filters.grayscale}
                      onChange={(e) => updatePhoto(year, { filters: { ...item.filters, grayscale: e.target.value }})}
                      style={{ width: '100%', accentColor: 'var(--gold-accent)', cursor: 'grab' }}
                    />
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '1rem', opacity: 0.5 }}>
                      <span>{ui.edit_sepia}</span>
                      <span>{item.filters.sepia}%</span>
                    </div>
                    <input 
                      type="range" min="0" max="100" 
                      value={item.filters.sepia}
                      onChange={(e) => updatePhoto(year, { filters: { ...item.filters, sepia: e.target.value }})}
                      style={{ width: '100%', accentColor: 'var(--gold-accent)', cursor: 'grab' }}
                    />
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '1rem', opacity: 0.5 }}>
                      <span>{ui.edit_bright}</span>
                      <span>{item.filters.brightness}%</span>
                    </div>
                    <input 
                      type="range" min="50" max="150" 
                      value={item.filters.brightness}
                      onChange={(e) => updatePhoto(year, { filters: { ...item.filters, brightness: e.target.value }})}
                      style={{ width: '100%', accentColor: 'var(--gold-accent)', cursor: 'grab' }}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
          
          <div style={{ minWidth: '30vw' }}></div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default HeritageVault;
